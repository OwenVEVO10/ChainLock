import { Check, Lightbulb, Lock, RotateCcw, Scissors, Send } from 'lucide-react';
import type { AttemptRecord, HintUsage, Puzzle } from '../types/game';

interface HintBarProps {
  puzzle: Puzzle;
  hints: HintUsage;
  attempts: AttemptRecord[];
  canTrimDecoys: boolean;
  hasUnsolvedSlots: boolean;
  canClear: boolean;
  canSubmit: boolean;
  isFinished: boolean;
  isRevealing: boolean;
  feedbackText: string | null;
  onUseTier1: () => void;
  onUseTier2: () => void;
  onUseTier3: () => void;
  onClearUnlocked: () => void;
  onSubmitChain: () => void;
  onViewResult: () => void;
}

export function HintBar({
  puzzle,
  hints,
  attempts,
  canTrimDecoys,
  hasUnsolvedSlots,
  canClear,
  canSubmit,
  isFinished,
  isRevealing,
  feedbackText,
  onUseTier1,
  onUseTier2,
  onUseTier3,
  onClearUnlocked,
  onSubmitChain,
  onViewResult,
}: HintBarProps) {
  const tier2Slot = hints.tier2SlotIndex;
  const activeClueText =
    tier2Slot !== null ? puzzle.slots[tier2Slot]?.bridgeClue ?? null : null;
  const activeClueFrom =
    tier2Slot !== null
      ? tier2Slot === 0
        ? puzzle.startAnchor
        : `Pole #${tier2Slot}`
      : null;

  return (
    <div className="w-full space-y-3">
      {/* Inline Feedback & Tier 2 Bridge Clue Strip */}
      {(activeClueText || feedbackText) && (
        <div className="flex flex-col gap-2 rounded-lg border border-[#D99B26]/25 bg-[#0A1D18]/85 px-4 py-2.5 text-sm sm:flex-row sm:items-center sm:justify-between">
          {activeClueText ? (
            <div className="flex items-start gap-2.5 text-[#F4EFE4]">
              <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-[#E5B34B]" aria-hidden="true" />
              <p className="leading-snug">
                <span className="font-mono text-xs font-semibold text-[#E5B34B]">
                  Trop połączenia ({activeClueFrom} → Pole #{(tier2Slot ?? 0) + 1}):{' '}
                </span>
                <span className="text-[#EAE4D8]">{activeClueText}</span>
              </p>
            </div>
          ) : (
            <div />
          )}

          {feedbackText && (
            <p
              role="status"
              aria-live="polite"
              className="font-mono text-xs font-medium text-[#D8D1C2] sm:text-right"
            >
              {feedbackText}
            </p>
          )}
        </div>
      )}

      {/* Primary Action & Three-Tier Hint Control Row */}
      <div className="flex flex-col gap-3 rounded-xl border border-[#F4EFE4]/12 bg-[#0B1F1A]/80 px-3.5 py-3 lg:flex-row lg:items-center lg:justify-between">
        {/* Three-Tier Hint Controls */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-1 text-xs font-medium text-[#B8B1A2]">Podpowiedzi</span>

          <button
            type="button"
            disabled={isFinished || isRevealing || hints.tier1Used || !canTrimDecoys}
            onClick={onUseTier1}
            title="Poziom 1: Wyklucz 2 zmyłki z puli kafelków"
            className={`inline-flex min-h-[40px] items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D99B26] ${
              hints.tier1Used
                ? 'border-[#34D399]/30 bg-[#123327]/70 text-[#86EFAC]'
                : 'border-[#F4EFE4]/18 bg-[#122C24] text-[#F4EFE4] hover:border-[#D99B26]/65 hover:bg-[#18392F] disabled:cursor-not-allowed disabled:opacity-45'
            }`}
          >
            {hints.tier1Used ? (
              <Check className="h-3.5 w-3.5" />
            ) : (
              <Scissors className="h-3.5 w-3.5 text-[#E5B34B]" />
            )}
            <span>1. Usuń zmyłki</span>
          </button>

          <button
            type="button"
            disabled={
              isFinished || isRevealing || hints.tier2SlotIndex !== null || !hasUnsolvedSlots
            }
            onClick={onUseTier2}
            title="Poziom 2: Pokaż podpowiedź znaczeniową dla kolejnego ogniwa"
            className={`inline-flex min-h-[40px] items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D99B26] ${
              hints.tier2SlotIndex !== null
                ? 'border-[#34D399]/30 bg-[#123327]/70 text-[#86EFAC]'
                : 'border-[#F4EFE4]/18 bg-[#122C24] text-[#F4EFE4] hover:border-[#D99B26]/65 hover:bg-[#18392F] disabled:cursor-not-allowed disabled:opacity-45'
            }`}
          >
            {hints.tier2SlotIndex !== null ? (
              <Check className="h-3.5 w-3.5" />
            ) : (
              <Lightbulb className="h-3.5 w-3.5 text-[#E5B34B]" />
            )}
            <span>2. Trop wyrażenia</span>
          </button>

          <button
            type="button"
            disabled={
              isFinished || isRevealing || hints.tier3SlotIndex !== null || !hasUnsolvedSlots
            }
            onClick={onUseTier3}
            title="Poziom 3: Połóż i zablokuj właściwy kafelek w kolejnym polu"
            className={`inline-flex min-h-[40px] items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D99B26] ${
              hints.tier3SlotIndex !== null
                ? 'border-[#34D399]/30 bg-[#123327]/70 text-[#86EFAC]'
                : 'border-[#F4EFE4]/18 bg-[#122C24] text-[#F4EFE4] hover:border-[#D99B26]/65 hover:bg-[#18392F] disabled:cursor-not-allowed disabled:opacity-45'
            }`}
          >
            {hints.tier3SlotIndex !== null ? (
              <Check className="h-3.5 w-3.5" />
            ) : (
              <Lock className="h-3.5 w-3.5 text-[#E5B34B]" />
            )}
            <span>3. Odsłoń kafelek</span>
          </button>
        </div>

        {/* Attempt History Mini-Grid + Clear / Submit Actions */}
        <div className="flex flex-wrap items-center justify-between gap-3 lg:justify-end">
          {/* Compact Attempt History Pips */}
          {attempts.length > 0 && (
            <div
              aria-label={`Poprzednie próby: ${attempts.length} z 4`}
              className="flex items-center gap-2 border-r border-[#F4EFE4]/12 pr-3"
            >
              <span className="font-mono text-[11px] text-[#9EB0A8] tabular-nums">
                Próby
              </span>
              <div className="flex items-center gap-1.5">
                {attempts.map((att, aIdx) => (
                  <div key={aIdx} className="flex items-center gap-0.5" title={`Próba ${aIdx + 1}`}>
                    {att.evaluations.map((ev, eIdx) => (
                      <span
                        key={eIdx}
                        className={`h-2.5 w-2.5 rounded-[2px] ${
                          ev === 'exact'
                            ? 'bg-[#22C55E]'
                            : ev === 'shifted'
                              ? 'bg-[#E5A429]'
                              : 'bg-[#64748B]'
                        }`}
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>
          )}

          {isFinished ? (
            <button
              type="button"
              onClick={onViewResult}
              className="inline-flex min-h-[42px] items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-[#D99B26] px-5 py-2 text-sm font-bold text-[#101C18] shadow-[0_2px_0_#92630E] transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[#E4AA3B] active:translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4EFE4]"
            >
              <span>Zobacz wynik i udostępnij</span>
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={!canClear || isRevealing}
                onClick={onClearUnlocked}
                className="inline-flex min-h-[42px] items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-[#F4EFE4]/18 px-3.5 py-2 text-xs font-semibold text-[#E5DFD2] transition-colors duration-150 hover:border-[#F4EFE4]/40 hover:bg-[#132E26] disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D99B26]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Wyczyść</span>
              </button>

              <button
                type="button"
                disabled={!canSubmit || isRevealing}
                onClick={onSubmitChain}
                className="inline-flex min-h-[42px] items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-[#D99B26] px-5 py-2 text-sm font-bold text-[#101C18] shadow-[0_2px_0_#92630E] transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[#E4AA3B] active:translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-45 disabled:hover:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4EFE4]"
              >
                <Send className="h-3.5 w-3.5" />
                <span>Sprawdź łańcuch</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
