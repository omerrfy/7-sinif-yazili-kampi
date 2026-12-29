import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  Bot,
  Check,
  CheckCircle2,
  Filter,
  Flame,
  Lightbulb,
  Link2,
  Loader2,
  RefreshCw,
  RotateCcw,
  Shuffle,
  Sparkles,
  Star,
  Target,
  Trophy,
  X,
  XCircle,
} from 'lucide-react';
import type { PracticeQuestion, SubjectData } from '../types/curriculum';
import { evaluateShortAnswerSmart } from '../utils/smartGrader';
import { gradeShortAnswerWithAI } from '../utils/gradeClient';

export interface PracticeArenaProps {
  subject: SubjectData;
  initialTopicId?: string;
  onQuestionAnswered: (questionId: string, isCorrect: boolean, xpEarned: number) => void;
  onSessionComplete?: (stats: {
    correct: number;
    total: number;
    maxStreak: number;
    xpEarned: number;
  }) => void;
}

type DifficultyFilter = 'all' | 'kolay' | 'orta' | 'zor';
type TypeFilter = 'all' | PracticeQuestion['type'];

interface MatchingColorStyle {
  badge: string;
  card: string;
}

const MATCH_PALETTE: MatchingColorStyle[] = [
  {
    badge: 'bg-indigo-600 text-white',
    card: 'border-indigo-400 bg-indigo-50/90 dark:border-indigo-500 dark:bg-indigo-950/40',
  },
  {
    badge: 'bg-teal-600 text-white',
    card: 'border-teal-400 bg-teal-50/90 dark:border-teal-500 dark:bg-teal-950/40',
  },
  {
    badge: 'bg-amber-500 text-white',
    card: 'border-amber-400 bg-amber-50/90 dark:border-amber-500 dark:bg-amber-950/40',
  },
  {
    badge: 'bg-fuchsia-600 text-white',
    card: 'border-fuchsia-400 bg-fuchsia-50/90 dark:border-fuchsia-500 dark:bg-fuchsia-950/40',
  },
  {
    badge: 'bg-sky-600 text-white',
    card: 'border-sky-400 bg-sky-50/90 dark:border-sky-500 dark:bg-sky-950/40',
  },
  {
    badge: 'bg-rose-600 text-white',
    card: 'border-rose-400 bg-rose-50/90 dark:border-rose-500 dark:bg-rose-950/40',
  },
];

const DIFFICULTY_META: Record<
  PracticeQuestion['difficulty'],
  { label: string; xp: number; badgeClass: string }
> = {
  kolay: {
    label: 'Kolay',
    xp: 10,
    badgeClass:
      'bg-emerald-100 text-emerald-700 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800',
  },
  orta: {
    label: 'Orta',
    xp: 15,
    badgeClass:
      'bg-amber-100 text-amber-700 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800',
  },
  zor: {
    label: 'Zor',
    xp: 20,
    badgeClass:
      'bg-rose-100 text-rose-700 border-rose-200 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-800',
  },
};

const TYPE_LABELS: Record<PracticeQuestion['type'], string> = {
  mcq: 'Çoktan Seçmeli',
  true_false: 'Doğru / Yanlış',
  fill_blank: 'Boşluk Doldurma',
  matching: 'Eşleştirme',
};

function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function seededShuffleIndices(length: number, seedStr: string): number[] {
  const indices = Array.from({ length }, (_, idx) => idx);
  if (length <= 1) return indices;

  let seed = 2166136261;
  for (let i = 0; i < seedStr.length; i += 1) {
    seed ^= seedStr.charCodeAt(i);
    seed = Math.imul(seed, 16777619);
  }

  for (let i = indices.length - 1; i > 0; i -= 1) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    const j = seed % (i + 1);
    [indices[i], indices[j]] = [indices[j], indices[i]];
  }

  // Ensure the shuffled order isn't completely identical to [0, 1, ..., n-1]
  const isIdentity = indices.every((val, idx) => val === idx);
  if (isIdentity && length > 1) {
    [indices[0], indices[1]] = [indices[1], indices[0]];
  }
  return indices;
}

export const PracticeArena: React.FC<PracticeArenaProps> = ({
  subject,
  initialTopicId,
  onQuestionAnswered,
  onSessionComplete,
}) => {
  const unlockedTopics = useMemo(
    () => subject.topics.filter((t) => !t.locked),
    [subject.topics]
  );

  const unlockedTopicIds = useMemo(
    () => new Set(unlockedTopics.map((t) => t.id)),
    [unlockedTopics]
  );

  const unlockedQuestions = useMemo(
    () => (subject.practiceQuestions ?? []).filter((q) => unlockedTopicIds.has(q.topicId)),
    [subject.practiceQuestions, unlockedTopicIds]
  );

  const [selectedTopicId, setSelectedTopicId] = useState<string>(() => {
    if (initialTopicId && subject.topics.some((t) => t.id === initialTopicId && !t.locked)) {
      return initialTopicId;
    }
    return 'all';
  });
  const [difficultyFilter, setDifficultyFilter] = useState<DifficultyFilter>('all');
  const [typeFilter, setTypeFilter] = useState<TypeFilter>('all');
  const [mistakeOnlyMode, setMistakeOnlyMode] = useState<boolean>(false);
  const [mistakeIds, setMistakeIds] = useState<string[]>([]);
  const [mistakeRunSnapshot, setMistakeRunSnapshot] = useState<string[]>([]);
  const [shuffleSeed, setShuffleSeed] = useState<number>(0);

  // Session progress state
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [streak, setStreak] = useState<number>(0);
  const [maxStreak, setMaxStreak] = useState<number>(0);
  const [sessionXp, setSessionXp] = useState<number>(0);
  const [correctCount, setCorrectCount] = useState<number>(0);
  const [answeredCount, setAnsweredCount] = useState<number>(0);
  const [sessionMissedIds, setSessionMissedIds] = useState<string[]>([]);
  const [isSessionFinished, setIsSessionFinished] = useState<boolean>(false);

  // Per-question interaction state
  const [showHint, setShowHint] = useState<boolean>(false);
  const [isAnswered, setIsAnswered] = useState<boolean>(false);
  const [isCurrentCorrect, setIsCurrentCorrect] = useState<boolean>(false);
  const [lastEarnedXp, setLastEarnedXp] = useState<number>(0);

  // Smart / AI grading state for fill_blank
  const [isCheckingAI, setIsCheckingAI] = useState<boolean>(false);
  const [aiFeedback, setAiFeedback] = useState<string | null>(null);
  const [aiSource, setAiSource] = useState<'local-flexible' | 'gemini' | 'fallback' | null>(null);
  const [manualAccepted, setManualAccepted] = useState<boolean>(false);

  // Question-type specific inputs
  const [selectedOptionIndex, setSelectedOptionIndex] = useState<number | null>(null);
  const [selectedBool, setSelectedBool] = useState<boolean | null>(null);
  const [blankInput, setBlankInput] = useState<string>('');
  const [selectedLeftIdx, setSelectedLeftIdx] = useState<number | null>(null);
  const [selectedRightOrigIdx, setSelectedRightOrigIdx] = useState<number | null>(null);
  const [matchedPairs, setMatchedPairs] = useState<Record<number, number>>({});

  const sessionReportedRef = useRef<boolean>(false);
  const blankInputRef = useRef<HTMLInputElement | null>(null);
  const blankRequestIdRef = useRef<number>(0);

  const topicMap = useMemo(() => {
    const map = new Map<string, { title: string; emoji: string }>();
    for (const topic of unlockedTopics) {
      map.set(topic.id, { title: topic.title, emoji: topic.emoji });
    }
    return map;
  }, [unlockedTopics]);

  const resetQuestionUi = useCallback(() => {
    blankRequestIdRef.current += 1;
    setShowHint(false);
    setIsAnswered(false);
    setIsCurrentCorrect(false);
    setLastEarnedXp(0);
    setIsCheckingAI(false);
    setAiFeedback(null);
    setAiSource(null);
    setManualAccepted(false);
    setSelectedOptionIndex(null);
    setSelectedBool(null);
    setBlankInput('');
    setSelectedLeftIdx(null);
    setSelectedRightOrigIdx(null);
    setMatchedPairs({});
  }, []);

  const resetSessionProgress = useCallback(() => {
    setCurrentIndex(0);
    setStreak(0);
    setMaxStreak(0);
    setSessionXp(0);
    setCorrectCount(0);
    setAnsweredCount(0);
    setSessionMissedIds([]);
    setIsSessionFinished(false);
    sessionReportedRef.current = false;
    resetQuestionUi();
  }, [resetQuestionUi]);

  const answerLocale: 'tr-TR' | 'en-US' = subject.id === 'ingilizce' ? 'en-US' : 'tr-TR';
  const hasValidInitialTopic = Boolean(initialTopicId && unlockedTopicIds.has(initialTopicId));

  // Reset subject-wide mistake tracker and filters when subject changes
  useEffect(() => {
    setDifficultyFilter('all');
    setTypeFilter('all');
    setMistakeOnlyMode(false);
    setMistakeIds([]);
    setMistakeRunSnapshot([]);
    setShuffleSeed(0);
  }, [subject.id]);

  // Sync topic filter & restart current session when subject or initialTopicId changes
  useEffect(() => {
    setSelectedTopicId(hasValidInitialTopic && initialTopicId ? initialTopicId : 'all');
    setMistakeOnlyMode(false);
    resetSessionProgress();
  }, [subject.id, initialTopicId, hasValidInitialTopic, resetSessionProgress]);

  // Compute filtered question pool (only unlocked exam-scope topics)
  const activeQuestions = useMemo<PracticeQuestion[]>(() => {
    let filtered: PracticeQuestion[];

    if (mistakeOnlyMode) {
      const snapshotSet = new Set(mistakeRunSnapshot);
      filtered = unlockedQuestions.filter((q) => snapshotSet.has(q.id));
    } else {
      filtered = unlockedQuestions.filter((q) => {
        if (selectedTopicId !== 'all' && q.topicId !== selectedTopicId) return false;
        if (difficultyFilter !== 'all' && q.difficulty !== difficultyFilter) return false;
        if (typeFilter !== 'all' && q.type !== typeFilter) return false;
        return true;
      });
    }

    if (shuffleSeed > 0) {
      return shuffleArray(filtered);
    }
    return filtered;
  }, [
    unlockedQuestions,
    mistakeOnlyMode,
    mistakeRunSnapshot,
    selectedTopicId,
    difficultyFilter,
    typeFilter,
    shuffleSeed,
  ]);

  const currentQuestion: PracticeQuestion | undefined = activeQuestions[currentIndex];

  // Focus input automatically when landing on a fill_blank question
  useEffect(() => {
    if (currentQuestion?.type === 'fill_blank' && !isAnswered && !isSessionFinished) {
      const id = window.setTimeout(() => {
        blankInputRef.current?.focus();
      }, 40);
      return () => window.clearTimeout(id);
    }
    return undefined;
  }, [currentQuestion?.id, currentQuestion?.type, isAnswered, isSessionFinished]);

  // Shuffled right column indices for matching questions
  const rightColumnIndices = useMemo<number[]>(() => {
    if (!currentQuestion || currentQuestion.type !== 'matching') return [];
    const pairs = currentQuestion.pairs ?? [];
    return seededShuffleIndices(pairs.length, `${currentQuestion.id}-${shuffleSeed}`);
  }, [currentQuestion, shuffleSeed]);

  // Counts per question type under current topic + difficulty filters (for clear filter badges)
  const typeCounts = useMemo(() => {
    const counts: Record<TypeFilter, number> = {
      all: 0,
      mcq: 0,
      true_false: 0,
      fill_blank: 0,
      matching: 0,
    };
    for (const q of unlockedQuestions) {
      if (selectedTopicId !== 'all' && q.topicId !== selectedTopicId) continue;
      if (difficultyFilter !== 'all' && q.difficulty !== difficultyFilter) continue;
      counts.all += 1;
      counts[q.type] += 1;
    }
    return counts;
  }, [unlockedQuestions, selectedTopicId, difficultyFilter]);

  const topicQuestionCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const q of unlockedQuestions) {
      counts[q.topicId] = (counts[q.topicId] ?? 0) + 1;
    }
    return counts;
  }, [unlockedQuestions]);

  const finalizeAnswer = useCallback(
    (question: PracticeQuestion, correct: boolean) => {
      const nextStreak = correct ? streak + 1 : 0;
      const nextMaxStreak = Math.max(maxStreak, nextStreak);
      const baseXp = DIFFICULTY_META[question.difficulty]?.xp ?? 10;
      const streakBonus = !correct ? 0 : nextStreak >= 5 ? 10 : nextStreak >= 3 ? 5 : 0;
      const xpEarned = correct ? baseXp + streakBonus : 0;

      setIsAnswered(true);
      setIsCurrentCorrect(correct);
      setLastEarnedXp(xpEarned);
      setStreak(nextStreak);
      setMaxStreak(nextMaxStreak);
      setSessionXp((prev) => prev + xpEarned);
      setAnsweredCount((prev) => prev + 1);

      if (correct) {
        setCorrectCount((prev) => prev + 1);
        setMistakeIds((prev) => prev.filter((id) => id !== question.id));
      } else {
        setMistakeIds((prev) => (prev.includes(question.id) ? prev : [...prev, question.id]));
        setSessionMissedIds((prev) =>
          prev.includes(question.id) ? prev : [...prev, question.id]
        );
      }

      onQuestionAnswered(question.id, correct, xpEarned);
    },
    [streak, maxStreak, onQuestionAnswered]
  );

  const handleSelectMcq = useCallback(
    (optionIdx: number) => {
      if (!currentQuestion || isAnswered) return;
      setSelectedOptionIndex(optionIdx);
      const isRight =
        typeof currentQuestion.correctIndex === 'number' &&
        optionIdx === currentQuestion.correctIndex;
      finalizeAnswer(currentQuestion, isRight);
    },
    [currentQuestion, isAnswered, finalizeAnswer]
  );

  const handleSelectTrueFalse = useCallback(
    (choice: boolean) => {
      if (!currentQuestion || isAnswered) return;
      setSelectedBool(choice);
      const isRight =
        typeof currentQuestion.correctBool === 'boolean' &&
        choice === currentQuestion.correctBool;
      finalizeAnswer(currentQuestion, isRight);
    },
    [currentQuestion, isAnswered, finalizeAnswer]
  );

  const handleSubmitBlank = useCallback(
    async (e?: React.FormEvent) => {
      if (e) e.preventDefault();
      if (!currentQuestion || isAnswered || isCheckingAI) return;
      const trimmed = blankInput.trim();
      if (!trimmed) return;

      const accepted = currentQuestion.acceptedAnswers ?? [];
      const localResult = evaluateShortAnswerSmart(trimmed, accepted, answerLocale);

      if (localResult.isCorrect) {
        if (localResult.matchQuality === 'flexible' || localResult.matchQuality === 'fuzzy') {
          setAiSource('local-flexible');
          setAiFeedback(localResult.reason || '✨ Süper! Cevabın anlamca doğru kabul edildi.');
        } else {
          setAiSource(null);
          setAiFeedback(null);
        }
        finalizeAnswer(currentQuestion, true);
        return;
      }

      if (trimmed.length >= 2) {
        blankRequestIdRef.current += 1;
        const reqId = blankRequestIdRef.current;
        setIsCheckingAI(true);
        const res = await gradeShortAnswerWithAI({
          subjectName: subject.name,
          prompt: currentQuestion.prompt,
          studentAnswer: trimmed,
          acceptedAnswers: accepted,
          explanation: currentQuestion.explanation,
        });
        if (reqId !== blankRequestIdRef.current) return;
        setIsCheckingAI(false);

        if (res.source === 'gemini' && typeof res.isCorrect === 'boolean') {
          setAiSource('gemini');
          setAiFeedback(res.feedback || null);
          finalizeAnswer(currentQuestion, res.isCorrect);
          return;
        }

        setAiSource('fallback');
        setAiFeedback(null);
        finalizeAnswer(currentQuestion, false);
        return;
      }

      setAiSource(null);
      setAiFeedback(null);
      finalizeAnswer(currentQuestion, false);
    },
    [
      currentQuestion,
      isAnswered,
      isCheckingAI,
      blankInput,
      answerLocale,
      subject.name,
      finalizeAnswer,
    ]
  );

  const handleAcceptSimilarBlank = useCallback(() => {
    if (!currentQuestion || !isAnswered || isCurrentCorrect || manualAccepted) return;
    const baseXp = DIFFICULTY_META[currentQuestion.difficulty]?.xp ?? 10;
    const nextStreak = streak + 1;

    setManualAccepted(true);
    setIsCurrentCorrect(true);
    setLastEarnedXp(baseXp);
    setCorrectCount((prev) => prev + 1);
    setStreak(nextStreak);
    setMaxStreak((prev) => Math.max(prev, nextStreak));
    setSessionXp((prev) => prev + baseXp);
    setMistakeIds((prev) => prev.filter((id) => id !== currentQuestion.id));
    setSessionMissedIds((prev) => prev.filter((id) => id !== currentQuestion.id));
    onQuestionAnswered(currentQuestion.id, true, baseXp);
  }, [currentQuestion, isAnswered, isCurrentCorrect, manualAccepted, streak, onQuestionAnswered]);

  const assignPair = useCallback((leftIdx: number, rightOrigIdx: number) => {
    setMatchedPairs((prev) => {
      const next: Record<number, number> = {};
      for (const [k, v] of Object.entries(prev)) {
        const numK = Number(k);
        if (v !== rightOrigIdx && numK !== leftIdx) {
          next[numK] = v;
        }
      }
      next[leftIdx] = rightOrigIdx;
      return next;
    });
    setSelectedLeftIdx(null);
    setSelectedRightOrigIdx(null);
  }, []);

  const handleLeftClick = useCallback(
    (leftIdx: number) => {
      if (isAnswered) return;
      if (selectedRightOrigIdx !== null) {
        assignPair(leftIdx, selectedRightOrigIdx);
        return;
      }
      if (selectedLeftIdx === leftIdx) {
        setSelectedLeftIdx(null);
        return;
      }
      setSelectedLeftIdx(leftIdx);
    },
    [isAnswered, selectedLeftIdx, selectedRightOrigIdx, assignPair]
  );

  const handleRightClick = useCallback(
    (rightOrigIdx: number) => {
      if (isAnswered) return;
      if (selectedLeftIdx !== null) {
        assignPair(selectedLeftIdx, rightOrigIdx);
        return;
      }
      if (selectedRightOrigIdx === rightOrigIdx) {
        setSelectedRightOrigIdx(null);
        return;
      }
      setSelectedRightOrigIdx(rightOrigIdx);
    },
    [isAnswered, selectedLeftIdx, selectedRightOrigIdx, assignPair]
  );

  const handleUnpairLeft = useCallback(
    (leftIdx: number, e: React.MouseEvent) => {
      e.stopPropagation();
      if (isAnswered) return;
      setMatchedPairs((prev) => {
        const next = { ...prev };
        delete next[leftIdx];
        return next;
      });
    },
    [isAnswered]
  );

  const handleCheckMatching = useCallback(() => {
    if (!currentQuestion || isAnswered) return;
    const pairs = currentQuestion.pairs ?? [];
    if (pairs.length === 0) return;

    const allCorrect = pairs.every((pair, leftIdx) => {
      const assignedRightOrigIdx = matchedPairs[leftIdx];
      if (typeof assignedRightOrigIdx !== 'number') return false;
      const assignedRightText = pairs[assignedRightOrigIdx]?.right;
      return assignedRightOrigIdx === leftIdx || assignedRightText === pair.right;
    });

    finalizeAnswer(currentQuestion, allCorrect);
  }, [currentQuestion, isAnswered, matchedPairs, finalizeAnswer]);

  const handleNextQuestion = useCallback(() => {
    if (currentIndex + 1 >= activeQuestions.length) {
      setIsSessionFinished(true);
      if (!sessionReportedRef.current && activeQuestions.length > 0) {
        sessionReportedRef.current = true;
        onSessionComplete?.({
          correct: correctCount,
          total: activeQuestions.length,
          maxStreak,
          xpEarned: sessionXp,
        });
      }
      return;
    }
    setCurrentIndex((prev) => prev + 1);
    resetQuestionUi();
  }, [
    currentIndex,
    activeQuestions.length,
    correctCount,
    maxStreak,
    sessionXp,
    onSessionComplete,
    resetQuestionUi,
  ]);

  // Keyboard shortcuts for snappy desktop solving
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (isSessionFinished || !currentQuestion || isCheckingAI) return;
      const target = e.target as HTMLElement | null;
      const isTyping =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable);

      if (isTyping) return;

      if (isAnswered) {
        if (e.key === 'Enter') {
          e.preventDefault();
          handleNextQuestion();
        }
        return;
      }

      const key = e.key.toLocaleLowerCase('tr-TR');
      if (currentQuestion.type === 'mcq') {
        const optionsLen = (currentQuestion.options ?? []).length;
        const map: Record<string, number> = {
          '1': 0,
          a: 0,
          '2': 1,
          b: 1,
          '3': 2,
          c: 2,
          '4': 3,
          d: 3,
          '5': 4,
          e: 4,
        };
        if (key in map && map[key] < optionsLen) {
          e.preventDefault();
          handleSelectMcq(map[key]);
        }
      } else if (currentQuestion.type === 'true_false') {
        if (key === 'd' || key === '1') {
          e.preventDefault();
          handleSelectTrueFalse(true);
        } else if (key === 'y' || key === '2') {
          e.preventDefault();
          handleSelectTrueFalse(false);
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    currentQuestion,
    isAnswered,
    isCheckingAI,
    isSessionFinished,
    handleNextQuestion,
    handleSelectMcq,
    handleSelectTrueFalse,
  ]);

  const handleTopicChange = (topicId: string) => {
    setMistakeOnlyMode(false);
    setSelectedTopicId(topicId);
    resetSessionProgress();
  };

  const handleDifficultyChange = (diff: DifficultyFilter) => {
    setMistakeOnlyMode(false);
    setDifficultyFilter(diff);
    resetSessionProgress();
  };

  const handleTypeChange = (type: TypeFilter) => {
    setMistakeOnlyMode(false);
    setTypeFilter(type);
    resetSessionProgress();
  };

  const handleShuffle = () => {
    setShuffleSeed((prev) => prev + 1);
    resetSessionProgress();
  };

  const handleStartMistakeReview = (idsOverride?: string[]) => {
    const targetIds = idsOverride && idsOverride.length > 0 ? idsOverride : mistakeIds;
    if (targetIds.length === 0) return;
    setMistakeRunSnapshot([...targetIds]);
    setMistakeOnlyMode(true);
    setShuffleSeed((prev) => prev + 1);
    resetSessionProgress();
  };

  const handleExitMistakeMode = () => {
    setMistakeOnlyMode(false);
    resetSessionProgress();
  };

  const handleResetFilters = () => {
    setMistakeOnlyMode(false);
    setSelectedTopicId('all');
    setDifficultyFilter('all');
    setTypeFilter('all');
    setShuffleSeed(0);
    resetSessionProgress();
  };

  const progressPercent =
    activeQuestions.length > 0
      ? Math.round(
          ((isSessionFinished ? activeQuestions.length : currentIndex + (isAnswered ? 1 : 0)) /
            activeQuestions.length) *
            100
        )
      : 0;

  const accuracyPercent =
    answeredCount > 0 ? Math.round((correctCount / answeredCount) * 100) : 0;

  // Render summary feedback tier
  const getSummaryFeedback = (acc: number) => {
    if (acc >= 85) {
      return {
        title: 'Harikasın! Tam Bir Konu Ustasısın! 🏆',
        subtitle: 'Bu tempoyla yazılıdan 100 almak çocuk oyuncağı!',
        gradient: 'from-emerald-500 to-teal-600',
      };
    }
    if (acc >= 65) {
      return {
        title: 'Çok İyi Gidiyorsun! Süper Performans! 🌟',
        subtitle: 'Birkaç küçük eksiği kapattın mı tamamdır!',
        gradient: 'from-indigo-500 to-blue-600',
      };
    }
    if (acc >= 45) {
      return {
        title: 'İyi Başlangıç! Bir Tur Daha Deneyelim! 💪',
        subtitle: 'Yanlışlarına göz atıp tekrar çözersen skorun fırlar!',
        gradient: 'from-amber-500 to-orange-600',
      };
    }
    return {
      title: 'Pes Etmek Yok! Öğrenerek Güçleniyoruz! 🚀',
      subtitle: 'Konu özetine kısaca bakıp yanlışlarını tekrar çözmeyi dene.',
      gradient: 'from-rose-500 to-pink-600',
    };
  };

  // Helper to find which left index is currently paired with a given right original index
  const getPairedLeftForRight = (rightOrigIdx: number): number | null => {
    for (const [lKey, rVal] of Object.entries(matchedPairs)) {
      if (rVal === rightOrigIdx) return Number(lKey);
    }
    return null;
  };

  return (
    <div className="space-y-5">
      {/* Filter & Controls Bar */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600 dark:bg-indigo-950/70 dark:text-indigo-400">
              <Filter className="h-4 w-4" />
            </div>
            <div>
              <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
                Soru Filtresi & Arena Kontrolleri
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {mistakeOnlyMode
                  ? `Yanlış Tekrar Modu • ${activeQuestions.length} soru seçili`
                  : `${activeQuestions.length} soru hazır • ${subject.shortName}`}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {mistakeOnlyMode ? (
              <button
                type="button"
                onClick={handleExitMistakeMode}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-slate-100 px-3 py-2 text-xs font-bold text-slate-700 transition hover:bg-slate-200 active:translate-y-0.5 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Tüm Sorulara Dön
              </button>
            ) : (
              mistakeIds.length > 0 && (
                <button
                  type="button"
                  onClick={() => handleStartMistakeReview()}
                  className="inline-flex items-center gap-1.5 rounded-xl border-b-2 border-rose-700 bg-rose-500 px-3.5 py-2 text-xs font-extrabold text-white shadow-sm transition hover:bg-rose-600 active:translate-y-0.5"
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                  Yanlışlarımı Tekrar Çöz ({mistakeIds.length})
                </button>
              )
            )}

            <button
              type="button"
              onClick={handleShuffle}
              disabled={activeQuestions.length <= 1}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 border-b-2 bg-slate-50 px-3.5 py-2 text-xs font-bold text-slate-700 transition hover:bg-indigo-50 hover:text-indigo-700 hover:border-indigo-300 active:translate-y-0.5 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-indigo-600 dark:hover:bg-indigo-950/50 dark:hover:text-indigo-300"
            >
              <Shuffle className="h-3.5 w-3.5" />
              Karıştır
            </button>
          </div>
        </div>

        {/* Topic Filter Pills */}
        <div className="mt-4">
          <div className="mb-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
            Konu Seçimi
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => handleTopicChange('all')}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold transition active:translate-y-0.5 ${
                !mistakeOnlyMode && selectedTopicId === 'all'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
              }`}
            >
              <span>📚 Tüm Konular</span>
              <span
                className={`rounded-full px-1.5 py-0.5 text-[10px] ${
                  !mistakeOnlyMode && selectedTopicId === 'all'
                    ? 'bg-white/20 text-white'
                    : 'bg-slate-200/80 text-slate-600 dark:bg-slate-700 dark:text-slate-300'
                }`}
              >
                {unlockedQuestions.length}
              </span>
            </button>

            {unlockedTopics.map((topic) => {
              const count = topicQuestionCounts[topic.id] ?? 0;
              const active = !mistakeOnlyMode && selectedTopicId === topic.id;
              return (
                <button
                  key={topic.id}
                  type="button"
                  onClick={() => handleTopicChange(topic.id)}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold transition active:translate-y-0.5 ${
                    active
                      ? 'bg-indigo-600 text-white shadow-sm'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                  }`}
                >
                  <span>
                    {topic.emoji} {topic.title}
                  </span>
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[10px] ${
                      active
                        ? 'bg-white/20 text-white'
                        : 'bg-slate-200/80 text-slate-600 dark:bg-slate-700 dark:text-slate-300'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Difficulty & Question Type Filter Row */}
        <div className="mt-4 grid grid-cols-1 gap-3 border-t border-slate-100 pt-3.5 dark:border-slate-800 md:grid-cols-2">
          <div>
            <div className="mb-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              Zorluk
            </div>
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  { id: 'all', label: 'Tümü' },
                  { id: 'kolay', label: 'Kolay' },
                  { id: 'orta', label: 'Orta' },
                  { id: 'zor', label: 'Zor' },
                ] as const
              ).map((item) => {
                const active = !mistakeOnlyMode && difficultyFilter === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleDifficultyChange(item.id)}
                    className={`rounded-lg px-2.5 py-1 text-xs font-bold transition ${
                      active
                        ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <div className="mb-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              Soru Tipi
            </div>
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  { id: 'all', label: 'Tümü' },
                  { id: 'mcq', label: 'Test' },
                  { id: 'true_false', label: 'Doğru/Yanlış' },
                  { id: 'fill_blank', label: 'Boşluk Doldurma' },
                  { id: 'matching', label: 'Eşleştirme' },
                ] as const
              ).map((item) => {
                const active = !mistakeOnlyMode && typeFilter === item.id;
                const count = typeCounts[item.id];
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleTypeChange(item.id)}
                    className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-bold transition ${
                      active
                        ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                    }`}
                  >
                    <span>{item.label}</span>
                    {!mistakeOnlyMode && (
                      <span className="opacity-70 text-[10px]">({count})</span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Gamified HUD Bar */}
      {activeQuestions.length > 0 && (
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-xl bg-slate-100 px-3 py-1.5 text-xs font-extrabold text-slate-800 dark:bg-slate-800 dark:text-slate-100">
                <Target className="h-3.5 w-3.5 text-indigo-500" />
                {isSessionFinished
                  ? `Tamamlandı (${activeQuestions.length}/${activeQuestions.length})`
                  : `Soru ${currentIndex + 1} / ${activeQuestions.length}`}
              </span>

              <span className="inline-flex items-center gap-1 rounded-xl bg-emerald-50 px-2.5 py-1.5 text-xs font-extrabold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                <Check className="h-3.5 w-3.5" /> {correctCount}
              </span>
              {answeredCount - correctCount > 0 && (
                <span className="inline-flex items-center gap-1 rounded-xl bg-rose-50 px-2.5 py-1.5 text-xs font-extrabold text-rose-700 dark:bg-rose-950/60 dark:text-rose-300">
                  <X className="h-3.5 w-3.5" /> {answeredCount - correctCount}
                </span>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {streak >= 2 && (
                <span
                  className={`inline-flex items-center gap-1 rounded-xl px-3 py-1.5 text-xs font-black shadow-sm ${
                    streak >= 5
                      ? 'bg-gradient-to-r from-fuchsia-500 to-rose-500 text-white'
                      : streak >= 3
                        ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white'
                        : 'bg-amber-100 text-amber-800 dark:bg-amber-950/70 dark:text-amber-300'
                  }`}
                >
                  <Flame className="h-3.5 w-3.5" />
                  {streak}x Seri!
                  {streak >= 3 && <span className="text-[10px] opacity-90">(Bonus XP)</span>}
                </span>
              )}

              <span className="inline-flex items-center gap-1.5 rounded-xl bg-amber-50 px-3 py-1.5 text-xs font-extrabold text-amber-700 ring-1 ring-amber-200 dark:bg-amber-950/50 dark:text-amber-300 dark:ring-amber-800">
                <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-500" />
                +{sessionXp} XP
              </span>
            </div>
          </div>

          <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
            <div
              className={`h-full rounded-full bg-gradient-to-r ${subject.gradient} transition-all duration-500`}
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      )}

      {/* Empty Filter State */}
      {activeQuestions.length === 0 ? (
        <div className="rounded-2xl border-2 border-dashed border-slate-200 bg-white p-10 text-center dark:border-slate-800 dark:bg-slate-900">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-400 dark:bg-slate-800">
            <BookOpen className="h-7 w-7" />
          </div>
          <h3 className="mt-4 text-lg font-extrabold text-slate-900 dark:text-white">
            Bu filtreye uyan soru bulunamadı
          </h3>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Farklı bir konu, zorluk seviyesi veya soru tipi seçerek hemen devam edebilirsin!
          </p>
          <button
            type="button"
            onClick={handleResetFilters}
            className="mt-5 inline-flex items-center gap-2 rounded-xl border-b-4 border-indigo-700 bg-indigo-600 px-5 py-2.5 text-sm font-extrabold text-white transition hover:bg-indigo-500 active:translate-y-0.5"
          >
            <RotateCcw className="h-4 w-4" />
            Filtreleri Sıfırla
          </button>
        </div>
      ) : isSessionFinished ? (
        /* End-of-Set Summary Screen */
        (() => {
          const feedback = getSummaryFeedback(accuracyPercent);
          return (
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-md dark:border-slate-800 dark:bg-slate-900">
              <div
                className={`bg-gradient-to-r ${feedback.gradient} px-6 py-8 text-center text-white`}
              >
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-white/20 backdrop-blur-sm">
                  <Trophy className="h-9 w-9 text-white" />
                </div>
                <h2 className="mt-4 text-2xl font-black tracking-tight sm:text-3xl">
                  {feedback.title}
                </h2>
                <p className="mt-1.5 text-sm font-medium text-white/90">{feedback.subtitle}</p>
              </div>

              <div className="p-6">
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-center dark:border-slate-800 dark:bg-slate-800/60">
                    <div className="text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                      Doğruluk
                    </div>
                    <div className="mt-1 text-2xl font-black text-emerald-600 dark:text-emerald-400">
                      %{accuracyPercent}
                    </div>
                  </div>
                  <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-center dark:border-slate-800 dark:bg-slate-800/60">
                    <div className="text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                      Doğru Sayısı
                    </div>
                    <div className="mt-1 text-2xl font-black text-slate-900 dark:text-white">
                      {correctCount} / {activeQuestions.length}
                    </div>
                  </div>
                  <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-center dark:border-slate-800 dark:bg-slate-800/60">
                    <div className="text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                      En Uzun Seri
                    </div>
                    <div className="mt-1 text-2xl font-black text-orange-500">
                      🔥 {maxStreak}x
                    </div>
                  </div>
                  <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-center dark:border-slate-800 dark:bg-slate-800/60">
                    <div className="text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                      Kazanılan XP
                    </div>
                    <div className="mt-1 text-2xl font-black text-amber-500">
                      +{sessionXp} XP
                    </div>
                  </div>
                </div>

                {sessionMissedIds.length > 0 && (
                  <div className="mt-5 rounded-2xl border border-rose-200 bg-rose-50/70 p-4 dark:border-rose-900/60 dark:bg-rose-950/30">
                    <div className="flex items-center gap-2 text-sm font-extrabold text-rose-700 dark:text-rose-300">
                      <Award className="h-4 w-4" />
                      Bu turda {sessionMissedIds.length} soruda takıldın — hemen tekrar edip
                      ustalaş!
                    </div>
                  </div>
                )}

                <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                  {sessionMissedIds.length > 0 && (
                    <button
                      type="button"
                      onClick={() => handleStartMistakeReview(sessionMissedIds)}
                      className="inline-flex items-center gap-2 rounded-xl border-b-4 border-rose-700 bg-rose-500 px-5 py-3 text-sm font-extrabold text-white shadow-sm transition hover:bg-rose-600 active:translate-y-0.5"
                    >
                      <RefreshCw className="h-4 w-4" />
                      Yanlışları Tekrar Çöz ({sessionMissedIds.length})
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={handleShuffle}
                    className="inline-flex items-center gap-2 rounded-xl border-b-4 border-indigo-700 bg-indigo-600 px-5 py-3 text-sm font-extrabold text-white shadow-sm transition hover:bg-indigo-500 active:translate-y-0.5"
                  >
                    <Shuffle className="h-4 w-4" />
                    Karıştır ve Tekrar Başla
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      if (mistakeOnlyMode) {
                        handleExitMistakeMode();
                      } else {
                        resetSessionProgress();
                      }
                    }}
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-300 border-b-4 bg-white px-5 py-3 text-sm font-extrabold text-slate-700 transition hover:bg-slate-50 active:translate-y-0.5 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                  >
                    <RotateCcw className="h-4 w-4" />
                    {mistakeOnlyMode ? 'Tüm Sorulara Dön' : 'Baştan Başla'}
                  </button>
                </div>
              </div>
            </div>
          );
        })()
      ) : currentQuestion ? (
        /* Active Question Card */
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-7">
          {/* Card Header Metadata */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              {topicMap.has(currentQuestion.topicId) && (
                <span className="inline-flex items-center gap-1 rounded-xl bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                  <span>{topicMap.get(currentQuestion.topicId)?.emoji}</span>
                  <span>{topicMap.get(currentQuestion.topicId)?.title}</span>
                </span>
              )}
              <span
                className={`inline-flex items-center rounded-xl border px-2.5 py-1 text-xs font-extrabold ${
                  DIFFICULTY_META[currentQuestion.difficulty].badgeClass
                }`}
              >
                {DIFFICULTY_META[currentQuestion.difficulty].label} (+
                {DIFFICULTY_META[currentQuestion.difficulty].xp} XP)
              </span>
              <span className="inline-flex items-center rounded-xl bg-indigo-50 px-2.5 py-1 text-xs font-bold text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300">
                {TYPE_LABELS[currentQuestion.type]}
              </span>
            </div>

            {currentQuestion.hint && !isAnswered && (
              <button
                type="button"
                onClick={() => setShowHint((prev) => !prev)}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-extrabold transition active:translate-y-0.5 ${
                  showHint
                    ? 'bg-amber-500 text-white'
                    : 'bg-amber-100 text-amber-800 hover:bg-amber-200 dark:bg-amber-950/70 dark:text-amber-300 dark:hover:bg-amber-900/60'
                }`}
              >
                <Lightbulb className="h-3.5 w-3.5" />
                {showHint ? 'İpucunu Gizle' : 'İpucu Al 💡'}
              </button>
            )}
          </div>

          {/* Hint Callout */}
          {showHint && currentQuestion.hint && (
            <div className="mt-4 flex items-start gap-2.5 rounded-2xl border border-amber-200 bg-amber-50 p-3.5 text-sm text-amber-900 dark:border-amber-800/70 dark:bg-amber-950/40 dark:text-amber-200">
              <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
              <div>
                <span className="font-extrabold">İpucu: </span>
                <span className="whitespace-pre-line">{currentQuestion.hint}</span>
              </div>
            </div>
          )}

          {/* Question Prompt */}
          <div className="mt-5 text-lg font-extrabold leading-relaxed text-slate-900 whitespace-pre-line dark:text-white sm:text-xl">
            {currentQuestion.prompt}
          </div>

          {/* Interactive Area per Type */}
          <div className="mt-6">
            {/* 1. MCQ */}
            {currentQuestion.type === 'mcq' && (
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {(currentQuestion.options ?? []).map((opt, idx) => {
                  const letter = String.fromCharCode(65 + idx);
                  const isCorrectOption = idx === currentQuestion.correctIndex;
                  const isSelected = idx === selectedOptionIndex;

                  let cardClasses =
                    'border-slate-200 border-b-4 bg-white hover:border-indigo-400 hover:bg-indigo-50/50 dark:border-slate-700 dark:bg-slate-800/80 dark:hover:border-indigo-500 dark:hover:bg-indigo-950/30';
                  let letterClasses =
                    'bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-200';

                  if (isAnswered) {
                    if (isCorrectOption) {
                      cardClasses =
                        'border-emerald-500 border-b-4 bg-emerald-50 dark:border-emerald-500 dark:bg-emerald-950/40';
                      letterClasses = 'bg-emerald-500 text-white';
                    } else if (isSelected && !isCorrectOption) {
                      cardClasses =
                        'border-rose-500 border-b-4 bg-rose-50 dark:border-rose-500 dark:bg-rose-950/40';
                      letterClasses = 'bg-rose-500 text-white';
                    } else {
                      cardClasses =
                        'border-slate-200 bg-slate-50/70 opacity-60 dark:border-slate-800 dark:bg-slate-900/60';
                    }
                  }

                  return (
                    <button
                      key={`${currentQuestion.id}-opt-${idx}`}
                      type="button"
                      disabled={isAnswered}
                      onClick={() => handleSelectMcq(idx)}
                      className={`group flex w-full items-center gap-3.5 rounded-2xl border-2 p-4 text-left transition-all active:translate-y-0.5 disabled:cursor-default disabled:active:translate-y-0 ${cardClasses}`}
                    >
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-sm font-black transition ${letterClasses}`}
                      >
                        {letter}
                      </span>
                      <span className="flex-1 text-sm font-bold text-slate-800 dark:text-slate-100 sm:text-base">
                        {opt}
                      </span>
                      {isAnswered && isCorrectOption && (
                        <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-500" />
                      )}
                      {isAnswered && isSelected && !isCorrectOption && (
                        <XCircle className="h-5 w-5 shrink-0 text-rose-500" />
                      )}
                    </button>
                  );
                })}
              </div>
            )}

            {/* 2. TRUE / FALSE */}
            {currentQuestion.type === 'true_false' && (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {(
                  [
                    {
                      value: true,
                      label: 'DOĞRU',
                      keyHint: 'D',
                      idle: 'border-emerald-200 border-b-4 bg-emerald-50/60 text-emerald-800 hover:border-emerald-400 hover:bg-emerald-100/80 dark:border-emerald-900 dark:bg-emerald-950/30 dark:text-emerald-200 dark:hover:border-emerald-600',
                    },
                    {
                      value: false,
                      label: 'YANLIŞ',
                      keyHint: 'Y',
                      idle: 'border-rose-200 border-b-4 bg-rose-50/60 text-rose-800 hover:border-rose-400 hover:bg-rose-100/80 dark:border-rose-900 dark:bg-rose-950/30 dark:text-rose-200 dark:hover:border-rose-600',
                    },
                  ] as const
                ).map((btn) => {
                  const isRightChoice = currentQuestion.correctBool === btn.value;
                  const isPicked = selectedBool === btn.value;

                  let style: string = btn.idle;
                  if (isAnswered) {
                    if (isRightChoice) {
                      style =
                        'border-emerald-500 border-b-4 bg-emerald-500 text-white shadow-md';
                    } else if (isPicked) {
                      style = 'border-rose-500 border-b-4 bg-rose-500 text-white shadow-md';
                    } else {
                      style =
                        'border-slate-200 bg-slate-100 text-slate-400 opacity-55 dark:border-slate-800 dark:bg-slate-800/50 dark:text-slate-500';
                    }
                  }

                  return (
                    <button
                      key={btn.label}
                      type="button"
                      disabled={isAnswered}
                      onClick={() => handleSelectTrueFalse(btn.value)}
                      className={`flex items-center justify-center gap-3 rounded-2xl border-2 px-6 py-6 text-lg font-black transition-all active:translate-y-0.5 disabled:cursor-default disabled:active:translate-y-0 ${style}`}
                    >
                      {btn.value ? (
                        <CheckCircle2 className="h-6 w-6" />
                      ) : (
                        <XCircle className="h-6 w-6" />
                      )}
                      <span>{btn.label}</span>
                      {!isAnswered && (
                        <span className="ml-1 rounded-md bg-black/10 px-1.5 py-0.5 text-[11px] font-bold dark:bg-white/10">
                          {btn.keyHint}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            )}

            {/* 3. FILL IN THE BLANK */}
            {currentQuestion.type === 'fill_blank' && (
              <form onSubmit={handleSubmitBlank} className="space-y-3">
                <div className="flex flex-col gap-3 sm:flex-row">
                  <input
                    ref={blankInputRef}
                    type="text"
                    value={blankInput}
                    disabled={isAnswered || isCheckingAI}
                    onChange={(e) => setBlankInput(e.target.value)}
                    placeholder={
                      currentQuestion.blankPlaceholder || 'Cevabını buraya yaz...'
                    }
                    className={`flex-1 rounded-2xl border-2 px-4 py-3.5 text-base font-bold outline-none transition ${
                      isAnswered
                        ? isCurrentCorrect
                          ? 'border-emerald-500 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200'
                          : 'border-rose-500 bg-rose-50 text-rose-900 dark:bg-rose-950/40 dark:text-rose-200'
                        : 'border-slate-300 bg-slate-50 text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-indigo-400 dark:focus:bg-slate-900'
                    }`}
                  />
                  {!isAnswered && (
                    <button
                      type="submit"
                      disabled={!blankInput.trim() || isCheckingAI}
                      className="inline-flex items-center justify-center gap-2 rounded-2xl border-b-4 border-indigo-700 bg-indigo-600 px-6 py-3.5 text-sm font-extrabold text-white shadow-sm transition hover:bg-indigo-500 active:translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      {isCheckingAI ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          İnceleniyor...
                        </>
                      ) : (
                        <>
                          <Check className="h-4 w-4" />
                          Kontrol Et
                        </>
                      )}
                    </button>
                  )}
                </div>

                {isCheckingAI && (
                  <div className="inline-flex items-center gap-2 rounded-xl border border-indigo-200 bg-indigo-50 px-3.5 py-2 text-xs font-extrabold text-indigo-700 dark:border-indigo-800 dark:bg-indigo-950/40 dark:text-indigo-300">
                    <Bot className="h-4 w-4 animate-bounce" />
                    <span>AI Hoca cevabını inceliyor...</span>
                  </div>
                )}

                {isAnswered && !isCurrentCorrect && (currentQuestion.acceptedAnswers ?? []).length > 0 && (
                  <div className="inline-flex flex-wrap items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2 text-sm font-bold text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300">
                    <span>Doğru Cevap:</span>
                    <span className="rounded-lg bg-emerald-600 px-2.5 py-0.5 font-extrabold text-white">
                      {currentQuestion.acceptedAnswers?.[0]}
                    </span>
                  </div>
                )}
              </form>
            )}

            {/* 4. MATCHING */}
            {currentQuestion.type === 'matching' && (() => {
              const pairs = currentQuestion.pairs ?? [];
              const matchedCount = Object.keys(matchedPairs).length;
              const allMatched = pairs.length > 0 && matchedCount === pairs.length;

              return (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-slate-50 px-3.5 py-2.5 text-xs font-bold text-slate-600 dark:bg-slate-800/70 dark:text-slate-300">
                    <span className="inline-flex items-center gap-1.5">
                      <Link2 className="h-4 w-4 text-indigo-500" />
                      Önce soldan bir kutuya, sonra sağdaki eşine tıkla! ({matchedCount}/
                      {pairs.length} eşleştirildi)
                    </span>
                    {!isAnswered && matchedCount > 0 && (
                      <button
                        type="button"
                        onClick={() => {
                          setMatchedPairs({});
                          setSelectedLeftIdx(null);
                          setSelectedRightOrigIdx(null);
                        }}
                        className="text-rose-600 hover:underline dark:text-rose-400"
                      >
                        Eşleştirmeleri Temizle
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    {/* Left Column */}
                    <div className="space-y-2.5">
                      <div className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
                        Sol Sütun
                      </div>
                      {pairs.map((pair, leftIdx) => {
                        const isSelected = selectedLeftIdx === leftIdx;
                        const assignedRight = matchedPairs[leftIdx];
                        const isPaired = typeof assignedRight === 'number';
                        const palette = MATCH_PALETTE[leftIdx % MATCH_PALETTE.length];

                        const isPairRight =
                          isAnswered &&
                          isPaired &&
                          (assignedRight === leftIdx ||
                            pairs[assignedRight]?.right === pair.right);

                        let styleClass =
                          'border-slate-200 bg-white hover:border-indigo-400 dark:border-slate-700 dark:bg-slate-800/80 dark:hover:border-indigo-500';
                        if (isAnswered) {
                          styleClass = isPairRight
                            ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40'
                            : 'border-rose-500 bg-rose-50 dark:bg-rose-950/40';
                        } else if (isSelected) {
                          styleClass =
                            'border-indigo-600 bg-indigo-50 ring-2 ring-indigo-400/50 dark:border-indigo-400 dark:bg-indigo-950/60';
                        } else if (isPaired) {
                          styleClass = palette.card;
                        }

                        return (
                          <div
                            key={`${currentQuestion.id}-left-${leftIdx}`}
                            className={`flex w-full items-center justify-between gap-2 rounded-2xl border-2 p-1.5 transition ${styleClass}`}
                          >
                            <button
                              type="button"
                              disabled={isAnswered}
                              onClick={() => handleLeftClick(leftIdx)}
                              className="flex flex-1 items-center gap-2.5 rounded-xl p-2 text-left active:translate-y-0.5 disabled:cursor-default"
                            >
                              <span
                                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-black ${
                                  isPaired || isSelected
                                    ? palette.badge
                                    : 'bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-200'
                                }`}
                              >
                                {leftIdx + 1}
                              </span>
                              <span className="text-sm font-bold text-slate-800 dark:text-slate-100">
                                {pair.left}
                              </span>
                            </button>

                            {isAnswered ? (
                              <div className="pr-2">
                                {isPairRight ? (
                                  <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-500" />
                                ) : (
                                  <XCircle className="h-5 w-5 shrink-0 text-rose-500" />
                                )}
                              </div>
                            ) : (
                              isPaired && (
                                <button
                                  type="button"
                                  onClick={(e) => handleUnpairLeft(leftIdx, e)}
                                  title="Eşleştirmeyi kaldır"
                                  aria-label="Eşleştirmeyi kaldır"
                                  className="mr-1.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-black/10 text-slate-700 transition hover:bg-black/20 dark:bg-white/10 dark:text-slate-200"
                                >
                                  <X className="h-3.5 w-3.5" />
                                </button>
                              )
                            )}
                          </div>
                        );
                      })}
                    </div>

                    {/* Right Column (Shuffled) */}
                    <div className="space-y-2.5">
                      <div className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
                        Sağ Sütun
                      </div>
                      {rightColumnIndices.map((origIdx) => {
                        const pair = pairs[origIdx];
                        if (!pair) return null;
                        const pairedLeft = getPairedLeftForRight(origIdx);
                        const isSelected = selectedRightOrigIdx === origIdx;
                        const palette =
                          pairedLeft !== null
                            ? MATCH_PALETTE[pairedLeft % MATCH_PALETTE.length]
                            : null;

                        const isRightItemCorrect =
                          isAnswered &&
                          pairedLeft !== null &&
                          (pairedLeft === origIdx ||
                            pairs[pairedLeft]?.right === pair.right);

                        let styleClass =
                          'border-slate-200 bg-white hover:border-indigo-400 dark:border-slate-700 dark:bg-slate-800/80 dark:hover:border-indigo-500';
                        if (isAnswered) {
                          styleClass = isRightItemCorrect
                            ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40'
                            : 'border-rose-500 bg-rose-50 dark:bg-rose-950/40';
                        } else if (isSelected) {
                          styleClass =
                            'border-indigo-600 bg-indigo-50 ring-2 ring-indigo-400/50 dark:border-indigo-400 dark:bg-indigo-950/60';
                        } else if (palette) {
                          styleClass = palette.card;
                        }

                        return (
                          <button
                            key={`${currentQuestion.id}-right-${origIdx}`}
                            type="button"
                            disabled={isAnswered}
                            onClick={() => handleRightClick(origIdx)}
                            className={`flex w-full items-center justify-between gap-3 rounded-2xl border-2 p-3.5 text-left transition active:translate-y-0.5 disabled:cursor-default ${styleClass}`}
                          >
                            <span className="text-sm font-bold text-slate-800 dark:text-slate-100">
                              {pair.right}
                            </span>

                            {pairedLeft !== null && palette ? (
                              <span
                                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-black ${palette.badge}`}
                              >
                                {pairedLeft + 1}
                              </span>
                            ) : (
                              <span className="h-7 w-7 shrink-0 rounded-lg border-2 border-dashed border-slate-300 dark:border-slate-600" />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {!isAnswered && (
                    <div className="flex justify-end pt-1">
                      <button
                        type="button"
                        disabled={!allMatched}
                        onClick={handleCheckMatching}
                        className="inline-flex items-center gap-2 rounded-2xl border-b-4 border-indigo-700 bg-indigo-600 px-6 py-3 text-sm font-extrabold text-white shadow-sm transition hover:bg-indigo-500 active:translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-45"
                      >
                        <Check className="h-4 w-4" />
                        Eşleştirmeleri Kontrol Et
                      </button>
                    </div>
                  )}

                  {isAnswered && !isCurrentCorrect && (
                    <div className="rounded-2xl border border-emerald-200 bg-emerald-50/80 p-4 dark:border-emerald-800 dark:bg-emerald-950/30">
                      <div className="mb-2 text-xs font-extrabold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                        Doğru Eşleştirmeler
                      </div>
                      <div className="space-y-1.5 text-sm font-semibold text-emerald-900 dark:text-emerald-100">
                        {pairs.map((p, idx) => (
                          <div key={`correct-pair-${idx}`} className="flex flex-wrap items-center gap-2">
                            <span className="rounded-md bg-emerald-600 px-1.5 py-0.5 text-xs font-black text-white">
                              {idx + 1}
                            </span>
                            <span>{p.left}</span>
                            <ArrowRight className="h-3.5 w-3.5 text-emerald-500" />
                            <span className="font-extrabold">{p.right}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })()}
          </div>

          {/* Feedback & Explanation Card */}
          {isAnswered && (
            <div
              className={`mt-6 rounded-2xl border-2 p-4 sm:p-5 ${
                isCurrentCorrect
                  ? 'border-emerald-300 bg-emerald-50/90 dark:border-emerald-800 dark:bg-emerald-950/40'
                  : 'border-rose-300 bg-rose-50/90 dark:border-rose-800 dark:bg-rose-950/40'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  {isCurrentCorrect ? (
                    <CheckCircle2 className="h-6 w-6 text-emerald-600 dark:text-emerald-400" />
                  ) : (
                    <XCircle className="h-6 w-6 text-rose-600 dark:text-rose-400" />
                  )}
                  <span
                    className={`text-base font-black ${
                      isCurrentCorrect
                        ? 'text-emerald-800 dark:text-emerald-200'
                        : 'text-rose-800 dark:text-rose-200'
                    }`}
                  >
                    {isCurrentCorrect
                      ? 'Harika! Doğru Cevap 🎉'
                      : 'Neredeyse! Açıklamayı İnceleyelim 💡'}
                  </span>
                </div>

                {lastEarnedXp > 0 && (
                  <span className="inline-flex items-center gap-1 rounded-xl bg-amber-400/20 px-3 py-1 text-xs font-black text-amber-800 dark:bg-amber-500/20 dark:text-amber-300">
                    <Sparkles className="h-3.5 w-3.5" />+{lastEarnedXp} XP
                  </span>
                )}
              </div>

              {/* Smart / AI Hoca feedback notes for fill_blank */}
              {currentQuestion.type === 'fill_blank' && aiSource === 'local-flexible' && isCurrentCorrect && (
                <div className="mt-2.5 inline-flex items-center gap-1.5 rounded-xl bg-emerald-100/90 px-3 py-1.5 text-xs font-extrabold text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-200">
                  <span>✨ Süper! Cevabın anlamca doğru kabul edildi.</span>
                </div>
              )}

              {currentQuestion.type === 'fill_blank' && aiSource === 'gemini' && aiFeedback && (
                <div className="mt-3 rounded-xl border border-indigo-200 bg-white/85 p-3 text-xs dark:border-indigo-800/70 dark:bg-slate-900/70">
                  <div className="mb-1 flex items-center gap-1.5 font-black text-indigo-700 dark:text-indigo-300">
                    <Bot className="h-4 w-4" />
                    <span>AI Hoca Yorumu</span>
                  </div>
                  <p className="font-semibold leading-relaxed text-slate-700 dark:text-slate-200">
                    {aiFeedback}
                  </p>
                </div>
              )}

              {currentQuestion.type === 'fill_blank' && manualAccepted && (
                <div className="mt-2.5 inline-flex items-center gap-1.5 rounded-xl bg-emerald-100/90 px-3 py-1.5 text-xs font-extrabold text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-200">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  <span>Cevabın benzer doğru cevap olarak kabul edildi!</span>
                </div>
              )}

              {currentQuestion.type === 'fill_blank' &&
                aiSource === 'fallback' &&
                !isCurrentCorrect &&
                !manualAccepted && (
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-amber-200 bg-amber-50/90 px-3.5 py-2.5 dark:border-amber-800/70 dark:bg-amber-950/40">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-800 dark:text-amber-200">
                      ⚡ Hızlı yerel kontrol • Cevabın anlamca doğruysa kabul edebilirsin:
                    </span>
                    <button
                      type="button"
                      onClick={handleAcceptSimilarBlank}
                      className="inline-flex items-center gap-1.5 rounded-lg border-b-2 border-emerald-700 bg-emerald-600 px-3 py-1.5 text-xs font-black text-white shadow-sm transition hover:bg-emerald-500 active:translate-y-0.5"
                    >
                      <Check className="h-3.5 w-3.5" />
                      Benzer doğru cevap verdim — Doğru Say ✓
                    </button>
                  </div>
                )}

              <p className="mt-2.5 text-sm font-medium leading-relaxed text-slate-700 whitespace-pre-line dark:text-slate-200">
                {currentQuestion.explanation}
              </p>

              <div className="mt-4 flex justify-end">
                <button
                  type="button"
                  onClick={handleNextQuestion}
                  className="inline-flex items-center gap-2 rounded-xl border-b-4 border-slate-900 bg-slate-800 px-5 py-2.5 text-sm font-extrabold text-white transition hover:bg-slate-700 active:translate-y-0.5 dark:border-indigo-700 dark:bg-indigo-600 dark:hover:bg-indigo-500"
                >
                  {currentIndex + 1 >= activeQuestions.length ? (
                    <>
                      Sonuçları Gör
                      <Trophy className="h-4 w-4" />
                    </>
                  ) : (
                    <>
                      Sonraki Soru
                      <ArrowRight className="h-4 w-4" />
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </div>
      ) : null}
    </div>
  );
};
