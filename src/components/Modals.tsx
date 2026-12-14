import { useState, type ReactNode } from 'react';
import {
  ArrowRight,
  BarChart3,
  Check,
  Copy,
  Play,
  RotateCcw,
  Share2,
  X,
} from 'lucide-react';
import type { AttemptRecord, HintUsage, PlayerStats, Puzzle } from '../types/game';
import { PUZZLES } from '../data/puzzles';
import { buildSpoilerFreeShareText, countHintsUsed } from '../utils/storage';

interface ModalShellProps {
  title: string;
  subtitle?: string;
  onClose: () => void;
  children: ReactNode;
  maxWidthClass?: string;
}

function ModalShell({
  title,
  subtitle,
  onClose,
  children,
  maxWidthClass = 'max-w-lg',
}: ModalShellProps) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#040E0B]/80 p-4 sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className={`animate-modal-enter relative flex max-h-[90vh] w-full flex-col overflow-hidden rounded-2xl border border-[#D99B26]/30 bg-[#102620] text-[#F4EFE4] shadow-[0_24px_60px_rgba(0,0,0,0.6)] ${maxWidthClass}`}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#F4EFE4]/10 px-6 py-4">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#FAF6ED]">
              {title}
            </h2>
            {subtitle && (
              <p className="mt-0.5 text-xs font-medium text-[#B8B1A2]">{subtitle}</p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Zamknij okno"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-[#C6BFAF] transition-colors duration-150 hover:bg-[#193A30] hover:text-[#FAF6ED] focus-visible:outline-2 focus-visible:outline-[#D99B26]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="overflow-y-auto px-6 py-5">{children}</div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Okno wyniku (Zwycięstwo / Koniec prób) z bezspoilerową siatką wyników      */
/* -------------------------------------------------------------------------- */

interface ResultModalProps {
  won: boolean;
  puzzle: Puzzle;
  isDaily: boolean;
  dailyNumber?: number;
  attempts: AttemptRecord[];
  hints: HintUsage;
  stats: PlayerStats;
  onClose: () => void;
  onOpenStats: () => void;
  onPlayNextArchive: () => void;
  onReplay: () => void;
}

export function ResultModal({
  won,
  puzzle,
  isDaily,
  dailyNumber,
  attempts,
  hints,
  stats,
  onClose,
  onOpenStats,
  onPlayNextArchive,
  onReplay,
}: ResultModalProps) {
  const [copied, setCopied] = useState(false);

  const hintsUsed = countHintsUsed(hints);
  const shareText = buildSpoilerFreeShareText({
    isDaily,
    dailyNumber,
    puzzleTitle: puzzle.title,
    won,
    attempts,
    hints,
    streak: stats.currentStreak,
  });

  const handleCopy = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(shareText);
      } else {
        const ta = document.createElement('textarea');
        ta.value = shareText;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const fullChainWords = [
    puzzle.startAnchor,
    ...puzzle.solution.map((s) => s.word),
    puzzle.endAnchor,
  ];

  const compoundPairs = [
    puzzle.slots[0].linkPhrase,
    puzzle.slots[1].linkPhrase,
    puzzle.slots[2].linkPhrase,
    puzzle.slots[3].linkPhrase,
    puzzle.closingLinkPhrase,
  ];

  return (
    <ModalShell
      title={won ? 'Łańcuch zamknięty' : 'Koniec prób'}
      subtitle={
        isDaily && dailyNumber
          ? `Zagadka dnia #${dailyNumber} · ${puzzle.title} · ${puzzle.difficulty}`
          : `Archiwum · ${puzzle.title} · ${puzzle.difficulty}`
      }
      onClose={onClose}
      maxWidthClass="max-w-xl"
    >
      <div className="space-y-5">
        {/* Podsumowanie */}
        <div className="grid grid-cols-3 gap-3 border-b border-[#F4EFE4]/10 pb-4 text-center">
          <div>
            <div className="font-mono text-2xl font-bold text-[#FAF6ED] tabular-nums">
              {won ? `${attempts.length}/4` : 'X/4'}
            </div>
            <div className="mt-0.5 text-xs text-[#A8B4AE]">Próby</div>
          </div>
          <div>
            <div className="font-mono text-2xl font-bold text-[#FAF6ED] tabular-nums">
              {hintsUsed}/3
            </div>
            <div className="mt-0.5 text-xs text-[#A8B4AE]">Podpowiedzi</div>
          </div>
          <div>
            <div className="font-mono text-2xl font-bold text-[#E5B34B] tabular-nums">
              {stats.currentStreak}
            </div>
            <div className="mt-0.5 text-xs text-[#A8B4AE]">Seria dni</div>
          </div>
        </div>

        {/* Pełny rozwiązany łańcuch */}
        <div>
          <h3 className="text-xs font-semibold text-[#C6BFAF]">Pełny łańcuch słów</h3>
          <div className="mt-2 flex flex-wrap items-center gap-1.5 text-sm font-bold text-[#FAF6ED]">
            {fullChainWords.map((word, idx) => (
              <span key={word + idx} className="inline-flex items-center gap-1.5">
                <span
                  className={
                    idx === 0 || idx === fullChainWords.length - 1
                      ? 'text-[#E5B34B]'
                      : 'text-[#FAF6ED]'
                  }
                >
                  {word}
                </span>
                {idx < fullChainWords.length - 1 && (
                  <ArrowRight className="h-3.5 w-3.5 text-[#7F948B]" aria-hidden="true" />
                )}
              </span>
            ))}
          </div>
          <p className="mt-2 text-xs leading-relaxed text-[#B8B1A2]">
            {compoundPairs.join(' · ')}
          </p>
        </div>

        {/* Siatka wyników bez spoilerów */}
        <div className="rounded-xl border border-[#F4EFE4]/12 bg-[#0A1A15] p-4">
          <div className="mb-2 flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#D8D1C2]">
              <Share2 className="h-3.5 w-3.5 text-[#D99B26]" />
              <span>Siatka wyników bez spoilerów</span>
            </span>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex min-h-[36px] items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg bg-[#D99B26] px-3.5 py-1.5 text-xs font-bold text-[#101C18] transition-colors duration-150 hover:bg-[#E4AA3B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4EFE4]"
            >
              {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              <span>{copied ? 'Skopiowano' : 'Kopiuj wynik'}</span>
            </button>
          </div>
          <pre className="overflow-x-auto font-mono text-sm leading-relaxed text-[#F4EFE4] tabular-nums">
            {shareText}
          </pre>
        </div>

        {/* Przyciski akcji */}
        <div className="flex flex-wrap items-center justify-between gap-2.5 pt-1">
          <button
            type="button"
            onClick={onOpenStats}
            className="inline-flex min-h-[42px] items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-[#F4EFE4]/18 px-4 py-2 text-xs font-semibold text-[#E5DFD2] transition-colors duration-150 hover:bg-[#17362C]"
          >
            <BarChart3 className="h-3.5 w-3.5 text-[#D99B26]" />
            <span>Statystyki</span>
          </button>

          <div className="flex items-center gap-2">
            {!isDaily && (
              <button
                type="button"
                onClick={onReplay}
                className="inline-flex min-h-[42px] items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-[#F4EFE4]/18 px-4 py-2 text-xs font-semibold text-[#E5DFD2] transition-colors duration-150 hover:bg-[#17362C]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Zagraj ponownie</span>
              </button>
            )}
            <button
              type="button"
              onClick={onPlayNextArchive}
              className="inline-flex min-h-[42px] items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-[#D99B26] px-5 py-2 text-sm font-bold text-[#101C18] shadow-[0_2px_0_#92630E] transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[#E4AA3B]"
            >
              <Play className="h-3.5 w-3.5 fill-current" />
              <span>Kolejna zagadka</span>
            </button>
          </div>
        </div>
      </div>
    </ModalShell>
  );
}

/* -------------------------------------------------------------------------- */
/* Okno statystyk i serii                                                     */
/* -------------------------------------------------------------------------- */

interface StatsModalProps {
  stats: PlayerStats;
  onClose: () => void;
}

export function StatsModal({ stats, onClose }: StatsModalProps) {
  const winRate =
    stats.gamesPlayed > 0 ? Math.round((stats.gamesWon / stats.gamesPlayed) * 100) : 0;
  const maxDist = Math.max(1, ...stats.attemptDistribution);

  return (
    <ModalShell
      title="Seria i statystyki"
      subtitle={`Rozwiązano ${stats.completedPuzzleIds.length} z ${PUZZLES.length} unikalnych zagadek`}
      onClose={onClose}
    >
      <div className="space-y-6">
        {/* 4 kluczowe metryki */}
        <div className="grid grid-cols-4 gap-3 text-center">
          <div>
            <div className="font-mono text-2xl font-bold text-[#FAF6ED] tabular-nums">
              {stats.gamesPlayed}
            </div>
            <div className="mt-1 text-xs text-[#A8B4AE]">Rozegrane</div>
          </div>
          <div>
            <div className="font-mono text-2xl font-bold text-[#FAF6ED] tabular-nums">
              {winRate}%
            </div>
            <div className="mt-1 text-xs text-[#A8B4AE]">Wygrane</div>
          </div>
          <div>
            <div className="font-mono text-2xl font-bold text-[#E5B34B] tabular-nums">
              {stats.currentStreak}
            </div>
            <div className="mt-1 text-xs text-[#A8B4AE]">Seria</div>
          </div>
          <div>
            <div className="font-mono text-2xl font-bold text-[#FAF6ED] tabular-nums">
              {stats.maxStreak}
            </div>
            <div className="mt-1 text-xs text-[#A8B4AE]">Rekord</div>
          </div>
        </div>

        {/* Rozkład prób */}
        <div className="border-t border-[#F4EFE4]/10 pt-5">
          <div className="mb-3 flex items-center justify-between text-xs">
            <span className="font-semibold text-[#E5DFD2]">Rozkład rozwiązań</span>
            <span className="font-mono text-[#A8B4AE] tabular-nums">
              Bez podpowiedzi: {stats.flawlessSolves}
            </span>
          </div>

          <div className="space-y-2.5">
            {stats.attemptDistribution.map((count, idx) => {
              const pct = Math.max(8, Math.round((count / maxDist) * 100));
              return (
                <div key={idx} className="flex items-center gap-3 text-xs">
                  <span className="w-16 shrink-0 font-mono text-[#C6BFAF] tabular-nums">
                    Próba {idx + 1}
                  </span>
                  <div className="flex-1 overflow-hidden rounded bg-[#0A1A15]">
                    <div
                      className={`flex h-7 items-center justify-end rounded px-2.5 font-mono text-xs font-bold tabular-nums transition-all duration-200 ${
                        count > 0
                          ? 'bg-[#1D6D47] text-[#FAF6ED]'
                          : 'bg-[#173229] text-[#7F948B]'
                      }`}
                      style={{ width: `${count > 0 ? pct : 12}%` }}
                    >
                      {count}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </ModalShell>
  );
}

/* -------------------------------------------------------------------------- */
/* Archiwum zagadek                                                           */
/* -------------------------------------------------------------------------- */

interface ArchiveModalProps {
  dailyPuzzleId: string;
  dailyNumber: number;
  activePuzzleId: string;
  activeIsDaily: boolean;
  completedPuzzleIds: string[];
  onSelectDaily: () => void;
  onSelectArchivePuzzle: (puzzleId: string) => void;
  onClose: () => void;
}

export function ArchiveModal({
  dailyPuzzleId,
  dailyNumber,
  activePuzzleId,
  activeIsDaily,
  completedPuzzleIds,
  onSelectDaily,
  onSelectArchivePuzzle,
  onClose,
}: ArchiveModalProps) {
  return (
    <ModalShell
      title="Archiwum zagadek"
      subtitle="Rozwiąż dzisiejszą zagadkę dnia dla serii albo ćwicz na jednej z 18 przygotowanych plansz."
      onClose={onClose}
      maxWidthClass="max-w-2xl"
    >
      <div className="space-y-4">
        {/* Wyróżniona zagadka dnia */}
        <button
          type="button"
          onClick={onSelectDaily}
          className={`flex w-full items-center justify-between rounded-xl border px-4 py-3.5 text-left transition-colors duration-150 ${
            activeIsDaily
              ? 'border-[#D99B26] bg-[#183B30]'
              : 'border-[#D99B26]/35 bg-[#122E25] hover:border-[#D99B26]/75'
          }`}
        >
          <div>
            <div className="flex items-center gap-2 text-xs font-medium text-[#E5B34B]">
              <span className="font-mono tabular-nums">Zagadka dnia #{dailyNumber}</span>
              <span aria-hidden="true">·</span>
              <span>Liczy się do serii dnia</span>
            </div>
            <div className="mt-0.5 text-base font-bold text-[#FAF6ED]">
              {PUZZLES.find((p) => p.id === dailyPuzzleId)?.title ?? 'Dzisiejsza edycja'}
            </div>
          </div>
          <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#FAF6ED]">
            {completedPuzzleIds.includes(dailyPuzzleId) ? 'Rozwiązana' : 'Graj'}
            <ArrowRight className="h-3.5 w-3.5 text-[#D99B26]" />
          </span>
        </button>

        {/* Pełna lista 18 zagadek */}
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {PUZZLES.map((p, index) => {
            const solved = completedPuzzleIds.includes(p.id);
            const isCurrent = !activeIsDaily && activePuzzleId === p.id;

            return (
              <button
                key={p.id}
                type="button"
                onClick={() => onSelectArchivePuzzle(p.id)}
                className={`flex min-h-[60px] items-center justify-between rounded-lg border px-3.5 py-2.5 text-left transition-colors duration-150 ${
                  isCurrent
                    ? 'border-[#D99B26] bg-[#17372D]'
                    : 'border-[#F4EFE4]/10 bg-[#0C1F1A] hover:border-[#D99B26]/45 hover:bg-[#132D25]'
                }`}
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2 text-sm font-semibold text-[#FAF6ED]">
                    <span className="font-mono text-xs text-[#9EB0A8] tabular-nums">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="truncate">{p.title}</span>
                  </div>
                  <div className="mt-0.5 flex items-center gap-1.5 text-[11px] text-[#A8B4AE]">
                    <span className="font-mono">
                      {p.startAnchor} → {p.endAnchor}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{p.difficulty}</span>
                  </div>
                </div>

                <div className="ml-2 shrink-0">
                  {solved ? (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#6EE7B7]">
                      <Check className="h-3.5 w-3.5" />
                      <span>Gotowe</span>
                    </span>
                  ) : (
                    <span className="text-xs font-medium text-[#C6BFAF]">Graj</span>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </ModalShell>
  );
}

/* -------------------------------------------------------------------------- */
/* Okno pauzy / zasad gry                                                     */
/* -------------------------------------------------------------------------- */

interface PauseHelpModalProps {
  mode: 'pause' | 'help';
  isPlaying: boolean;
  onResume: () => void;
  onRestartPuzzle: () => void;
  onBackToTitle: () => void;
}

export function PauseHelpModal({
  mode,
  isPlaying,
  onResume,
  onRestartPuzzle,
  onBackToTitle,
}: PauseHelpModalProps) {
  return (
    <ModalShell
      title={mode === 'pause' ? 'Gra wstrzymana' : 'Zasady gry'}
      subtitle="Łańcuchy skojarzeń słownych i dedukcja logiczna."
      onClose={onResume}
    >
      <div className="space-y-4 text-sm leading-relaxed text-[#D8D1C2]">
        <div>
          <h3 className="font-semibold text-[#FAF6ED]">1. Ułóż 6-wyrazowy łańcuch</h3>
          <p className="mt-1 text-xs text-[#C4BDB0]">
            Wstaw 4 kafelki pomiędzy kotwicę początkową i końcową tak, aby każda sąsiednia para
            tworzyła znane polskie wyrażenie (np.{' '}
            <span className="font-mono text-[#FAF6ED]">CZARNA → KAWA → MROŻONA → HERBATA</span>).
            Cztery z ośmiu kafelków w puli to zmyłki.
          </p>
        </div>

        <div>
          <h3 className="font-semibold text-[#FAF6ED]">2. Korzystaj z reguł logicznych</h3>
          <p className="mt-1 text-xs text-[#C4BDB0]">
            Nad każdym polem widnieje warunek logiczny — symbol koloru (◆ Mosiądz, ● Kobalt, ▲
            Szałwia, ■ Lak), dokładna liczba liter lub pierwsza/ostatnia litera. Połącz logikę ze
            skojarzeniami, by uniknąć pułapek.
          </p>
        </div>

        <div>
          <h3 className="font-semibold text-[#FAF6ED]">3. Obrót kart i podsumowanie próby (4 próby)</h3>
          <ul className="mt-1.5 space-y-1 text-xs text-[#C4BDB0]">
            <li>
              <span className="font-semibold text-[#6EE7B7]">Trafione (Zielony):</span> Właściwy
              kafelek na właściwym miejscu — zostaje zablokowany na kolejne tury.
            </li>
            <li>
              <span className="font-semibold text-[#FCD34D]">Inne pole (Bursztynowy):</span> Słowo
              należy do łańcucha, ale pasuje do innego pola.
            </li>
            <li>
              <span className="font-semibold text-[#CBD5E1]">Zmyłka (Szary):</span> Nie należy do
              rozwiązania — zostaje automatycznie wykreślona w puli.
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold text-[#FAF6ED]">4. Trzypoziomowe podpowiedzi</h3>
          <p className="mt-1 text-xs text-[#C4BDB0]">
            Gdy utkniesz, użyj <span className="text-[#FAF6ED]">1. Usuń zmyłki</span>, by
            wykreślić dwa błędne kafelki, <span className="text-[#FAF6ED]">2. Trop wyrażenia</span>{' '}
            dla opisowej podpowiedzi kolejnego ogniwa albo{' '}
            <span className="text-[#FAF6ED]">3. Odsłoń kafelek</span>, by od razu zablokować
            następne pole.
          </p>
        </div>

        <div className="border-t border-[#F4EFE4]/10 pt-3 font-mono text-[11px] text-[#9EB0A8]">
          Klawisze 1–8 Połóż kafelek · Backspace Cofnij · Enter Sprawdź · H Podpowiedź · Esc Pauza
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
          {isPlaying ? (
            <>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={onBackToTitle}
                  className="inline-flex min-h-[40px] items-center whitespace-nowrap shrink-0 rounded-lg border border-[#F4EFE4]/18 px-3.5 py-2 text-xs font-semibold text-[#D8D1C2] hover:bg-[#17362C]"
                >
                  Ekran startowy
                </button>
                <button
                  type="button"
                  onClick={onRestartPuzzle}
                  className="inline-flex min-h-[40px] items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-[#F4EFE4]/18 px-3.5 py-2 text-xs font-semibold text-[#D8D1C2] hover:bg-[#17362C]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Resetuj planszę</span>
                </button>
              </div>
              <button
                type="button"
                onClick={onResume}
                className="inline-flex min-h-[40px] items-center whitespace-nowrap shrink-0 rounded-lg bg-[#D99B26] px-5 py-2 text-xs font-bold text-[#101C18] hover:bg-[#E4AA3B]"
              >
                Wznów grę
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={onResume}
              className="ml-auto inline-flex min-h-[40px] items-center whitespace-nowrap shrink-0 rounded-lg bg-[#D99B26] px-5 py-2 text-xs font-bold text-[#101C18] hover:bg-[#E4AA3B]"
            >
              Rozumiem
            </button>
          )}
        </div>
      </div>
    </ModalShell>
  );
}
