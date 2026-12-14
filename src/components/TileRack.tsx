import type { DragEvent } from 'react';
import { ArrowRightLeft, Check, X } from 'lucide-react';
import type { TileCard } from '../types/game';
import { SUIT_META } from '../data/puzzles';
import { SuitGlyph } from './SuitGlyph';

interface TileRackProps {
  orderedTiles: TileCard[];
  placedIds: (string | null)[];
  eliminatedDecoyIds: string[];
  confirmedChainIds: string[];
  disabled: boolean;
  onTileClick: (tileId: string) => void;
}

export function TileRack({
  orderedTiles,
  placedIds,
  eliminatedDecoyIds,
  confirmedChainIds,
  disabled,
  onTileClick,
}: TileRackProps) {
  const handleDragStart = (e: DragEvent<HTMLButtonElement>, tileId: string) => {
    e.dataTransfer.setData('text/plain', tileId);
    e.dataTransfer.effectAllowed = 'move';
  };

  return (
    <section aria-label="Pula kafelków" className="w-full">
      <div className="mb-2.5 flex items-center justify-between text-xs text-[#C6BFAF]">
        <span className="font-medium text-[#E5DFD2]">
          Pula kafelków · 4 ogniwa łańcucha i 4 zmyłki
        </span>
        <span className="hidden font-mono text-[11px] text-[#9EB0A8] sm:inline">
          Kliknij, przeciągnij lub wciśnij 1–8
        </span>
      </div>

      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3">
        {orderedTiles.map((tile, index) => {
          const placedSlotIdx = placedIds.indexOf(tile.id);
          const isPlaced = placedSlotIdx !== -1;
          const isEliminated = eliminatedDecoyIds.includes(tile.id);
          const isConfirmed = confirmedChainIds.includes(tile.id);
          const isUnavailable = disabled || isPlaced || isEliminated;
          const suitName = SUIT_META[tile.suit].name;

          return (
            <button
              key={tile.id}
              type="button"
              disabled={isUnavailable}
              draggable={!isUnavailable}
              onDragStart={(e) => handleDragStart(e, tile.id)}
              onClick={() => onTileClick(tile.id)}
              aria-label={`Kafelek ${index + 1}: ${tile.word}, ${tile.word.length} liter, znak ${suitName}${
                isPlaced ? ', ułożony w łańcuchu' : ''
              }${isEliminated ? ', wykluczona zmyłka' : ''}${
                isConfirmed ? ', potwierdzony w łańcuchu' : ''
              }`}
              className={`relative flex min-h-[82px] w-full flex-col justify-between rounded-xl px-3.5 py-2.5 text-left transition-transform duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D99B26] ${
                isEliminated
                  ? 'cursor-not-allowed border border-[#F4EFE4]/10 bg-[#0B1C17]/60 text-[#7C8A83] opacity-55'
                  : isPlaced
                    ? 'cursor-default border border-dashed border-[#D99B26]/35 bg-[#0C211B]/55 text-[#8E9D95]'
                    : 'ivory-card cursor-pointer text-[#141A18] hover:-translate-y-0.5 active:translate-y-0.5'
              }`}
            >
              {/* Top Row: Letter Count + Suit Glyph */}
              <div className="flex w-full items-center justify-between gap-2">
                <span
                  className={`font-mono text-[11px] font-semibold tabular-nums ${
                    isEliminated || isPlaced ? 'text-[#7F8E87]' : 'text-[#5A655E]'
                  }`}
                >
                  {tile.word.length}L
                </span>
                <SuitGlyph
                  suit={tile.suit}
                  size={12}
                  showLabel
                  inverted={isEliminated || isPlaced}
                />
              </div>

              {/* Center: Word */}
              <div className="my-1 text-center">
                <span
                  className={`block text-sm font-bold tracking-wider sm:text-base ${
                    isEliminated ? 'line-through decoration-[#9CA3AF]/70' : ''
                  }`}
                >
                  {tile.word}
                </span>
              </div>

              {/* Bottom Row: Keycap & Status */}
              <div className="flex w-full items-center justify-between text-[11px]">
                <span
                  className={`font-mono text-[10px] font-semibold tabular-nums ${
                    isEliminated || isPlaced ? 'text-[#6D7B74]' : 'text-[#7A837C]'
                  }`}
                >
                  {index + 1}
                </span>

                {isEliminated ? (
                  <span className="inline-flex items-center gap-1 font-semibold text-[#9CA3AF]">
                    <X className="h-3 w-3" />
                    <span>Zmyłka</span>
                  </span>
                ) : isPlaced ? (
                  <span className="inline-flex items-center gap-1 font-semibold text-[#D99B26]">
                    <Check className="h-3 w-3" />
                    <span>Pole #{placedSlotIdx + 1}</span>
                  </span>
                ) : isConfirmed ? (
                  <span className="inline-flex items-center gap-1 font-semibold text-[#B45309]">
                    <ArrowRightLeft className="h-3 w-3" />
                    <span>W łańcuchu</span>
                  </span>
                ) : (
                  <span className="text-[10px] font-medium text-[#7C857E]">Połóż</span>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
