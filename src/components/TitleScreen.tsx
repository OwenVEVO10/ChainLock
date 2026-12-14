import { useState } from 'react';
import { ArrowRight, BarChart3, BookOpen, CalendarDays, Play } from 'lucide-react';
import type { PlayerStats } from '../types/game';
import { ChainworkLogo, SuitGlyph } from './SuitGlyph';

const TITLE_BACKDROP_SRC = '/src/assets/images/chainwork_title_backdrop_1797233007752.jpg';

interface TitleScreenProps {
  dailyNumber: number;
  formattedDate: string;
  dailyTitle: string;
  dailyStatus: 'new' | 'in_progress' | 'won' | 'lost';
  stats: PlayerStats;
  onStartDaily: () => void;
  onOpenArchive: () => void;
  onOpenStats: () => void;
  onOpenHelp: () => void;
}

export function TitleScreen({
  dailyNumber,
  formattedDate,
  dailyTitle,
  dailyStatus,
  stats,
  onStartDaily,
  onOpenArchive,
  onOpenStats,
  onOpenHelp,
}: TitleScreenProps) {
  const [imgError, setImgError] = useState(false);

  const ctaLabel =
    dailyStatus === 'in_progress'
      ? 'Wznów zagadkę dnia'
      : dailyStatus === 'won' || dailyStatus === 'lost'
        ? 'Zobacz dzisiejszy wynik'
        : 'Zagraj zagadkę dnia';

  const streakLabel =
    stats.currentStreak === 1
      ? '1 dzień serii'
      : `${stats.currentStreak} dni serii`;

  return (
    <div className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden bg-[#0B1E19] text-[#F4EFE4]">
      {/* Bespoke generated tabletop backdrop with resilient fallback */}
      <div className="pointer-events-none absolute inset-0">
        {!imgError ? (
          <img
            src={TITLE_BACKDROP_SRC}
            alt="Ciemnozielony sukienny stół do gry z mosiężnymi zdobieniami i kafelkami z kości słoniowej"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover object-center opacity-75"
          />
        ) : (
          <div className="h-full w-full bg-[radial-gradient(circle_at_70%_75%,#194236_0%,#0B1E19_70%)]" />
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-[#071511]/92 via-[#0A1D18]/78 to-[#091A15]/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#06130F]/90 via-transparent to-[#071511]/60" />
      </div>

      {/* Subtle brass framing hairline */}
      <div className="pointer-events-none absolute inset-4 rounded-xl border border-[#D99B26]/20 sm:inset-6" />

      {/* Minimal Perimeter Top Strip */}
      <header className="relative z-10 flex items-center justify-between px-8 pt-8 sm:px-14 sm:pt-11">
        <div className="flex items-center gap-3 text-xs font-medium text-[#C9C2B3]">
          <span className="font-mono tabular-nums text-[#E5B34B]">Zagadka #{dailyNumber}</span>
          <span aria-hidden="true">·</span>
          <span>{formattedDate}</span>
          {stats.currentStreak > 0 && (
            <>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums text-[#F4EFE4]">{streakLabel}</span>
            </>
          )}
        </div>

        <div className="flex items-center gap-5 text-sm font-medium text-[#D8D1C2]">
          <button
            type="button"
            onClick={onOpenArchive}
            className="inline-flex min-h-[40px] items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#F4EFE4] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D99B26]"
          >
            <CalendarDays className="h-4 w-4 text-[#D99B26]" />
            <span>Archiwum</span>
          </button>
          <button
            type="button"
            onClick={onOpenStats}
            className="inline-flex min-h-[40px] items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#F4EFE4] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D99B26]"
          >
            <BarChart3 className="h-4 w-4 text-[#D99B26]" />
            <span>Statystyki</span>
          </button>
          <button
            type="button"
            onClick={onOpenHelp}
            className="inline-flex min-h-[40px] items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#F4EFE4] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D99B26]"
          >
            <BookOpen className="h-4 w-4 text-[#D99B26]" />
            <span>Zasady</span>
          </button>
        </div>
      </header>

      {/* Main Hero Lockup seated over calm negative space */}
      <main className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-8 py-10 sm:px-14">
        <div className="max-w-xl">
          <div className="mb-5 flex items-center gap-3">
            <ChainworkLogo className="h-7 w-14" />
            <span className="text-sm font-medium text-[#D99B26]">
              Dzisiejsza edycja · {dailyTitle}
            </span>
          </div>

          <h1
            className="font-display text-5xl font-bold tracking-tight text-[#FAF6ED] sm:text-6xl lg:text-7xl"
            style={{ textWrap: 'balance' }}
          >
            Chainwork
          </h1>

          <p className="mt-4 max-w-md text-base leading-relaxed text-[#D8D2C5] sm:text-lg">
            Połącz dwa słowa kotwice czterema ogniwami znanych wyrażeń. Dopasuj reguły logiczne
            pól, odrzuć cztery zmyłki i zamknij łańcuch w czterech próbach.
          </p>

          {/* Compact tactile sample strip teaching the mechanic at a glance */}
          <div
            aria-label="Przykładowy łańcuch słów: Czarna, Kawa, Mrożona"
            className="mt-7 flex flex-wrap items-center gap-2 sm:gap-2.5"
          >
            <div className="anchor-card flex h-12 items-center rounded-lg border border-[#D99B26]/40 px-3.5 text-sm font-bold tracking-wider text-[#F4EFE4]">
              CZARNA
            </div>
            <ArrowRight className="h-4 w-4 text-[#D99B26]" aria-hidden="true" />
            <div className="ivory-card flex h-12 items-center gap-2 rounded-lg px-3.5 text-[#141A18]">
              <span className="font-mono text-[11px] font-semibold text-[#5C6660] tabular-nums">
                4L
              </span>
              <span className="text-sm font-bold tracking-wider">KAWA</span>
              <SuitGlyph suit="diamond" size={11} />
            </div>
            <ArrowRight className="h-4 w-4 text-[#D99B26]" aria-hidden="true" />
            <div className="ivory-card flex h-12 items-center gap-2 rounded-lg px-3.5 text-[#141A18]">
              <span className="font-mono text-[11px] font-semibold text-[#5C6660] tabular-nums">
                7L
              </span>
              <span className="text-sm font-bold tracking-wider">MROŻONA</span>
              <SuitGlyph suit="circle" size={11} />
            </div>
            <ArrowRight className="h-4 w-4 text-[#D99B26]/65" aria-hidden="true" />
            <span className="font-mono text-xs text-[#C6BFAF]">…</span>
          </div>

          {/* Single Dominant Primary CTA */}
          <div className="mt-9 flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={onStartDaily}
              className="group inline-flex min-h-[48px] items-center gap-3 whitespace-nowrap shrink-0 rounded-lg bg-[#D99B26] px-7 py-3 text-base font-bold text-[#101C18] shadow-[0_3px_0_#92630E,0_10px_24px_rgba(0,0,0,0.4)] transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[#E4AA3B] active:translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F4EFE4]"
            >
              <Play className="h-4 w-4 fill-current" />
              <span>{ctaLabel}</span>
            </button>

            <button
              type="button"
              onClick={onOpenArchive}
              className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap shrink-0 rounded-lg border border-[#F4EFE4]/20 bg-[#0F2720]/70 px-5 py-2.5 text-sm font-semibold text-[#F4EFE4] transition-colors duration-150 hover:border-[#D99B26]/60 hover:bg-[#15352B] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D99B26]"
            >
              <span>Przeglądaj 18 zagadek</span>
            </button>
          </div>
        </div>
      </main>

      {/* Single flat control-hint line */}
      <footer className="relative z-10 flex items-center justify-between px-8 pb-7 text-xs text-[#B6B0A2] sm:px-14 sm:pb-10">
        <p className="font-mono tracking-tight">
          Enter / Spacja Start · Klik lub klawisze 1–8 Połóż kafelek · Backspace Cofnij · H Podpowiedź · Esc Pauza
        </p>
        <p className="hidden font-mono tabular-nums text-[#A49E90] sm:block">
          Rozwiązano {stats.completedPuzzleIds.length}/18
        </p>
      </footer>
    </div>
  );
}
