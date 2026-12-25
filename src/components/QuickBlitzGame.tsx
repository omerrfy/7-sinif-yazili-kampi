import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  CheckCircle2,
  Flame,
  Heart,
  Play,
  RotateCcw,
  Sparkles,
  Timer,
  Trophy,
  XCircle,
  Zap,
} from 'lucide-react';
import type { SubjectData, SubjectId } from '../types/curriculum';

export interface QuickBlitzGameProps {
  subjects: SubjectData[];
  initialSubjectId?: SubjectId;
  onGameComplete: (score: number, xpEarned: number, subjectId: SubjectId | 'all') => void;
  onAnswer?: (subjectId: SubjectId, isCorrect: boolean) => void;
}

type GamePhase = 'ready' | 'playing' | 'finished';
type FinishReason = 'time' | 'hearts' | 'quit';

interface BlitzCard {
  id: string;
  subjectId: SubjectId;
  subjectName: string;
  subjectEmoji: string;
  subjectGradient: string;
  kind: 'true_false' | 'mcq' | 'flashcard';
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

interface MissedBlitzItem {
  card: BlitzCard;
  chosenIndex: number;
}

const GAME_DURATION_SECONDS = 60;
const MAX_HEARTS = 3;

function shuffleList<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function getComboMultiplier(streak: number): number {
  if (streak >= 7) return 4;
  if (streak >= 4) return 3;
  if (streak >= 2) return 2;
  return 1;
}

function buildBlitzDeck(
  subjects: SubjectData[],
  selectedSubject: SubjectId | 'all'
): BlitzCard[] {
  const targetSubjects =
    selectedSubject === 'all'
      ? subjects
      : subjects.filter((s) => s.id === selectedSubject);

  const cards: BlitzCard[] = [];

  for (const subject of targetSubjects) {
    const unlockedTopics = (subject.topics ?? []).filter((t) => !t.locked);
    const unlockedTopicIds = new Set(unlockedTopics.map((t) => t.id));

    for (const q of subject.practiceQuestions ?? []) {
      if (!unlockedTopicIds.has(q.topicId)) continue;
      if (q.type === 'true_false' && typeof q.correctBool === 'boolean') {
        cards.push({
          id: `tf-${subject.id}-${q.id}`,
          subjectId: subject.id,
          subjectName: subject.shortName,
          subjectEmoji: subject.emoji,
          subjectGradient: subject.gradient,
          kind: 'true_false',
          prompt: q.prompt,
          options: ['DOĞRU ✓', 'YANLIŞ ✗'],
          correctIndex: q.correctBool ? 0 : 1,
          explanation: q.explanation,
        });
      } else if (
        q.type === 'mcq' &&
        Array.isArray(q.options) &&
        q.options.length >= 2 &&
        typeof q.correctIndex === 'number' &&
        q.correctIndex >= 0 &&
        q.correctIndex < q.options.length
      ) {
        cards.push({
          id: `mcq-${subject.id}-${q.id}`,
          subjectId: subject.id,
          subjectName: subject.shortName,
          subjectEmoji: subject.emoji,
          subjectGradient: subject.gradient,
          kind: 'mcq',
          prompt: q.prompt,
          options: q.options,
          correctIndex: q.correctIndex,
          explanation: q.explanation,
        });
      }
    }

    // Add rapid-fire flashcard checks when a single subject pool is small (unlocked topics only)
    const subjectDirectCount = cards.filter((c) => c.subjectId === subject.id).length;
    if (subjectDirectCount < 16) {
      const allFlashcards = unlockedTopics.flatMap((t) => t.flashcards ?? []);
      const uniqueBacks = Array.from(
        new Set(allFlashcards.map((f) => f.back.trim()).filter(Boolean))
      );

      if (uniqueBacks.length >= 4) {
        for (const fc of allFlashcards.slice(0, 12)) {
          const correctBack = fc.back.trim();
          const distractors = shuffleList(
            uniqueBacks.filter((b) => b !== correctBack)
          ).slice(0, 3);
          if (distractors.length < 3) continue;

          const mixedOptions = shuffleList([correctBack, ...distractors]);
          const correctIdx = mixedOptions.indexOf(correctBack);
          if (correctIdx === -1) continue;

          cards.push({
            id: `fc-${subject.id}-${fc.id}`,
            subjectId: subject.id,
            subjectName: subject.shortName,
            subjectEmoji: subject.emoji,
            subjectGradient: subject.gradient,
            kind: 'flashcard',
            prompt: fc.front,
            options: mixedOptions,
            correctIndex: correctIdx,
            explanation: `${fc.front} → ${correctBack}`,
          });
        }
      }
    }
  }

  return shuffleList(cards);
}

export const QuickBlitzGame: React.FC<QuickBlitzGameProps> = ({
  subjects,
  initialSubjectId,
  onGameComplete,
  onAnswer,
}) => {
  const [selectedSubject, setSelectedSubject] = useState<SubjectId | 'all'>(
    initialSubjectId ?? 'all'
  );
  const [phase, setPhase] = useState<GamePhase>('ready');
  const [finishReason, setFinishReason] = useState<FinishReason>('time');

  const [deck, setDeck] = useState<BlitzCard[]>([]);
  const [cardIndex, setCardIndex] = useState<number>(0);
  const [deckCycle, setDeckCycle] = useState<number>(0);
  const [timeLeft, setTimeLeft] = useState<number>(GAME_DURATION_SECONDS);
  const [hearts, setHearts] = useState<number>(MAX_HEARTS);
  const [score, setScore] = useState<number>(0);
  const [streak, setStreak] = useState<number>(0);
  const [maxStreak, setMaxStreak] = useState<number>(0);
  const [correctCount, setCorrectCount] = useState<number>(0);
  const [wrongCount, setWrongCount] = useState<number>(0);
  const [missedItems, setMissedItems] = useState<MissedBlitzItem[]>([]);
  const [lastXpEarned, setLastXpEarned] = useState<number>(0);
  const [isNewPersonalBest, setIsNewPersonalBest] = useState<boolean>(false);
  const [personalBests, setPersonalBests] = useState<Record<string, number>>({});

  // Rapid feedback state for current card
  const [feedback, setFeedback] = useState<{
    chosenIndex: number;
    isCorrect: boolean;
    pointsDelta: number;
    multiplier: number;
  } | null>(null);

  // Refs for clean async completion without stale closures
  const scoreRef = useRef<number>(0);
  const correctRef = useRef<number>(0);
  const selectedSubjectRef = useRef<SubjectId | 'all'>(selectedSubject);
  const personalBestsRef = useRef<Record<string, number>>({});
  const hasReportedRef = useRef<boolean>(false);
  const advanceTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    selectedSubjectRef.current = selectedSubject;
  }, [selectedSubject]);

  useEffect(() => {
    if (
      phase === 'ready' &&
      initialSubjectId &&
      subjects.some((s) => s.id === initialSubjectId)
    ) {
      setSelectedSubject(initialSubjectId);
    }
  }, [initialSubjectId, phase, subjects]);

  // Clear pending timeout on unmount
  useEffect(() => {
    return () => {
      if (advanceTimeoutRef.current !== null) {
        window.clearTimeout(advanceTimeoutRef.current);
      }
    };
  }, []);

  const poolCounts = useMemo(() => {
    const counts: Record<string, number> = {
      all: buildBlitzDeck(subjects, 'all').length,
    };
    for (const s of subjects) {
      counts[s.id] = buildBlitzDeck(subjects, s.id).length;
    }
    return counts;
  }, [subjects]);

  const finishGame = useCallback(
    (reason: FinishReason) => {
      if (advanceTimeoutRef.current !== null) {
        window.clearTimeout(advanceTimeoutRef.current);
        advanceTimeoutRef.current = null;
      }

      setFinishReason(reason);
      setPhase('finished');
      setFeedback(null);

      if (!hasReportedRef.current) {
        hasReportedRef.current = true;
        const finalScore = scoreRef.current;
        const finalCorrect = correctRef.current;
        const subjectKey = selectedSubjectRef.current;
        const xpEarned =
          finalCorrect > 0
            ? Math.min(150, Math.max(15, Math.round(finalScore / 25) + finalCorrect * 3))
            : 0;

        setLastXpEarned(xpEarned);
        const prevBest = personalBestsRef.current[subjectKey] ?? 0;
        const beatRecord = finalScore > prevBest && finalScore > 0;
        setIsNewPersonalBest(beatRecord);
        if (beatRecord) {
          const updatedBests = { ...personalBestsRef.current, [subjectKey]: finalScore };
          personalBestsRef.current = updatedBests;
          setPersonalBests(updatedBests);
        }

        onGameComplete(finalScore, xpEarned, subjectKey);
      }
    },
    [onGameComplete]
  );

  // 60-second countdown timer (pure state updater)
  useEffect(() => {
    if (phase !== 'playing') return undefined;

    const interval = window.setInterval(() => {
      setTimeLeft((prev) => Math.max(0, prev - 1));
    }, 1000);

    return () => window.clearInterval(interval);
  }, [phase]);

  // Trigger clean game end when timer hits 0
  useEffect(() => {
    if (phase === 'playing' && timeLeft === 0) {
      finishGame('time');
    }
  }, [phase, timeLeft, finishGame]);

  const startGame = useCallback(
    (overrideSubject?: SubjectId | 'all') => {
      const subjectToUse = overrideSubject ?? selectedSubject;
      const freshDeck = buildBlitzDeck(subjects, subjectToUse);
      if (freshDeck.length === 0) return;

      if (advanceTimeoutRef.current !== null) {
        window.clearTimeout(advanceTimeoutRef.current);
        advanceTimeoutRef.current = null;
      }

      setSelectedSubject(subjectToUse);
      selectedSubjectRef.current = subjectToUse;
      setDeck(freshDeck);
      setCardIndex(0);
      setDeckCycle(0);
      setTimeLeft(GAME_DURATION_SECONDS);
      setHearts(MAX_HEARTS);
      setScore(0);
      setStreak(0);
      setMaxStreak(0);
      setCorrectCount(0);
      setWrongCount(0);
      setMissedItems([]);
      setFeedback(null);
      setLastXpEarned(0);
      setIsNewPersonalBest(false);

      scoreRef.current = 0;
      correctRef.current = 0;
      hasReportedRef.current = false;
      setPhase('playing');
    },
    [selectedSubject, subjects]
  );

  const currentCard: BlitzCard | undefined = deck[cardIndex];

  const handleAnswer = useCallback(
    (optionIndex: number) => {
      if (phase !== 'playing' || !currentCard || feedback !== null) return;

      const isCorrect = optionIndex === currentCard.correctIndex;
      onAnswer?.(currentCard.subjectId, isCorrect);

      if (isCorrect) {
        const nextStreak = streak + 1;
        const mult = getComboMultiplier(nextStreak);
        const pointsDelta = 100 * mult;
        const nextScore = scoreRef.current + pointsDelta;

        scoreRef.current = nextScore;
        correctRef.current += 1;

        setScore(nextScore);
        setStreak(nextStreak);
        setMaxStreak((prev) => Math.max(prev, nextStreak));
        setCorrectCount((prev) => prev + 1);
        setFeedback({
          chosenIndex: optionIndex,
          isCorrect: true,
          pointsDelta,
          multiplier: mult,
        });

        advanceTimeoutRef.current = window.setTimeout(() => {
          advanceTimeoutRef.current = null;
          setFeedback(null);
          const nextIdx = cardIndex + 1;
          if (nextIdx >= deck.length) {
            setDeck((d) => shuffleList(d));
            setDeckCycle((c) => c + 1);
            setCardIndex(0);
          } else {
            setCardIndex(nextIdx);
          }
        }, 520);
      } else {
        const nextHearts = hearts - 1;
        setStreak(0);
        setHearts(nextHearts);
        setWrongCount((prev) => prev + 1);
        setMissedItems((prev) => [...prev, { card: currentCard, chosenIndex: optionIndex }]);
        setFeedback({
          chosenIndex: optionIndex,
          isCorrect: false,
          pointsDelta: 0,
          multiplier: 1,
        });

        advanceTimeoutRef.current = window.setTimeout(() => {
          advanceTimeoutRef.current = null;
          if (nextHearts <= 0) {
            finishGame('hearts');
          } else {
            setFeedback(null);
            const nextIdx = cardIndex + 1;
            if (nextIdx >= deck.length) {
              setDeck((d) => shuffleList(d));
              setDeckCycle((c) => c + 1);
              setCardIndex(0);
            } else {
              setCardIndex(nextIdx);
            }
          }
        }, 900);
      }
    },
    [phase, currentCard, feedback, streak, hearts, cardIndex, deck.length, finishGame, onAnswer]
  );

  // Keyboard shortcuts during gameplay
  useEffect(() => {
    if (phase !== 'playing' || !currentCard || feedback !== null) return undefined;

    const onKeyDown = (e: KeyboardEvent) => {
      const key = e.key.toLocaleLowerCase('tr-TR');
      if (currentCard.kind === 'true_false') {
        if (key === 'd' || key === '1') {
          e.preventDefault();
          handleAnswer(0);
        } else if (key === 'y' || key === '2') {
          e.preventDefault();
          handleAnswer(1);
        }
      } else {
        const map: Record<string, number> = {
          '1': 0,
          a: 0,
          '2': 1,
          b: 1,
          '3': 2,
          c: 2,
          '4': 3,
          d: 3,
        };
        if (key in map && map[key] < currentCard.options.length) {
          e.preventDefault();
          handleAnswer(map[key]);
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [phase, currentCard, feedback, handleAnswer]);

  const currentMultiplier = getComboMultiplier(streak);
  const timePercent = Math.round((timeLeft / GAME_DURATION_SECONDS) * 100);
  const totalAnswered = correctCount + wrongCount;
  const accuracy = totalAnswered > 0 ? Math.round((correctCount / totalAnswered) * 100) : 0;

  // ============================================================================
  // LOBBY / SUBJECT PICKER
  // ============================================================================
  if (phase === 'ready') {
    const selectedPoolCount = poolCounts[selectedSubject] ?? 0;
    const bestForSelected = personalBests[selectedSubject] ?? 0;

    return (
      <div className="mx-auto max-w-4xl space-y-6">
        {/* Arcade Hero Card */}
        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-lg dark:border-slate-800 dark:bg-slate-900">
          <div className="bg-gradient-to-r from-violet-600 via-indigo-600 to-cyan-500 px-6 py-8 text-center text-white sm:px-8">
            <div className="mx-auto inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3.5 py-1 text-xs font-black tracking-wide uppercase backdrop-blur-sm">
              <Zap className="h-3.5 w-3.5 fill-amber-300 text-amber-300" />
              Hızlı Refleks Mini Oyunu
            </div>
            <h1 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
              ⚡ 60 Saniye Bilgi Avı
            </h1>
            <p className="mx-auto mt-2 max-w-xl text-sm font-medium text-white/90 sm:text-base">
              Süre bitmeden soruları yıldırım gibi çöz, kombo çarpanını x4&apos;e çıkar ve rekorunu
              kır!
            </p>

            {/* Quick Rules Strip */}
            <div className="mt-6 grid grid-cols-3 gap-2.5 sm:gap-4">
              <div className="rounded-2xl bg-white/15 p-3 backdrop-blur-sm">
                <div className="text-lg font-black">⏱️ 60 sn</div>
                <div className="text-[11px] font-semibold text-white/85">Hızlı Geri Sayım</div>
              </div>
              <div className="rounded-2xl bg-white/15 p-3 backdrop-blur-sm">
                <div className="text-lg font-black">❤️❤️❤️</div>
                <div className="text-[11px] font-semibold text-white/85">3 Kalp Hakkı</div>
              </div>
              <div className="rounded-2xl bg-white/15 p-3 backdrop-blur-sm">
                <div className="text-lg font-black">🔥 x4 Kombo</div>
                <div className="text-[11px] font-semibold text-white/85">Seri Puan Katlayıcı</div>
              </div>
            </div>
          </div>

          {/* Subject Selection Grid */}
          <div className="p-6 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-sm font-black uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Hangi Dersten Yarışmak İstersin?
              </h2>
              {bestForSelected > 0 && (
                <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-3 py-1 text-xs font-black text-amber-800 dark:bg-amber-950/60 dark:text-amber-300">
                  <Trophy className="h-3.5 w-3.5" />
                  Kişisel Rekor: {bestForSelected.toLocaleString('tr-TR')}
                </span>
              )}
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
              {/* All Subjects Mix */}
              <button
                type="button"
                onClick={() => setSelectedSubject('all')}
                className={`col-span-2 flex items-center justify-between gap-3 rounded-2xl border-2 p-4 text-left transition active:translate-y-0.5 sm:col-span-1 lg:col-span-2 ${
                  selectedSubject === 'all'
                    ? 'border-indigo-600 bg-indigo-50 shadow-sm dark:border-indigo-400 dark:bg-indigo-950/50'
                    : 'border-slate-200 bg-slate-50/70 hover:border-indigo-300 dark:border-slate-700 dark:bg-slate-800/70 dark:hover:border-indigo-500'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl">🎲</span>
                  <div>
                    <div className="text-sm font-black text-slate-900 dark:text-white">
                      Tüm Dersler Karışık
                    </div>
                    <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                      {poolCounts.all ?? 0} soru havuzu
                    </div>
                  </div>
                </div>
                {selectedSubject === 'all' && (
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-indigo-600 dark:text-indigo-400" />
                )}
              </button>

              {subjects.map((subj) => {
                const active = selectedSubject === subj.id;
                const count = poolCounts[subj.id] ?? 0;
                return (
                  <button
                    key={subj.id}
                    type="button"
                    onClick={() => setSelectedSubject(subj.id)}
                    className={`flex items-center justify-between gap-2 rounded-2xl border-2 p-3.5 text-left transition active:translate-y-0.5 ${
                      active
                        ? 'border-indigo-600 bg-indigo-50 shadow-sm dark:border-indigo-400 dark:bg-indigo-950/50'
                        : 'border-slate-200 bg-white hover:border-indigo-300 dark:border-slate-700 dark:bg-slate-800/70 dark:hover:border-indigo-500'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5 text-sm font-black text-slate-900 dark:text-white">
                        <span>{subj.emoji}</span>
                        <span className="truncate">{subj.shortName}</span>
                      </div>
                      <div className="mt-0.5 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                        {count} soru
                      </div>
                    </div>
                    {active && (
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-indigo-600 dark:text-indigo-400" />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="mt-7 flex flex-col items-center gap-2">
              <button
                type="button"
                disabled={selectedPoolCount === 0}
                onClick={() => startGame()}
                className="inline-flex w-full items-center justify-center gap-2.5 rounded-2xl border-b-4 border-indigo-800 bg-gradient-to-r from-indigo-600 to-violet-600 px-8 py-4 text-lg font-black text-white shadow-lg transition hover:brightness-110 active:translate-y-0.5 disabled:opacity-50 sm:w-auto sm:min-w-[280px]"
              >
                <Play className="h-5 w-5 fill-white" />
                OYUNU BAŞLAT ⚡
              </button>
              <p className="text-xs font-semibold text-slate-400 dark:text-slate-500">
                İpucu: Bilgisayarda A-B-C-D / 1-2-3-4 veya D/Y tuşlarıyla ışık hızında oynayabilirsin!
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ============================================================================
  // ACTIVE ARCADE GAMEPLAY
  // ============================================================================
  if (phase === 'playing' && currentCard) {
    const timerBarColor =
      timeLeft <= 10
        ? 'bg-rose-500'
        : timeLeft <= 20
          ? 'bg-amber-500'
          : 'bg-emerald-500';

    return (
      <div className="mx-auto max-w-3xl space-y-4">
        {/* Arcade HUD */}
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-3">
            {/* Timer */}
            <div
              className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 font-mono text-lg font-black tabular-nums ${
                timeLeft <= 10
                  ? 'animate-pulse bg-rose-100 text-rose-700 dark:bg-rose-950/70 dark:text-rose-300'
                  : timeLeft <= 20
                    ? 'bg-amber-100 text-amber-800 dark:bg-amber-950/70 dark:text-amber-300'
                    : 'bg-slate-100 text-slate-900 dark:bg-slate-800 dark:text-white'
              }`}
            >
              <Timer className="h-5 w-5" />
              {timeLeft}s
            </div>

            {/* 3 Hearts */}
            <div className="flex items-center gap-1.5" aria-label={`Kalan kalp: ${hearts}`}>
              {Array.from({ length: MAX_HEARTS }, (_, idx) => {
                const alive = idx < hearts;
                return (
                  <Heart
                    key={`heart-${idx}`}
                    className={`h-6 w-6 transition-all duration-300 ${
                      alive
                        ? 'scale-100 fill-rose-500 text-rose-500'
                        : 'scale-90 text-slate-300 dark:text-slate-700'
                    }`}
                  />
                );
              })}
            </div>

            {/* Score & Combo */}
            <div className="flex items-center gap-2">
              <span
                className={`inline-flex items-center gap-1 rounded-xl px-3 py-1.5 text-xs font-black transition-transform ${
                  currentMultiplier >= 4
                    ? 'scale-105 bg-gradient-to-r from-fuchsia-500 to-rose-500 text-white shadow-sm'
                    : currentMultiplier === 3
                      ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-sm'
                      : currentMultiplier === 2
                        ? 'bg-amber-100 text-amber-800 dark:bg-amber-950/70 dark:text-amber-300'
                        : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                <Flame className="h-3.5 w-3.5" />
                x{currentMultiplier}
              </span>

              <div className="rounded-xl bg-indigo-600 px-3.5 py-1.5 font-mono text-base font-black tabular-nums text-white shadow-sm">
                {score.toLocaleString('tr-TR')}
              </div>

              <button
                type="button"
                onClick={() => finishGame('quit')}
                className="rounded-xl border border-slate-200 px-2.5 py-1.5 text-xs font-bold text-slate-500 hover:bg-slate-100 hover:text-slate-800 dark:border-slate-700 dark:text-slate-400 dark:hover:bg-slate-800"
              >
                Bitir
              </button>
            </div>
          </div>

          {/* Shrinking Time Progress Bar */}
          <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
            <div
              className={`h-full rounded-full transition-all duration-1000 ease-linear ${timerBarColor}`}
              style={{ width: `${timePercent}%` }}
            />
          </div>
        </div>

        {/* Question Card */}
        <div
          key={`${currentCard.id}-${deckCycle}-${cardIndex}`}
          className={`rounded-3xl border-2 bg-white p-5 shadow-md transition-all dark:bg-slate-900 sm:p-7 ${
            feedback === null
              ? 'border-slate-200 dark:border-slate-800'
              : feedback.isCorrect
                ? 'border-emerald-400 bg-emerald-50/40 dark:border-emerald-600 dark:bg-emerald-950/20'
                : 'border-rose-400 bg-rose-50/40 dark:border-rose-600 dark:bg-rose-950/20'
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span
              className={`inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r ${currentCard.subjectGradient} px-3 py-1 text-xs font-black text-white shadow-sm`}
            >
              <span>{currentCard.subjectEmoji}</span>
              <span>{currentCard.subjectName}</span>
            </span>

            <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-500 dark:bg-slate-800 dark:text-slate-400">
              {currentCard.kind === 'true_false'
                ? 'Doğru / Yanlış'
                : currentCard.kind === 'flashcard'
                  ? 'Hızlı Kavram Kartı'
                  : 'Hızlı Test'}{' '}
              • Soru #{feedback !== null ? totalAnswered : totalAnswered + 1}
            </span>
          </div>

          <div className="mt-5 text-lg font-black leading-relaxed text-slate-900 whitespace-pre-line dark:text-white sm:text-xl">
            {currentCard.prompt}
          </div>

          {/* Options Grid */}
          <div
            className={`mt-6 grid gap-3 ${
              currentCard.kind === 'true_false'
                ? 'grid-cols-1 sm:grid-cols-2'
                : 'grid-cols-1 sm:grid-cols-2'
            }`}
          >
            {currentCard.options.map((opt, idx) => {
              const isCorrectOption = idx === currentCard.correctIndex;
              const isChosen = feedback?.chosenIndex === idx;
              const letter =
                currentCard.kind === 'true_false'
                  ? idx === 0
                    ? 'D'
                    : 'Y'
                  : String.fromCharCode(65 + idx);

              let btnStyle =
                currentCard.kind === 'true_false'
                  ? idx === 0
                    ? 'border-emerald-200 border-b-4 bg-emerald-50/70 text-emerald-900 hover:border-emerald-400 hover:bg-emerald-100/80 dark:border-emerald-900 dark:bg-emerald-950/30 dark:text-emerald-200'
                    : 'border-rose-200 border-b-4 bg-rose-50/70 text-rose-900 hover:border-rose-400 hover:bg-rose-100/80 dark:border-rose-900 dark:bg-rose-950/30 dark:text-rose-200'
                  : 'border-slate-200 border-b-4 bg-white text-slate-800 hover:border-indigo-400 hover:bg-indigo-50/50 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-100 dark:hover:border-indigo-500';

              if (feedback !== null) {
                if (isCorrectOption) {
                  btnStyle =
                    'border-emerald-500 border-b-4 bg-emerald-500 text-white shadow-md scale-[1.01]';
                } else if (isChosen && !isCorrectOption) {
                  btnStyle =
                    'border-rose-500 border-b-4 bg-rose-500 text-white shadow-md';
                } else {
                  btnStyle =
                    'border-slate-200 bg-slate-50 text-slate-400 opacity-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-600';
                }
              }

              return (
                <button
                  key={`${currentCard.id}-choice-${idx}`}
                  type="button"
                  disabled={feedback !== null}
                  onClick={() => handleAnswer(idx)}
                  className={`flex items-center gap-3 rounded-2xl border-2 p-4 text-left transition-all active:translate-y-0.5 disabled:cursor-default ${
                    currentCard.kind === 'true_false' ? 'justify-center py-5 text-base' : ''
                  } ${btnStyle}`}
                >
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-xs font-black ${
                      feedback !== null && (isCorrectOption || isChosen)
                        ? 'bg-white/25 text-white'
                        : 'bg-black/10 dark:bg-white/10'
                    }`}
                  >
                    {letter}
                  </span>
                  <span className="flex-1 text-sm font-extrabold sm:text-base">{opt}</span>
                </button>
              );
            })}
          </div>

          {/* Instant Feedback Banner */}
          <div className="mt-4 min-h-[44px]">
            {feedback !== null && (
              <div
                className={`flex items-center justify-between gap-2 rounded-2xl px-4 py-2.5 text-sm font-black ${
                  feedback.isCorrect
                    ? 'bg-emerald-500 text-white'
                    : 'bg-rose-500 text-white'
                }`}
              >
                <span className="flex items-center gap-2">
                  {feedback.isCorrect ? (
                    <>
                      <CheckCircle2 className="h-5 w-5" />
                      +{feedback.pointsDelta} Puan!
                      {feedback.multiplier >= 2 && ` 🔥 x${feedback.multiplier} Kombo!`}
                    </>
                  ) : (
                    <>
                      <XCircle className="h-5 w-5" />
                      Yanlış! -1 ❤️ • Doğrusu: {currentCard.options[currentCard.correctIndex]}
                    </>
                  )}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // ============================================================================
  // GAME OVER / RESULTS SUMMARY
  // ============================================================================
  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-lg dark:border-slate-800 dark:bg-slate-900">
        <div
          className={`px-6 py-8 text-center text-white ${
            finishReason === 'hearts'
              ? 'bg-gradient-to-r from-rose-500 to-orange-500'
              : 'bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600'
          }`}
        >
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-white/20 backdrop-blur-sm">
            <Trophy className="h-9 w-9 text-amber-300" />
          </div>
          <h2 className="mt-3 text-2xl font-black tracking-tight sm:text-3xl">
            {finishReason === 'hearts'
              ? '💔 Kalpler Bitti — İyi Mücadele!'
              : finishReason === 'quit'
                ? '⚡ Tur Tamamlandı!'
                : '⏰ Süre Doldu! Şimşek Gibiydin!'}
          </h2>
          {isNewPersonalBest && (
            <div className="mt-2 inline-flex items-center gap-1 rounded-full bg-amber-400 px-3.5 py-1 text-xs font-black text-slate-900 shadow-sm">
              🏆 YENİ KİŞİSEL REKOR!
            </div>
          )}
        </div>

        <div className="p-6">
          {/* 4 Stat Tiles */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-center dark:border-slate-800 dark:bg-slate-800/60">
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Toplam Skor
              </div>
              <div className="mt-1 font-mono text-2xl font-black text-indigo-600 dark:text-indigo-400">
                {score.toLocaleString('tr-TR')}
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-center dark:border-slate-800 dark:bg-slate-800/60">
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Doğru / Oran
              </div>
              <div className="mt-1 text-2xl font-black text-emerald-600 dark:text-emerald-400">
                {correctCount}/{totalAnswered}
              </div>
              <div className="text-[11px] font-bold text-slate-400">%{accuracy}</div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-center dark:border-slate-800 dark:bg-slate-800/60">
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                En Yüksek Kombo
              </div>
              <div className="mt-1 text-2xl font-black text-orange-500">
                🔥 x{getComboMultiplier(maxStreak)}
              </div>
              <div className="text-[11px] font-bold text-slate-400">{maxStreak} seri</div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-center dark:border-slate-800 dark:bg-slate-800/60">
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Kazanılan XP
              </div>
              <div className="mt-1 inline-flex items-center gap-1 text-2xl font-black text-amber-500">
                <Sparkles className="h-5 w-5" />+{lastXpEarned}
              </div>
            </div>
          </div>

          {/* Missed Questions Mini Review */}
          {missedItems.length > 0 && (
            <div className="mt-6 rounded-2xl border border-rose-200 bg-rose-50/70 p-4 dark:border-rose-900/60 dark:bg-rose-950/25">
              <div className="mb-2.5 text-xs font-black uppercase tracking-wider text-rose-700 dark:text-rose-300">
                Kaçırdığın Sorular ({missedItems.length}) — Hemen Öğren!
              </div>
              <div className="space-y-2.5">
                {missedItems.map((item, idx) => (
                  <div
                    key={`missed-${item.card.id}-${idx}`}
                    className="rounded-xl bg-white p-3 text-xs shadow-sm dark:bg-slate-900"
                  >
                    <div className="font-bold text-slate-800 dark:text-slate-100">
                      {item.card.subjectEmoji} {item.card.prompt}
                    </div>
                    <div className="mt-1.5 flex flex-wrap gap-2">
                      <span className="rounded-md bg-rose-100 px-2 py-0.5 font-bold text-rose-700 dark:bg-rose-950/70 dark:text-rose-300">
                        Senin Cevabın: {item.card.options[item.chosenIndex]}
                      </span>
                      <span className="rounded-md bg-emerald-100 px-2 py-0.5 font-extrabold text-emerald-700 dark:bg-emerald-950/70 dark:text-emerald-300">
                        Doğru: {item.card.options[item.card.correctIndex]}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => startGame()}
              className="inline-flex items-center gap-2 rounded-2xl border-b-4 border-indigo-800 bg-indigo-600 px-6 py-3 text-sm font-black text-white shadow-sm transition hover:bg-indigo-500 active:translate-y-0.5"
            >
              <Zap className="h-4 w-4 fill-amber-300 text-amber-300" />
              Tekrar Oyna
            </button>

            <button
              type="button"
              onClick={() => setPhase('ready')}
              className="inline-flex items-center gap-2 rounded-2xl border border-slate-300 border-b-4 bg-white px-6 py-3 text-sm font-black text-slate-700 transition hover:bg-slate-50 active:translate-y-0.5 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              <RotateCcw className="h-4 w-4" />
              Ders Değiştir 🎲
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
