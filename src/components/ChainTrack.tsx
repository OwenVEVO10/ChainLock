import type { DragEvent } from 'react';
import { AlertCircle, ArrowRightLeft, Check, Link2, Lock, X } from 'lucide-react';
import type { Puzzle, TileCard, TileEvaluation } from '../types/game';
import { evaluateSlotRule } from '../data/puzzles';
import { SuitGlyph } from './SuitGlyph';

interface ChainTrackProps {
  puzzle: Puzzle;
  tilesById: Record<string, TileCard>;
  placedIds: (string | null)[];
  lockedSlots: boolean[];
  activeSlotIndex: number | null;
  revealingEvals: (TileEvaluation | null)[] | null;
  shaking: boolean;
  isFinished: boolean;
  onSelectSlot: (slotIndex: number) => void;
  onRemoveFromSlot: (slotIndex: number) => void;
  onDropTileOnSlot: (slotIndex: number, tileId: string) => void;
}

export function ChainTrack({
  puzzle,
  tilesById,
  placedIds,
  lockedSlots,
  activeSlotIndex,
  revealingEvals,
  shaking,
  isFinished,
  onSelectSlot,
  onRemoveFromSlot,
  onDropTileOnSlot,
}: ChainTrackProps) {
  const handleDragOver = (e: DragEvent<HTMLDivElement>, slotIndex: number) => {
    if (lockedSlots[slotIndex] || isFinished) return;
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>, slotIndex: number) => {
    e.preventDefault();
    if (lockedSlots[slotIndex] || isFinished) return;
    const tileId = e.dataTransfer.getData('text/plain');
    if (tileId) {
      onDropTileOnSlot(slotIndex, tileId);
    }
  };

  return (
    <section aria-label="Tor łańcucha słów" className="w-full">
      <div
        className={`grid grid-cols-2 gap-3 sm:grid-cols-3 lg:flex lg:items-stretch lg:justify-between lg:gap-2 ${
          shaking ? 'animate-tile-shake' : ''
        }`}
      >
        {/* Start Anchor Card */}
        <div className="flex flex-col justify-end lg:w-[14%] lg:min-w-[120px]">
          <div className="mb-1.5 flex items-center justify-between px-0.5 text-[11px] font-medium text-[#B8B1A2]">
            <span>Początek</span>
          </div>
          <div className="anchor-card flex min-h-[104px] flex-col items-center justify-center rounded-xl border border-[#D99B26]/45 px-2.5 py-3 text-center">
            <span className="font-mono text-[10px] font-semibold tracking-widest text-[#D99B26] uppercase">
              Kotwica
            </span>
            <span className="mt-1 text-base font-bold tracking-wider text-[#FAF6ED] sm:text-lg">
              {puzzle.startAnchor}
            </span>
            <span className="mt-1 font-mono text-[11px] text-[#9EA8A2] tabular-nums">
              {puzzle.startAnchor.length}L
            </span>
          </div>
        </div>

        {/* Connector from Start Anchor to Slot 0 */}
        <ChainConnector active={Boolean(placedIds[0])} locked={lockedSlots[0]} />

        {/* 4 Playable Logic Slots */}
        {puzzle.slots.map((slotSpec, idx) => {
          const tileId = placedIds[idx];
          const tile = tileId ? tilesById[tileId] : null;
          const isLocked = lockedSlots[idx];
          const isTargeted = activeSlotIndex === idx && !isLocked && !isFinished;
          const revealEval = revealingEvals ? revealingEvals[idx] : null;
          const ruleSatisfied = tile ? evaluateSlotRule(tile, slotSpec.rule) : null;

          let cardSurface = 'ivory-card text-[#141A18]';
          let isInverted = false;
          if (revealEval === 'exact' || (isLocked && !revealEval)) {
            cardSurface = 'exact-card text-[#F8F6F0] border border-[#34D399]/35';
            isInverted = true;
          } else if (revealEval === 'shifted') {
            cardSurface = 'shifted-card text-[#FFFBF2] border border-[#FBBF24]/40';
            isInverted = true;
          } else if (revealEval === 'decoy') {
            cardSurface = 'decoy-card text-[#E5E7EB] border border-white/15';
            isInverted = true;
          }

          return (
            <div key={idx} className="contents">
              <div
                onDragOver={(e) => handleDragOver(e, idx)}
                onDrop={(e) => handleDrop(e, idx)}
                className="flex flex-col justify-end lg:flex-1"
              >
                {/* Tile-Logic Rule Header above each slot */}
                <div className="mb-1.5 flex items-center justify-between gap-1 px-0.5 text-[11px]">
                  <span className="font-mono font-semibold text-[#9EB0A8] tabular-nums">
                    #{idx + 1}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 truncate font-medium ${
                      isLocked
                        ? 'text-[#6EE7B7]'
                        : ruleSatisfied === true
                          ? 'text-[#86EFAC]'
                          : ruleSatisfied === false
                            ? 'text-[#FCD34D]'
                            : 'text-[#E8DFCE]'
                    }`}
                    title={slotSpec.label}
                  >
                    {ruleSatisfied === true && !isLocked && (
                      <Check className="h-3 w-3 shrink-0" aria-hidden="true" />
                    )}
                    {ruleSatisfied === false && !isLocked && (
                      <AlertCircle className="h-3 w-3 shrink-0" aria-hidden="true" />
                    )}
                    <span className="truncate">{slotSpec.label}</span>
                  </span>
                </div>

                {/* Slot Button / Card */}
                {tile ? (
                  <button
                    type="button"
                    disabled={isLocked || isFinished || Boolean(revealingEvals)}
                    onClick={() => onRemoveFromSlot(idx)}
                    style={
                      revealEval
                        ? { animationDelay: `${idx * 110}ms` }
                        : undefined
                    }
                    aria-label={`Pole ${idx + 1}: ${tile.word}${
                      isLocked ? ', zablokowane' : ', kliknij aby cofnąć do puli'
                    }`}
                    className={`group relative flex min-h-[104px] w-full flex-col justify-between rounded-xl px-2.5 py-2.5 text-left transition-transform duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D99B26] ${cardSurface} ${
                      revealEval ? 'animate-card-flip' : 'animate-card-deal'
                    } ${
                      !isLocked && !isFinished && !revealingEvals
                        ? 'cursor-pointer hover:-translate-y-0.5 active:translate-y-0.5'
                        : 'cursor-default'
                    }`}
                  >
                    {/* Card Top Metadata: Letter Count + Suit */}
                    <div className="flex w-full items-center justify-between">
                      <span
                        className={`font-mono text-[11px] font-semibold tabular-nums ${
                          isInverted ? 'text-white/80' : 'text-[#5A655E]'
                        }`}
                      >
                        {tile.word.length}L
                      </span>
                      <SuitGlyph suit={tile.suit} size={12} inverted={isInverted} />
                    </div>

                    {/* Word Center */}
                    <div className="my-1 text-center">
                      <span className="block text-sm font-bold tracking-wide sm:text-base">
                        {tile.word}
                      </span>
                    </div>

                    {/* Bottom Status Indicator (Never Hue-Only) */}
                    <div className="flex items-center justify-between text-[11px] font-semibold">
                      {revealEval === 'exact' || (isLocked && !revealEval) ? (
                        <span className="inline-flex items-center gap-1 text-[#A7F3D0]">
                          <Lock className="h-3 w-3" />
                          <span>Trafione</span>
                        </span>
                      ) : revealEval === 'shifted' ? (
                        <span className="inline-flex items-center gap-1 text-[#FEF3C7]">
                          <ArrowRightLeft className="h-3 w-3" />
                          <span>Inne pole</span>
                        </span>
                      ) : revealEval === 'decoy' ? (
                        <span className="inline-flex items-center gap-1 text-[#D1D5DB]">
                          <X className="h-3 w-3" />
                          <span>Zmyłka</span>
                        </span>
                      ) : ruleSatisfied === false ? (
                        <span className="inline-flex items-center gap-1 text-[#B45309]">
                          <AlertCircle className="h-3 w-3" />
                          <span>Sprawdź regułę</span>
                        </span>
                      ) : (
                        <span className="text-[#6B746E] transition-opacity duration-150 group-hover:text-[#141A18]">
                          Kliknij, by zdjąć
                        </span>
                      )}
                    </div>
                  </button>
                ) : (
                  <button
                    type="button"
                    disabled={isFinished}
                    onClick={() => onSelectSlot(idx)}
                    aria-label={`Puste pole ${idx + 1}, reguła: ${slotSpec.label}`}
                    className={`flex min-h-[104px] w-full flex-col items-center justify-center rounded-xl border-2 border-dashed px-2.5 py-3 text-center transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D99B26] ${
                      isTargeted
                        ? 'border-[#D99B26] bg-[#163A2F]/85 text-[#F4EFE4]'
                        : 'border-[#F4EFE4]/20 bg-[#0A1C17]/55 text-[#9AA8A0] hover:border-[#D99B26]/55 hover:bg-[#112B23]/70'
                    }`}
                  >
                    <span className="font-mono text-xs font-semibold tracking-wide">
                      {isTargeted ? 'Wybierz kafelek' : `Pole #${idx + 1}`}
                    </span>
                    <span className="mt-1 text-[11px] text-[#8E9C95]">
                      {isTargeted ? 'Kliknij lub 1–8' : 'Puste ogniwo'}
                    </span>
                  </button>
                )}
              </div>

              {/* Connector between slots and into End Anchor */}
              <ChainConnector
                active={Boolean(placedIds[idx]) && (idx === 3 ? true : Boolean(placedIds[idx + 1]))}
                locked={lockedSlots[idx] && (idx === 3 ? true : lockedSlots[idx + 1])}
              />
            </div>
          );
        })}

        {/* End Anchor Card */}
        <div className="flex flex-col justify-end lg:w-[14%] lg:min-w-[120px]">
          <div className="mb-1.5 flex items-center justify-between px-0.5 text-[11px] font-medium text-[#B8B1A2]">
            <span>Koniec</span>
          </div>
          <div className="anchor-card flex min-h-[104px] flex-col items-center justify-center rounded-xl border border-[#D99B26]/45 px-2.5 py-3 text-center">
            <span className="font-mono text-[10px] font-semibold tracking-widest text-[#D99B26] uppercase">
              Kotwica
            </span>
            <span className="mt-1 text-base font-bold tracking-wider text-[#FAF6ED] sm:text-lg">
              {puzzle.endAnchor}
            </span>
            <span className="mt-1 font-mono text-[11px] text-[#9EA8A2] tabular-nums">
              {puzzle.endAnchor.length}L
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

function ChainConnector({ active, locked }: { active: boolean; locked: boolean }) {
  return (
    <div
      aria-hidden="true"
      className="hidden items-center justify-center pt-5 lg:flex lg:w-4 lg:shrink-0"
    >
      <Link2
        className={`h-4 w-4 transition-colors duration-200 ${
          locked
            ? 'animate-chain-pulse text-[#34D399]'
            : active
              ? 'text-[#D99B26]'
              : 'text-[#F4EFE4]/25'
        }`}
      />
    </div>
  );
}
