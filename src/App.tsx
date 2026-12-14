import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  BarChart3,
  CalendarDays,
  HelpCircle,
  Pause,
  Volume2,
  VolumeX,
} from 'lucide-react';
import type {
  AttemptRecord,
  GamePhase,
  HintUsage,
  PlayerStats,
  Puzzle,
  SavedPuzzleProgress,
  TileCard,
  TileEvaluation,
} from './types/game';
import {
  PUZZLES,
  getAllTiles,
  getDailyPuzzleInfo,
  getDeterministicTrayOrder,
  getPuzzleById,
} from './data/puzzles';
import { soundEngine } from './utils/sound';
import {
  clearProgress,
  loadProgress,
  loadStats,
  recordGameOutcome,
  saveProgress,
} from './utils/storage';
import { ChainworkLogo } from './components/SuitGlyph';
import { TitleScreen } from './components/TitleScreen';
import { ChainTrack } from './components/ChainTrack';
import { TileRack } from './components/TileRack';
import { HintBar } from './components/HintBar';
import {
  ArchiveModal,
  PauseHelpModal,
  ResultModal,
  StatsModal,
} from './components/Modals';

const FELT_SURFACE_SRC = '/src/assets/images/chainwork_felt_surface_1797233009558.jpg';
const MAX_ATTEMPTS = 4;

interface SessionState {
  puzzleKey: string;
  puzzle: Puzzle;
  isDaily: boolean;
  dailyNumber?: number;
  dateKey?: string;
  placedIds: (string | null)[];
  lockedSlots: boolean[];
  attempts: AttemptRecord[];
  eliminatedDecoyIds: string[];
  confirmedChainIds: string[];
  hints: HintUsage;
  status: 'in_progress' | 'won' | 'lost';
  trayOrder: string[];
}

function createFreshSession(params: {
  puzzleKey: string;
  puzzle: Puzzle;
  isDaily: boolean;
  dailyNumber?: number;
  dateKey?: string;
}): SessionState {
  return {
    puzzleKey: params.puzzleKey,
    puzzle: params.puzzle,
    isDaily: params.isDaily,
    dailyNumber: params.dailyNumber,
    dateKey: params.dateKey,
    placedIds: [null, null, null, null],
    lockedSlots: [false, false, false, false],
    attempts: [],
    eliminatedDecoyIds: [],
    confirmedChainIds: [],
    hints: {
      tier1Used: false,
      tier2SlotIndex: null,
      tier3SlotIndex: null,
    },
    status: 'in_progress',
    trayOrder: getDeterministicTrayOrder(params.puzzle, params.puzzleKey),
  };
}

function hydrateSession(params: {
  puzzleKey: string;
  puzzle: Puzzle;
  isDaily: boolean;
  dailyNumber?: number;
  dateKey?: string;
}): SessionState {
  const saved = loadProgress(params.puzzleKey);
  if (saved && saved.puzzleId === params.puzzle.id) {
    return {
      puzzleKey: params.puzzleKey,
      puzzle: params.puzzle,
      isDaily: params.isDaily,
      dailyNumber: params.dailyNumber,
      dateKey: params.dateKey,
      placedIds: saved.placedIds,
      lockedSlots: saved.lockedSlots,
      attempts: saved.attempts,
      eliminatedDecoyIds: saved.eliminatedDecoyIds,
      confirmedChainIds: saved.confirmedChainIds,
      hints: saved.hints,
      status: saved.status,
      trayOrder: saved.trayOrder,
    };
  }
  return createFreshSession(params);
}

function formatTurnsRemaining(count: number): string {
  if (count === 1) return 'Została 1 próba';
  if (count >= 2 && count <= 4) return `Zostały ${count} próby`;
  return 'Brak prób';
}

export default function App() {
  const dailyInfo = useMemo(() => getDailyPuzzleInfo(), []);
  const dailyKey = `daily-${dailyInfo.dateKey}`;

  const [phase, setPhase] = useState<GamePhase>('TITLE_MENU');
  const [overlay, setOverlay] = useState<'none' | 'stats' | 'archive' | 'help'>('none');
  const [stats, setStats] = useState<PlayerStats>(() => loadStats());
  const [muted, setMuted] = useState<boolean>(() => soundEngine.isMuted());
  const [feltImgError, setFeltImgError] = useState(false);

  const [session, setSession] = useState<SessionState>(() =>
    hydrateSession({
      puzzleKey: dailyKey,
      puzzle: dailyInfo.puzzle,
      isDaily: true,
      dailyNumber: dailyInfo.dailyNumber,
      dateKey: dailyInfo.dateKey,
    })
  );

  const [activeSlotIndex, setActiveSlotIndex] = useState<number | null>(0);
  const [revealingEvals, setRevealingEvals] = useState<(TileEvaluation | null)[] | null>(null);
  const [shaking, setShaking] = useState(false);
  const [feedbackText, setFeedbackText] = useState<string | null>(null);

  const timersRef = useRef<number[]>([]);

  const clearScheduledTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  useEffect(() => {
    return () => clearScheduledTimers();
  }, [clearScheduledTimers]);

  // Zapisuj postęp po każdej zmianie stanu
  useEffect(() => {
    const hasActivity =
      session.attempts.length > 0 ||
      session.placedIds.some(Boolean) ||
      session.hints.tier1Used ||
      session.hints.tier2SlotIndex !== null ||
      session.hints.tier3SlotIndex !== null ||
      session.status !== 'in_progress';

    if (!hasActivity) return;

    const toSave: SavedPuzzleProgress = {
      puzzleKey: session.puzzleKey,
      puzzleId: session.puzzle.id,
      isDaily: session.isDaily,
      dailyNumber: session.dailyNumber,
      dateKey: session.dateKey,
      placedIds: session.placedIds,
      lockedSlots: session.lockedSlots,
      attempts: session.attempts,
      eliminatedDecoyIds: session.eliminatedDecoyIds,
      confirmedChainIds: session.confirmedChainIds,
      hints: session.hints,
      status: session.status,
      trayOrder: session.trayOrder,
    };
    saveProgress(toSave);
  }, [session]);

  const tilesById = useMemo<Record<string, TileCard>>(() => {
    const map: Record<string, TileCard> = {};
    getAllTiles(session.puzzle).forEach((t) => {
      map[t.id] = t;
    });
    return map;
  }, [session.puzzle]);

  const orderedTiles = useMemo<TileCard[]>(
    () =>
      session.trayOrder
        .map((id) => tilesById[id])
        .filter((t): t is TileCard => Boolean(t)),
    [session.trayOrder, tilesById]
  );

  const findNextEmptySlot = useCallback(
    (placed: (string | null)[], locked: boolean[], preferred?: number | null): number | null => {
      if (
        preferred !== undefined &&
        preferred !== null &&
        !locked[preferred] &&
        placed[preferred] === null
      ) {
        return preferred;
      }
      for (let i = 0; i < 4; i++) {
        if (!locked[i] && placed[i] === null) return i;
      }
      return null;
    },
    []
  );

  useEffect(() => {
    setActiveSlotIndex((prev) => findNextEmptySlot(session.placedIds, session.lockedSlots, prev));
  }, [session.placedIds, session.lockedSlots, findNextEmptySlot]);

  const dailySavedStatus = useMemo<'new' | 'in_progress' | 'won' | 'lost'>(() => {
    if (session.puzzleKey === dailyKey) {
      if (session.status !== 'in_progress') return session.status;
      if (session.attempts.length > 0 || session.placedIds.some(Boolean)) return 'in_progress';
      return 'new';
    }
    const saved = loadProgress(dailyKey);
    if (!saved) return 'new';
    return saved.status;
  }, [session, dailyKey]);

  const launchDaily = useCallback(() => {
    clearScheduledTimers();
    setRevealingEvals(null);
    setFeedbackText(null);
    const loaded = hydrateSession({
      puzzleKey: dailyKey,
      puzzle: dailyInfo.puzzle,
      isDaily: true,
      dailyNumber: dailyInfo.dailyNumber,
      dateKey: dailyInfo.dateKey,
    });
    setSession(loaded);
    setOverlay('none');
    if (loaded.status === 'won') {
      setPhase('VICTORY');
    } else if (loaded.status === 'lost') {
      setPhase('GAME_OVER');
    } else {
      setPhase('PLAYING');
    }
  }, [clearScheduledTimers, dailyInfo, dailyKey]);

  const launchArchivePuzzle = useCallback(
    (puzzleId: string, forceReset = false) => {
      clearScheduledTimers();
      setRevealingEvals(null);
      setFeedbackText(null);
      const puzzle = getPuzzleById(puzzleId);
      const key = `archive-${puzzle.id}`;
      if (forceReset) {
        clearProgress(key);
      }
      const loaded = forceReset
        ? createFreshSession({ puzzleKey: key, puzzle, isDaily: false })
        : hydrateSession({ puzzleKey: key, puzzle, isDaily: false });
      setSession(loaded);
      setOverlay('none');
      if (loaded.status === 'won') {
        setPhase('VICTORY');
      } else if (loaded.status === 'lost') {
        setPhase('GAME_OVER');
      } else {
        setPhase('PLAYING');
      }
    },
    [clearScheduledTimers]
  );

  const handleRestartCurrent = useCallback(() => {
    clearScheduledTimers();
    setRevealingEvals(null);
    setFeedbackText(null);
    clearProgress(session.puzzleKey);
    setSession(
      createFreshSession({
        puzzleKey: session.puzzleKey,
        puzzle: session.puzzle,
        isDaily: session.isDaily,
        dailyNumber: session.dailyNumber,
        dateKey: session.dateKey,
      })
    );
    setPhase('PLAYING');
    setOverlay('none');
  }, [clearScheduledTimers, session]);

  const handlePlaceTile = useCallback(
    (tileId: string, explicitSlot?: number) => {
      if (session.status !== 'in_progress' || revealingEvals) return;
      if (session.eliminatedDecoyIds.includes(tileId)) return;

      const existingIdx = session.placedIds.indexOf(tileId);
      if (existingIdx !== -1) {
        if (
          explicitSlot !== undefined &&
          explicitSlot !== existingIdx &&
          !session.lockedSlots[existingIdx] &&
          !session.lockedSlots[explicitSlot]
        ) {
          setSession((prev) => {
            const nextPlaced = [...prev.placedIds];
            const displaced = nextPlaced[explicitSlot];
            nextPlaced[explicitSlot] = tileId;
            nextPlaced[existingIdx] = displaced;
            return { ...prev, placedIds: nextPlaced };
          });
          soundEngine.playTilePlace();
        }
        return;
      }

      const targetSlot =
        explicitSlot !== undefined && !session.lockedSlots[explicitSlot]
          ? explicitSlot
          : findNextEmptySlot(session.placedIds, session.lockedSlots, activeSlotIndex);

      if (targetSlot === null) {
        soundEngine.playInvalid();
        setShaking(true);
        const tid = window.setTimeout(() => setShaking(false), 280);
        timersRef.current.push(tid);
        return;
      }

      setSession((prev) => {
        const nextPlaced = [...prev.placedIds];
        nextPlaced[targetSlot] = tileId;
        return { ...prev, placedIds: nextPlaced };
      });
      setFeedbackText(null);
      soundEngine.playTilePlace();
    },
    [session, revealingEvals, activeSlotIndex, findNextEmptySlot]
  );

  const handleRemoveFromSlot = useCallback(
    (slotIndex: number) => {
      if (session.status !== 'in_progress' || revealingEvals) return;
      if (session.lockedSlots[slotIndex] || !session.placedIds[slotIndex]) return;

      setSession((prev) => {
        const nextPlaced = [...prev.placedIds];
        nextPlaced[slotIndex] = null;
        return { ...prev, placedIds: nextPlaced };
      });
      setActiveSlotIndex(slotIndex);
      soundEngine.playTileRemove();
    },
    [session, revealingEvals]
  );

  const handleClearUnlocked = useCallback(() => {
    if (session.status !== 'in_progress' || revealingEvals) return;
    setSession((prev) => ({
      ...prev,
      placedIds: prev.placedIds.map((id, i) => (prev.lockedSlots[i] ? id : null)),
    }));
    soundEngine.playTileRemove();
  }, [session.status, revealingEvals]);

  const handleUndoLast = useCallback(() => {
    if (session.status !== 'in_progress' || revealingEvals) return;
    for (let i = 3; i >= 0; i--) {
      if (!session.lockedSlots[i] && session.placedIds[i] !== null) {
        handleRemoveFromSlot(i);
        return;
      }
    }
  }, [session.status, session.lockedSlots, session.placedIds, revealingEvals, handleRemoveFromSlot]);

  /* ---------------- Trzypoziomowy system podpowiedzi ---------------- */

  const remainingDecoysToTrim = useMemo(() => {
    return session.puzzle.decoys.filter(
      (d) => !session.eliminatedDecoyIds.includes(d.id) && !session.placedIds.includes(d.id)
    );
  }, [session.puzzle.decoys, session.eliminatedDecoyIds, session.placedIds]);

  const firstUnlockedSlotIndex = useMemo(() => {
    for (let i = 0; i < 4; i++) {
      if (!session.lockedSlots[i]) return i;
    }
    return null;
  }, [session.lockedSlots]);

  const handleUseTier1 = useCallback(() => {
    if (session.status !== 'in_progress' || revealingEvals || session.hints.tier1Used) return;
    const candidates = session.puzzle.decoys
      .filter((d) => !session.eliminatedDecoyIds.includes(d.id))
      .slice(0, 2);
    if (candidates.length === 0) return;

    const removeIds = candidates.map((c) => c.id);
    setSession((prev) => ({
      ...prev,
      eliminatedDecoyIds: Array.from(new Set([...prev.eliminatedDecoyIds, ...removeIds])),
      placedIds: prev.placedIds.map((id, i) =>
        id && removeIds.includes(id) && !prev.lockedSlots[i] ? null : id
      ),
      hints: { ...prev.hints, tier1Used: true },
    }));
    setFeedbackText(
      removeIds.length === 1
        ? 'Podpowiedź 1 · Wykluczono 1 zmyłkę z puli.'
        : `Podpowiedź 1 · Wykluczono ${removeIds.length} zmyłki z puli.`
    );
    soundEngine.playHint(1);
  }, [session, revealingEvals]);

  const handleUseTier2 = useCallback(() => {
    if (
      session.status !== 'in_progress' ||
      revealingEvals ||
      session.hints.tier2SlotIndex !== null
    ) {
      return;
    }
    const targetIdx =
      activeSlotIndex !== null && !session.lockedSlots[activeSlotIndex]
        ? activeSlotIndex
        : firstUnlockedSlotIndex;
    if (targetIdx === null) return;

    setSession((prev) => ({
      ...prev,
      hints: { ...prev.hints, tier2SlotIndex: targetIdx },
    }));
    setFeedbackText(`Podpowiedź 2 · Odkryto trop wyrażenia dla Pola #${targetIdx + 1}.`);
    soundEngine.playHint(2);
  }, [session, revealingEvals, activeSlotIndex, firstUnlockedSlotIndex]);

  const handleUseTier3 = useCallback(() => {
    if (
      session.status !== 'in_progress' ||
      revealingEvals ||
      session.hints.tier3SlotIndex !== null
    ) {
      return;
    }
    const targetIdx =
      activeSlotIndex !== null && !session.lockedSlots[activeSlotIndex]
        ? activeSlotIndex
        : firstUnlockedSlotIndex;
    if (targetIdx === null) return;

    const exactTile = session.puzzle.solution[targetIdx];
    setSession((prev) => {
      const nextPlaced = prev.placedIds.map((id, i) => {
        if (i === targetIdx) return exactTile.id;
        if (id === exactTile.id) return null;
        return id;
      });
      const nextLocked = [...prev.lockedSlots];
      nextLocked[targetIdx] = true;
      return {
        ...prev,
        placedIds: nextPlaced,
        lockedSlots: nextLocked,
        confirmedChainIds: Array.from(new Set([...prev.confirmedChainIds, exactTile.id])),
        hints: { ...prev.hints, tier3SlotIndex: targetIdx },
      };
    });
    setFeedbackText(`Podpowiedź 3 · Zablokowano kafelek ${exactTile.word} w Polu #${targetIdx + 1}.`);
    soundEngine.playHint(3);
  }, [session, revealingEvals, activeSlotIndex, firstUnlockedSlotIndex]);

  const handleNextAvailableHint = useCallback(() => {
    if (!session.hints.tier1Used && remainingDecoysToTrim.length > 0) {
      handleUseTier1();
    } else if (session.hints.tier2SlotIndex === null && firstUnlockedSlotIndex !== null) {
      handleUseTier2();
    } else if (session.hints.tier3SlotIndex === null && firstUnlockedSlotIndex !== null) {
      handleUseTier3();
    }
  }, [
    session.hints,
    remainingDecoysToTrim.length,
    firstUnlockedSlotIndex,
    handleUseTier1,
    handleUseTier2,
    handleUseTier3,
  ]);

  /* ---------------- Sprawdzanie łańcucha i animacja obrotu kart ---------------- */

  const handleSubmitChain = useCallback(() => {
    if (session.status !== 'in_progress' || revealingEvals) return;
    if (session.placedIds.some((id) => id === null)) {
      soundEngine.playInvalid();
      setShaking(true);
      setFeedbackText('Uzupełnij wszystkie 4 pola łańcucha przed sprawdzeniem.');
      const tid = window.setTimeout(() => setShaking(false), 280);
      timersRef.current.push(tid);
      return;
    }

    const submittedIds = session.placedIds as [string, string, string, string];
    const solutionIds = session.puzzle.solution.map((s) => s.id);

    const evaluations = submittedIds.map((id, idx): TileEvaluation => {
      if (id === solutionIds[idx]) return 'exact';
      if (solutionIds.includes(id)) return 'shifted';
      return 'decoy';
    }) as [TileEvaluation, TileEvaluation, TileEvaluation, TileEvaluation];

    setRevealingEvals(evaluations);
    setFeedbackText(null);

    evaluations.forEach((ev, idx) => {
      const tid = window.setTimeout(() => {
        soundEngine.playCardReveal(ev, idx);
      }, idx * 115 + 80);
      timersRef.current.push(tid);
    });

    const settleTid = window.setTimeout(() => {
      const newAttempt: AttemptRecord = {
        tileIds: submittedIds,
        evaluations,
      };
      const allExact = evaluations.every((ev) => ev === 'exact');
      const nextAttempts = [...session.attempts, newAttempt];
      const outOfAttempts = !allExact && nextAttempts.length >= MAX_ATTEMPTS;

      const newlyEliminated = submittedIds.filter((_, i) => evaluations[i] === 'decoy');
      const newlyConfirmed = submittedIds.filter(
        (_, i) => evaluations[i] === 'exact' || evaluations[i] === 'shifted'
      );

      const nextLocked = session.lockedSlots.map(
        (wasLocked, i) => wasLocked || evaluations[i] === 'exact'
      );

      const nextPlaced = allExact
        ? submittedIds
        : outOfAttempts
          ? session.puzzle.solution.map((s) => s.id)
          : submittedIds.map((id, i) => (evaluations[i] === 'exact' ? id : null));

      const nextStatus: 'in_progress' | 'won' | 'lost' = allExact
        ? 'won'
        : outOfAttempts
          ? 'lost'
          : 'in_progress';

      setSession((prev) => ({
        ...prev,
        attempts: nextAttempts,
        lockedSlots: allExact || outOfAttempts ? [true, true, true, true] : nextLocked,
        placedIds: nextPlaced,
        eliminatedDecoyIds: Array.from(new Set([...prev.eliminatedDecoyIds, ...newlyEliminated])),
        confirmedChainIds: Array.from(new Set([...prev.confirmedChainIds, ...newlyConfirmed])),
        status: nextStatus,
      }));
      setRevealingEvals(null);

      if (allExact) {
        const updatedStats = recordGameOutcome({
          won: true,
          attemptsUsed: nextAttempts.length,
          hints: session.hints,
          puzzleId: session.puzzle.id,
          isDaily: session.isDaily,
          dateKey: session.dateKey,
        });
        setStats(updatedStats);
        setFeedbackText('Łańcuch zamknięty! Wszystkie ogniwa poprawne.');
        soundEngine.playVictory();
        const modalTid = window.setTimeout(() => setPhase('VICTORY'), 420);
        timersRef.current.push(modalTid);
      } else if (outOfAttempts) {
        const updatedStats = recordGameOutcome({
          won: false,
          attemptsUsed: nextAttempts.length,
          hints: session.hints,
          puzzleId: session.puzzle.id,
          isDaily: session.isDaily,
          dateKey: session.dateKey,
        });
        setStats(updatedStats);
        setFeedbackText('Wykorzystano wszystkie próby. Odsłonięto pełny łańcuch.');
        soundEngine.playDefeat();
        const modalTid = window.setTimeout(() => setPhase('GAME_OVER'), 480);
        timersRef.current.push(modalTid);
      } else {
        const exactCount = evaluations.filter((e) => e === 'exact').length;
        const shiftedCount = evaluations.filter((e) => e === 'shifted').length;
        const decoyCount = evaluations.filter((e) => e === 'decoy').length;
        const summaryParts: string[] = [];
        if (exactCount > 0) summaryParts.push(`Trafione: ${exactCount}`);
        if (shiftedCount > 0) summaryParts.push(`Inne pole: ${shiftedCount}`);
        if (decoyCount > 0) summaryParts.push(`Wykluczone zmyłki: ${decoyCount}`);
        setFeedbackText(summaryParts.join(' · '));
      }
    }, 900);

    timersRef.current.push(settleTid);
  }, [session, revealingEvals]);

  /* ---------------- Skróty klawiszowe ---------------- */

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;

      if (e.key === 'Escape') {
        if (overlay !== 'none') {
          setOverlay('none');
          return;
        }
        if (phase === 'PLAYING') {
          setPhase('PAUSED');
        } else if (phase === 'PAUSED') {
          setPhase('PLAYING');
        } else if (phase === 'VICTORY' || phase === 'GAME_OVER') {
          setPhase('PLAYING');
        }
        return;
      }

      if (overlay !== 'none') return;

      if (phase === 'TITLE_MENU') {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          launchDaily();
        }
        return;
      }

      if (phase !== 'PLAYING' || session.status !== 'in_progress' || revealingEvals) return;

      if (e.key >= '1' && e.key <= '8') {
        const idx = Number(e.key) - 1;
        const tile = orderedTiles[idx];
        if (tile) {
          e.preventDefault();
          handlePlaceTile(tile.id);
        }
        return;
      }

      if (e.key === 'Backspace') {
        e.preventDefault();
        handleUndoLast();
        return;
      }

      if (e.key === 'Enter') {
        e.preventDefault();
        handleSubmitChain();
        return;
      }

      if (e.key === 'h' || e.key === 'H') {
        e.preventDefault();
        handleNextAvailableHint();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    phase,
    overlay,
    session.status,
    revealingEvals,
    orderedTiles,
    launchDaily,
    handlePlaceTile,
    handleUndoLast,
    handleSubmitChain,
    handleNextAvailableHint,
  ]);

  const handlePlayNextArchive = useCallback(() => {
    const currentIdx = PUZZLES.findIndex((p) => p.id === session.puzzle.id);
    for (let offset = 1; offset <= PUZZLES.length; offset++) {
      const candidate = PUZZLES[(currentIdx + offset) % PUZZLES.length];
      if (!stats.completedPuzzleIds.includes(candidate.id)) {
        launchArchivePuzzle(candidate.id);
        return;
      }
    }
    const nextPuzzle = PUZZLES[(currentIdx + 1) % PUZZLES.length];
    launchArchivePuzzle(nextPuzzle.id, true);
  }, [session.puzzle.id, stats.completedPuzzleIds, launchArchivePuzzle]);

  const handleToggleMute = () => {
    setMuted(soundEngine.toggleMute());
  };

  const attemptsRemaining = Math.max(0, MAX_ATTEMPTS - session.attempts.length);
  const canClear = session.placedIds.some((id, idx) => id !== null && !session.lockedSlots[idx]);
  const canSubmit = session.placedIds.every((id) => id !== null);
  const isFinished = session.status !== 'in_progress';

  return (
    <div className="min-h-screen w-full bg-[#0D211C] text-[#F4EFE4]">
      {phase === 'TITLE_MENU' ? (
        <TitleScreen
          dailyNumber={dailyInfo.dailyNumber}
          formattedDate={dailyInfo.formattedDate}
          dailyTitle={dailyInfo.puzzle.title}
          dailyStatus={dailySavedStatus}
          stats={stats}
          onStartDaily={launchDaily}
          onOpenArchive={() => setOverlay('archive')}
          onOpenStats={() => setOverlay('stats')}
          onOpenHelp={() => setOverlay('help')}
        />
      ) : (
        <div className="relative flex min-h-screen w-full flex-col justify-between overflow-x-hidden">
          {/* Sukienne tło stołu */}
          <div className="pointer-events-none fixed inset-0 z-0">
            {!feltImgError ? (
              <img
                src={FELT_SURFACE_SRC}
                alt=""
                aria-hidden="true"
                referrerPolicy="no-referrer"
                onError={() => setFeltImgError(true)}
                className="h-full w-full object-cover opacity-55"
              />
            ) : (
              <div className="h-full w-full bg-[radial-gradient(circle_at_50%_30%,#173A2F_0%,#0B1D18_80%)]" />
            )}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_25%,rgba(5,16,12,0.62)_100%)]" />
          </div>

          {/* Dyskretny nagłówek HUD */}
          <header className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between gap-4 border-b border-[#F4EFE4]/10 px-4 py-3 sm:px-8">
            <button
              type="button"
              onClick={() => setPhase('TITLE_MENU')}
              className="inline-flex min-h-[40px] items-center gap-2.5 whitespace-nowrap shrink-0 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D99B26]"
            >
              <ChainworkLogo className="h-5 w-10" />
              <span className="font-display text-xl font-bold tracking-tight text-[#FAF6ED]">
                Chainwork
              </span>
            </button>

            {/* Status bieżącej rozgrywki */}
            <div className="hidden items-center gap-2.5 text-xs font-medium text-[#C8C1B3] md:flex">
              <span className="font-mono text-[#E5B34B] tabular-nums">
                {session.isDaily && session.dailyNumber
                  ? `Zagadka #${session.dailyNumber}`
                  : 'Archiwum'}
              </span>
              <span aria-hidden="true">·</span>
              <span className="text-[#FAF6ED]">{session.puzzle.title}</span>
              <span aria-hidden="true">·</span>
              <span>{session.puzzle.difficulty}</span>
              <span aria-hidden="true">·</span>
              <span
                className={`font-mono font-semibold tabular-nums ${
                  attemptsRemaining <= 1 && !isFinished ? 'text-[#FCA5A5]' : 'text-[#FAF6ED]'
                }`}
              >
                {isFinished
                  ? session.status === 'won'
                    ? `Rozwiązano (${session.attempts.length}/4)`
                    : 'Odsłonięto'
                  : formatTurnsRemaining(attemptsRemaining)}
              </span>
            </div>

            {/* Przyciski narzędziowe */}
            <div className="flex items-center gap-1 sm:gap-1.5">
              <button
                type="button"
                onClick={() => setOverlay('archive')}
                aria-label="Otwórz archiwum zagadek"
                title="Archiwum"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-[#D8D1C2] transition-colors duration-150 hover:bg-[#17382D] hover:text-[#FAF6ED] focus-visible:outline-2 focus-visible:outline-[#D99B26]"
              >
                <CalendarDays className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setOverlay('stats')}
                aria-label="Otwórz statystyki i serię"
                title="Statystyki"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-[#D8D1C2] transition-colors duration-150 hover:bg-[#17382D] hover:text-[#FAF6ED] focus-visible:outline-2 focus-visible:outline-[#D99B26]"
              >
                <BarChart3 className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={handleToggleMute}
                aria-label={muted ? 'Włącz dźwięk' : 'Wycisz dźwięk'}
                title={muted ? 'Włącz dźwięk' : 'Wycisz dźwięk'}
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-[#D8D1C2] transition-colors duration-150 hover:bg-[#17382D] hover:text-[#FAF6ED] focus-visible:outline-2 focus-visible:outline-[#D99B26]"
              >
                {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
              </button>
              <button
                type="button"
                onClick={() => setOverlay('help')}
                aria-label="Zasady gry"
                title="Zasady"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-[#D8D1C2] transition-colors duration-150 hover:bg-[#17382D] hover:text-[#FAF6ED] focus-visible:outline-2 focus-visible:outline-[#D99B26]"
              >
                <HelpCircle className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setPhase('PAUSED')}
                aria-label="Wstrzymaj grę"
                title="Pauza (Esc)"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-[#D8D1C2] transition-colors duration-150 hover:bg-[#17382D] hover:text-[#FAF6ED] focus-visible:outline-2 focus-visible:outline-[#D99B26]"
              >
                <Pause className="h-4 w-4" />
              </button>
            </div>
          </header>

          {/* Pasek statusu na mniejszych ekranach */}
          <div className="relative z-10 flex items-center justify-between px-4 pt-2.5 text-xs text-[#C6BFAF] md:hidden">
            <span>
              <span className="font-mono text-[#E5B34B] tabular-nums">
                {session.isDaily && session.dailyNumber
                  ? `Zagadka #${session.dailyNumber}`
                  : 'Archiwum'}
              </span>{' '}
              · {session.puzzle.title}
            </span>
            <span className="font-mono font-semibold text-[#FAF6ED] tabular-nums">
              {isFinished
                ? session.status === 'won'
                  ? 'Rozwiązano'
                  : 'Odsłonięto'
                : `${attemptsRemaining}/4 próby`}
            </span>
          </div>

          {/* Główna plansza rozgrywki */}
          <main className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center gap-6 px-4 py-5 sm:px-8 sm:py-6">
            <ChainTrack
              puzzle={session.puzzle}
              tilesById={tilesById}
              placedIds={session.placedIds}
              lockedSlots={session.lockedSlots}
              activeSlotIndex={activeSlotIndex}
              revealingEvals={revealingEvals}
              shaking={shaking}
              isFinished={isFinished}
              onSelectSlot={(idx) => setActiveSlotIndex(idx)}
              onRemoveFromSlot={handleRemoveFromSlot}
              onDropTileOnSlot={(slotIdx, tileId) => handlePlaceTile(tileId, slotIdx)}
            />

            <HintBar
              puzzle={session.puzzle}
              hints={session.hints}
              attempts={session.attempts}
              canTrimDecoys={session.puzzle.decoys.some(
                (d) => !session.eliminatedDecoyIds.includes(d.id)
              )}
              hasUnsolvedSlots={firstUnlockedSlotIndex !== null}
              canClear={canClear}
              canSubmit={canSubmit}
              isFinished={isFinished}
              isRevealing={Boolean(revealingEvals)}
              feedbackText={feedbackText}
              onUseTier1={handleUseTier1}
              onUseTier2={handleUseTier2}
              onUseTier3={handleUseTier3}
              onClearUnlocked={handleClearUnlocked}
              onSubmitChain={handleSubmitChain}
              onViewResult={() =>
                setPhase(session.status === 'won' ? 'VICTORY' : 'GAME_OVER')
              }
            />

            <TileRack
              orderedTiles={orderedTiles}
              placedIds={session.placedIds}
              eliminatedDecoyIds={session.eliminatedDecoyIds}
              confirmedChainIds={session.confirmedChainIds}
              disabled={isFinished || Boolean(revealingEvals)}
              onTileClick={(tileId) => handlePlaceTile(tileId)}
            />
          </main>

          {/* Dolna linia skrótów klawiszowych */}
          <footer className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between px-4 pb-4 text-[11px] text-[#9EB0A8] sm:px-8">
            <span className="font-mono">
              Klawisze 1–8 Połóż · Backspace Cofnij · Enter Sprawdź · H Podpowiedź · Esc Pauza
            </span>
            <span className="hidden font-mono tabular-nums sm:inline">
              Seria: {stats.currentStreak}
            </span>
          </footer>
        </div>
      )}

      {/* Okno wyniku */}
      {(phase === 'VICTORY' || phase === 'GAME_OVER') && overlay === 'none' && (
        <ResultModal
          won={phase === 'VICTORY'}
          puzzle={session.puzzle}
          isDaily={session.isDaily}
          dailyNumber={session.dailyNumber}
          attempts={session.attempts}
          hints={session.hints}
          stats={stats}
          onClose={() => setPhase('PLAYING')}
          onOpenStats={() => setOverlay('stats')}
          onPlayNextArchive={handlePlayNextArchive}
          onReplay={() => launchArchivePuzzle(session.puzzle.id, true)}
        />
      )}

      {/* Pauza */}
      {phase === 'PAUSED' && overlay === 'none' && (
        <PauseHelpModal
          mode="pause"
          isPlaying
          onResume={() => setPhase('PLAYING')}
          onRestartPuzzle={handleRestartCurrent}
          onBackToTitle={() => setPhase('TITLE_MENU')}
        />
      )}

      {/* Zasady gry */}
      {overlay === 'help' && (
        <PauseHelpModal
          mode="help"
          isPlaying={phase !== 'TITLE_MENU'}
          onResume={() => setOverlay('none')}
          onRestartPuzzle={handleRestartCurrent}
          onBackToTitle={() => {
            setOverlay('none');
            setPhase('TITLE_MENU');
          }}
        />
      )}

      {/* Statystyki */}
      {overlay === 'stats' && (
        <StatsModal stats={stats} onClose={() => setOverlay('none')} />
      )}

      {/* Archiwum 18 zagadek */}
      {overlay === 'archive' && (
        <ArchiveModal
          dailyPuzzleId={dailyInfo.puzzle.id}
          dailyNumber={dailyInfo.dailyNumber}
          activePuzzleId={session.puzzle.id}
          activeIsDaily={session.isDaily}
          completedPuzzleIds={stats.completedPuzzleIds}
          onSelectDaily={launchDaily}
          onSelectArchivePuzzle={(id) => launchArchivePuzzle(id)}
          onClose={() => setOverlay('none')}
        />
      )}
    </div>
  );
}
