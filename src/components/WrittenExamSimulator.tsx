import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Award,
  Bot,
  Check,
  CheckCircle2,
  CheckSquare,
  Clock,
  FileText,
  Lightbulb,
  Loader2,
  Pause,
  Play,
  Printer,
  RefreshCw,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Square,
  Trophy,
  XCircle,
  Zap,
} from 'lucide-react';
import type { ExamQuestion, ExamScenario, SubjectData } from '../types/curriculum';
import {
  evaluateShortAnswerSmart,
  preGradeOpenEndedLocal,
} from '../utils/smartGrader';
import {
  gradeExamBatchWithAI,
  type ExamBatchQuestionInput,
} from '../utils/gradeClient';

export interface WrittenExamSimulatorProps {
  subject: SubjectData;
  onExamCompleted: (scenarioId: string, score: number, xpEarned: number) => void;
  bestScores: Record<string, number>;
}

type ExamPhase = 'picker' | 'taking' | 'grading';
type ExamMode = 'real' | 'practice';

interface StudentAnswer {
  text: string;
  selectedOptionIndex: number | null;
  selectedBool: boolean | null;
}

const FORMAT_LABELS: Record<ExamQuestion['format'], string> = {
  open_ended: 'Açık Uçlu',
  short_answer: 'Kısa Cevap',
  fill_blank: 'Boşluk Doldurma',
  mcq: 'Çoktan Seçmeli',
  true_false: 'Doğru / Yanlış',
};

function isAutoGradableQuestion(q: ExamQuestion): boolean {
  if (q.format === 'mcq') return typeof q.correctIndex === 'number';
  if (q.format === 'true_false') return typeof q.correctBool === 'boolean';
  if (q.format === 'short_answer' || q.format === 'fill_blank') {
    return Array.isArray(q.acceptedAnswers) && q.acceptedAnswers.length > 0;
  }
  return false;
}

function evaluateAutoScore(
  q: ExamQuestion,
  ans: StudentAnswer | undefined,
  locale: 'tr-TR' | 'en-US'
): number {
  if (!ans) return 0;
  if (q.format === 'mcq') {
    return typeof q.correctIndex === 'number' && ans.selectedOptionIndex === q.correctIndex
      ? q.points
      : 0;
  }
  if (q.format === 'true_false') {
    return typeof q.correctBool === 'boolean' && ans.selectedBool === q.correctBool
      ? q.points
      : 0;
  }
  if (
    (q.format === 'short_answer' || q.format === 'fill_blank') &&
    Array.isArray(q.acceptedAnswers) &&
    q.acceptedAnswers.length > 0
  ) {
    return evaluateShortAnswerSmart(ans.text, q.acceptedAnswers, locale).isCorrect
      ? q.points
      : 0;
  }
  return 0;
}

function deriveRubricChecksFromScore(
  rubricItems: { label: string; points: number }[],
  targetScore: number
): boolean[] {
  const safeScore = Math.max(0, targetScore);
  const totalMax = rubricItems.reduce((sum, item) => sum + item.points, 0);
  if (safeScore <= 0) return rubricItems.map(() => false);
  if (safeScore >= totalMax) return rubricItems.map(() => true);

  let remaining = safeScore;
  return rubricItems.map((item) => {
    if (remaining >= item.points) {
      remaining -= item.points;
      return true;
    }
    return false;
  });
}

function hasStudentAnswered(q: ExamQuestion, ans: StudentAnswer | undefined): boolean {
  if (!ans) return false;
  if (q.format === 'mcq') return ans.selectedOptionIndex !== null;
  if (q.format === 'true_false') return ans.selectedBool !== null;
  return ans.text.trim().length > 0;
}

function formatSeconds(totalSeconds: number): string {
  const safe = Math.max(0, totalSeconds);
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function getTurkishGradeInfo(scoreOutOf100: number) {
  if (scoreOutOf100 >= 85) {
    return {
      grade: 'Pekiyi / 5',
      headline: '🏆 Pekiyi / 5 — Yazılıya Tamamen Hazırsın!',
      badgeClass:
        'bg-emerald-100 text-emerald-800 border-emerald-300 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800',
      gradient: 'from-emerald-500 to-teal-600',
    };
  }
  if (scoreOutOf100 >= 70) {
    return {
      grade: 'İyi / 4',
      headline: '🌟 İyi / 4 — Süper Gidiyorsun!',
      badgeClass:
        'bg-sky-100 text-sky-800 border-sky-300 dark:bg-sky-950/60 dark:text-sky-300 dark:border-sky-800',
      gradient: 'from-sky-500 to-indigo-600',
    };
  }
  if (scoreOutOf100 >= 55) {
    return {
      grade: 'Orta / 3',
      headline: '💪 Orta / 3 — Biraz Tekrarla 90+ Gelir!',
      badgeClass:
        'bg-amber-100 text-amber-800 border-amber-300 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800',
      gradient: 'from-amber-500 to-orange-600',
    };
  }
  return {
    grade: 'Geliştirilmeli',
    headline: '📚 Gel Eksikleri Kapatalım!',
    badgeClass:
      'bg-rose-100 text-rose-800 border-rose-300 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-800',
    gradient: 'from-rose-500 to-pink-600',
  };
}

export const WrittenExamSimulator: React.FC<WrittenExamSimulatorProps> = ({
  subject,
  onExamCompleted,
  bestScores,
}) => {
  const [phase, setPhase] = useState<ExamPhase>('picker');
  const [examMode, setExamMode] = useState<ExamMode>('real');
  const [activeScenarioId, setActiveScenarioId] = useState<string | null>(null);

  // Taking phase state
  const [answers, setAnswers] = useState<Record<string, StudentAnswer>>({});
  const [revealedHints, setRevealedHints] = useState<Record<string, boolean>>({});
  const [secondsLeft, setSecondsLeft] = useState<number>(2400);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [confirmExit, setConfirmExit] = useState<boolean>(false);

  // Grading phase state
  const [rubricChecks, setRubricChecks] = useState<Record<string, boolean[]>>({});
  const [manualScores, setManualScores] = useState<Record<string, number>>({});
  const [autoOverrides, setAutoOverrides] = useState<Record<string, boolean>>({});
  const [reviewedOpenIds, setReviewedOpenIds] = useState<Record<string, boolean>>({});
  const [aiGradingStatus, setAiGradingStatus] = useState<
    'idle' | 'loading' | 'gemini' | 'fallback'
  >('idle');
  const [aiFallbackReason, setAiFallbackReason] = useState<
    'no_key' | 'quota_exceeded' | 'error' | 'timeout' | null
  >(null);
  const [aiFeedbackById, setAiFeedbackById] = useState<Record<string, string>>({});
  const [aiGradedIds, setAiGradedIds] = useState<Record<string, boolean>>({});
  const [savedSummary, setSavedSummary] = useState<{
    score: number;
    xpEarned: number;
    isNewRecord: boolean;
  } | null>(null);

  const aiRequestIdRef = useRef<number>(0);
  const savedSummaryRef = useRef<boolean>(false);
  const userEditedIdsRef = useRef<Set<string>>(new Set());

  const answerLocale: 'tr-TR' | 'en-US' = subject.id === 'ingilizce' ? 'en-US' : 'tr-TR';

  // Reset when subject changes
  useEffect(() => {
    aiRequestIdRef.current += 1;
    savedSummaryRef.current = false;
    userEditedIdsRef.current = new Set();
    setPhase('picker');
    setActiveScenarioId(null);
    setAnswers({});
    setRevealedHints({});
    setIsPaused(false);
    setConfirmExit(false);
    setRubricChecks({});
    setManualScores({});
    setAutoOverrides({});
    setReviewedOpenIds({});
    setAiGradingStatus('idle');
    setAiFallbackReason(null);
    setAiFeedbackById({});
    setAiGradedIds({});
    setSavedSummary(null);
  }, [subject.id]);

  const activeScenario: ExamScenario | undefined = useMemo(
    () => (subject.examScenarios ?? []).find((s) => s.id === activeScenarioId),
    [subject.examScenarios, activeScenarioId]
  );

  // Countdown timer in Real Exam Mode
  useEffect(() => {
    if (phase !== 'taking' || examMode !== 'real' || isPaused || secondsLeft <= 0) {
      return undefined;
    }
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [phase, examMode, isPaused, secondsLeft]);

  const startScenario = useCallback(
    (scenario: ExamScenario, modeOverride?: ExamMode) => {
      const targetMode = modeOverride ?? examMode;
      aiRequestIdRef.current += 1;
      savedSummaryRef.current = false;
      userEditedIdsRef.current = new Set();
      setExamMode(targetMode);
      setActiveScenarioId(scenario.id);
      setAnswers({});
      setRevealedHints({});
      setSecondsLeft(Math.max(1, scenario.durationMinutes) * 60);
      setIsPaused(false);
      setConfirmExit(false);
      setRubricChecks({});
      setManualScores({});
      setAutoOverrides({});
      setReviewedOpenIds({});
      setAiGradingStatus('idle');
      setAiFallbackReason(null);
      setAiFeedbackById({});
      setAiGradedIds({});
      setSavedSummary(null);
      setPhase('taking');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [examMode]
  );

  const updateAnswer = useCallback((questionId: string, patch: Partial<StudentAnswer>) => {
    setAnswers((prev) => {
      const current = prev[questionId] ?? {
        text: '',
        selectedOptionIndex: null,
        selectedBool: null,
      };
      return {
        ...prev,
        [questionId]: { ...current, ...patch },
      };
    });
  }, []);

  const runAIBatchGrading = useCallback(
    async (
      scenario: ExamScenario,
      currentAnswers: Record<string, StudentAnswer>,
      forceOverwriteEdited: boolean
    ) => {
      const batch: ExamBatchQuestionInput[] = [];
      const questionById = new Map<string, ExamQuestion>();

      for (const q of scenario.questions) {
        questionById.set(q.id, q);
        const ans = currentAnswers[q.id];
        const studentText = ans?.text?.trim() ?? '';
        if (!studentText) continue;

        const autoGradable = isAutoGradableQuestion(q);
        if (!autoGradable) {
          batch.push({
            id: q.id,
            prompt: q.prompt,
            points: q.points,
            modelAnswer: q.modelAnswer,
            rubricItems: q.rubricItems,
            studentAnswer: studentText,
          });
        } else if (
          (q.format === 'short_answer' || q.format === 'fill_blank') &&
          evaluateAutoScore(q, ans, answerLocale) === 0
        ) {
          batch.push({
            id: q.id,
            prompt: q.prompt,
            points: q.points,
            modelAnswer: q.modelAnswer || (q.acceptedAnswers?.[0] ?? ''),
            rubricItems: q.rubricItems,
            studentAnswer: studentText,
          });
        }
      }

      if (batch.length === 0) {
        setAiGradingStatus('idle');
        setAiFallbackReason(null);
        return;
      }

      if (forceOverwriteEdited) {
        userEditedIdsRef.current = new Set();
      }

      aiRequestIdRef.current += 1;
      const reqId = aiRequestIdRef.current;
      setAiGradingStatus('loading');
      setAiFallbackReason(null);

      const res = await gradeExamBatchWithAI(subject.name, batch);
      if (reqId !== aiRequestIdRef.current || savedSummaryRef.current) return;

      if (res.source === 'gemini' && Array.isArray(res.results) && res.results.length > 0) {
        const nextRubrics: Record<string, boolean[]> = {};
        const nextManual: Record<string, number> = {};
        const nextOverrides: Record<string, boolean> = {};
        const nextFeedback: Record<string, string> = {};
        const nextGradedIds: Record<string, boolean> = {};
        const nextReviewed: Record<string, boolean> = {};

        for (const item of res.results) {
          const q = questionById.get(item.id);
          if (!q) continue;

          if (item.feedback) {
            nextFeedback[q.id] = item.feedback;
          }
          nextGradedIds[q.id] = true;

          const wasHandEdited = !forceOverwriteEdited && userEditedIdsRef.current.has(q.id);
          if (wasHandEdited) continue;

          const clampedScore = Math.min(q.points, Math.max(0, Math.round(item.score)));

          if (isAutoGradableQuestion(q)) {
            if (clampedScore >= Math.ceil(q.points * 0.6)) {
              nextOverrides[q.id] = true;
            }
          } else {
            nextReviewed[q.id] = true;
            if (q.rubricItems && q.rubricItems.length > 0) {
              if (
                Array.isArray(item.rubricChecks) &&
                item.rubricChecks.length === q.rubricItems.length
              ) {
                nextRubrics[q.id] = item.rubricChecks.map(Boolean);
              } else {
                nextRubrics[q.id] = deriveRubricChecksFromScore(q.rubricItems, clampedScore);
              }
            } else {
              nextManual[q.id] = clampedScore;
            }
          }
        }

        if (Object.keys(nextRubrics).length > 0) {
          setRubricChecks((prev) => ({ ...prev, ...nextRubrics }));
        }
        if (Object.keys(nextManual).length > 0) {
          setManualScores((prev) => ({ ...prev, ...nextManual }));
        }
        if (Object.keys(nextOverrides).length > 0) {
          setAutoOverrides((prev) => ({ ...prev, ...nextOverrides }));
        }
        if (Object.keys(nextFeedback).length > 0) {
          setAiFeedbackById((prev) => ({ ...prev, ...nextFeedback }));
        }
        if (Object.keys(nextGradedIds).length > 0) {
          setAiGradedIds((prev) => ({ ...prev, ...nextGradedIds }));
        }
        if (Object.keys(nextReviewed).length > 0) {
          setReviewedOpenIds((prev) => ({ ...prev, ...nextReviewed }));
        }
        setAiGradingStatus('gemini');
        setAiFallbackReason(null);
      } else {
        setAiGradingStatus('fallback');
        setAiFallbackReason(res.reason ?? 'error');
      }
    },
    [subject.name, answerLocale]
  );

  const enterGradingPhase = useCallback(() => {
    if (!activeScenario) return;
    aiRequestIdRef.current += 1;
    savedSummaryRef.current = false;
    userEditedIdsRef.current = new Set();

    const initialRubrics: Record<string, boolean[]> = {};
    const initialManual: Record<string, number> = {};
    const initialFeedback: Record<string, string> = {};
    const initialReviewed: Record<string, boolean> = {};

    for (const q of activeScenario.questions) {
      if (!isAutoGradableQuestion(q)) {
        const studentText = answers[q.id]?.text ?? '';
        const localEval = preGradeOpenEndedLocal(
          studentText,
          q.modelAnswer,
          q.rubricItems,
          q.points,
          answerLocale
        );

        if (q.rubricItems && q.rubricItems.length > 0) {
          initialRubrics[q.id] =
            localEval.rubricChecks.length === q.rubricItems.length
              ? localEval.rubricChecks
              : deriveRubricChecksFromScore(q.rubricItems, localEval.suggestedScore);
        } else {
          initialManual[q.id] = Math.min(q.points, Math.max(0, localEval.suggestedScore));
        }

        if (localEval.feedback) {
          initialFeedback[q.id] = localEval.feedback;
        }
        if (studentText.trim().length > 0) {
          initialReviewed[q.id] = true;
        }
      }
    }

    setRubricChecks(initialRubrics);
    setManualScores(initialManual);
    setAutoOverrides({});
    setReviewedOpenIds(initialReviewed);
    setAiFeedbackById(initialFeedback);
    setAiGradedIds({});
    setAiGradingStatus('idle');
    setAiFallbackReason(null);
    setSavedSummary(null);
    setIsPaused(true);
    setPhase('grading');
    window.scrollTo({ top: 0, behavior: 'smooth' });

    void runAIBatchGrading(activeScenario, answers, false);
  }, [activeScenario, answers, answerLocale, runAIBatchGrading]);

  const getQuestionEarnedPoints = useCallback(
    (q: ExamQuestion): number => {
      if (isAutoGradableQuestion(q)) {
        if (autoOverrides[q.id]) {
          return q.points;
        }
        return evaluateAutoScore(q, answers[q.id], answerLocale);
      }

      if (q.rubricItems && q.rubricItems.length > 0) {
        const checks = rubricChecks[q.id] ?? [];
        const sum = q.rubricItems.reduce(
          (acc, item, idx) => acc + (checks[idx] ? item.points : 0),
          0
        );
        return Math.min(q.points, sum);
      }

      return Math.min(q.points, Math.max(0, manualScores[q.id] ?? 0));
    },
    [answers, answerLocale, autoOverrides, rubricChecks, manualScores]
  );

  const gradingTotals = useMemo(() => {
    if (!activeScenario) {
      return { earned: 0, maxPoints: 100, normalizedScore: 0, openCount: 0, reviewedOpenCount: 0 };
    }
    let earned = 0;
    let maxPoints = 0;
    let openCount = 0;
    let reviewedOpenCount = 0;

    for (const q of activeScenario.questions) {
      maxPoints += q.points;
      earned += getQuestionEarnedPoints(q);
      if (!isAutoGradableQuestion(q)) {
        openCount += 1;
        if (reviewedOpenIds[q.id]) {
          reviewedOpenCount += 1;
        }
      }
    }

    const normalizedScore =
      maxPoints > 0 ? Math.min(100, Math.round((earned / maxPoints) * 100)) : 0;

    return { earned, maxPoints, normalizedScore, openCount, reviewedOpenCount };
  }, [activeScenario, getQuestionEarnedPoints, reviewedOpenIds]);

  const answeredCount = useMemo(() => {
    if (!activeScenario) return 0;
    return activeScenario.questions.filter((q) => hasStudentAnswered(q, answers[q.id])).length;
  }, [activeScenario, answers]);

  const handleToggleRubricItem = (questionId: string, itemIdx: number) => {
    if (savedSummary) return;
    userEditedIdsRef.current.add(questionId);
    setRubricChecks((prev) => {
      const current = [...(prev[questionId] ?? [])];
      current[itemIdx] = !current[itemIdx];
      return { ...prev, [questionId]: current };
    });
    setReviewedOpenIds((prev) => ({ ...prev, [questionId]: true }));
  };

  const handleSetAllRubric = (question: ExamQuestion, checked: boolean) => {
    if (savedSummary) return;
    userEditedIdsRef.current.add(question.id);
    const len = (question.rubricItems ?? []).length;
    setRubricChecks((prev) => ({
      ...prev,
      [question.id]: Array.from({ length: len }, () => checked),
    }));
    setReviewedOpenIds((prev) => ({ ...prev, [question.id]: true }));
  };

  const handleSetManualScore = (questionId: string, score: number) => {
    if (savedSummary) return;
    userEditedIdsRef.current.add(questionId);
    setManualScores((prev) => ({ ...prev, [questionId]: score }));
    setReviewedOpenIds((prev) => ({ ...prev, [questionId]: true }));
  };

  const handleSaveExamResult = () => {
    if (!activeScenario || savedSummary) return;
    savedSummaryRef.current = true;
    const finalScore = gradingTotals.normalizedScore;
    const bonusXp = finalScore >= 85 ? 30 : finalScore >= 70 ? 15 : 0;
    const xpEarned = Math.max(25, Math.round(finalScore * 1.2) + bonusXp);
    const prevBest = bestScores[activeScenario.id];
    const isNewRecord = typeof prevBest !== 'number' || finalScore > prevBest;

    setSavedSummary({ score: finalScore, xpEarned, isNewRecord });
    onExamCompleted(activeScenario.id, finalScore, xpEarned);
  };

  const otherScenario = useMemo(() => {
    const scenarios = subject.examScenarios ?? [];
    if (!activeScenario || scenarios.length <= 1) return undefined;
    return scenarios.find((s) => s.id !== activeScenario.id);
  }, [subject.examScenarios, activeScenario]);

  const scrollToQuestion = (questionId: string) => {
    const el = document.getElementById(`exam-q-${questionId}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  // ============================================================================
  // PHASE 1: SCENARIO PICKER
  // ============================================================================
  if (phase === 'picker') {
    const scenarios = subject.examScenarios ?? [];

    return (
      <div className="space-y-6">
        {/* Mode Selector Header */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <div className="inline-flex items-center gap-1.5 rounded-full bg-indigo-100 px-3 py-1 text-xs font-extrabold text-indigo-700 dark:bg-indigo-950/70 dark:text-indigo-300">
                <ShieldCheck className="h-3.5 w-3.5" />
                MEB 1. Dönem 2. Ortak Yazılı Simülatörü
              </div>
              <h2 className="mt-2 text-xl font-black text-slate-900 dark:text-white sm:text-2xl">
                {subject.emoji} {subject.name} Yazılı Provası Seç
              </h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                Gerçek MEB açık uçlu ve karma senaryolarla kendini dene, rubrik cevap anahtarıyla
                puanını 100 üzerinden hesapla!
              </p>
            </div>

            {/* Real Exam vs Practice Mode Toggle */}
            <div className="grid grid-cols-1 gap-2 rounded-2xl bg-slate-100 p-1.5 dark:bg-slate-800 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => setExamMode('real')}
                className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-left transition ${
                  examMode === 'real'
                    ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-900 dark:text-white'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                <Clock className="h-4 w-4 shrink-0 text-rose-500" />
                <div>
                  <div className="text-xs font-black">⏱️ Gerçek Sınav Modu</div>
                  <div className="text-[11px] opacity-75">
                    {scenarios[0]?.durationMinutes ?? 40} dk sayaç • İpucu kapalı
                  </div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setExamMode('practice')}
                className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-left transition ${
                  examMode === 'practice'
                    ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-900 dark:text-white'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                <Lightbulb className="h-4 w-4 shrink-0 text-amber-500" />
                <div>
                  <div className="text-xs font-black">📝 Alıştırma Modu</div>
                  <div className="text-[11px] opacity-75">Süresiz & ipuçlu çalışma</div>
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* Scenario Cards */}
        {scenarios.length === 0 ? (
          <div className="rounded-2xl border-2 border-dashed border-slate-200 bg-white p-10 text-center dark:border-slate-800 dark:bg-slate-900">
            <FileText className="mx-auto h-10 w-10 text-slate-400" />
            <p className="mt-3 text-sm font-bold text-slate-600 dark:text-slate-400">
              Bu ders için henüz yazılı senaryosu eklenmemiş.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            {scenarios.map((scenario, idx) => {
              const best = bestScores[scenario.id];
              const hasBest = typeof best === 'number';
              const bestInfo = hasBest ? getTurkishGradeInfo(best) : null;
              const totalPoints = scenario.questions.reduce((s, q) => s + q.points, 0);
              const openEndedCount = scenario.questions.filter(
                (q) => q.format === 'open_ended'
              ).length;

              return (
                <div
                  key={scenario.id}
                  className="flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
                >
                  <div>
                    {/* Top Accent Strip */}
                    <div className={`h-2 w-full bg-gradient-to-r ${subject.gradient}`} />

                    <div className="p-5 sm:p-6">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1 rounded-lg bg-slate-900 px-2.5 py-1 text-[11px] font-black text-white dark:bg-slate-100 dark:text-slate-900">
                          MEB SENARYO {idx + 1}
                        </span>

                        <span
                          className={`inline-flex items-center rounded-lg border px-2.5 py-1 text-xs font-extrabold ${
                            scenario.difficulty === 'Standart MEB'
                              ? 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300'
                              : 'border-violet-200 bg-violet-50 text-violet-700 dark:border-violet-800 dark:bg-violet-950/50 dark:text-violet-300'
                          }`}
                        >
                          {scenario.difficulty}
                        </span>
                      </div>

                      <h3 className="mt-3 text-lg font-black text-slate-900 dark:text-white">
                        {scenario.title}
                      </h3>
                      <p className="mt-0.5 text-sm font-semibold text-slate-500 dark:text-slate-400">
                        {scenario.subtitle}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-xl bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                          <Clock className="h-3.5 w-3.5 text-indigo-500" />
                          {scenario.durationMinutes} Dakika
                        </span>
                        <span className="inline-flex items-center gap-1.5 rounded-xl bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                          <FileText className="h-3.5 w-3.5 text-emerald-500" />
                          {scenario.questions.length} Soru ({openEndedCount} Açık Uçlu)
                        </span>
                        <span className="inline-flex items-center gap-1.5 rounded-xl bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                          <Award className="h-3.5 w-3.5 text-amber-500" />
                          {totalPoints} Puan
                        </span>
                      </div>

                      <div className="mt-4 rounded-xl border border-slate-200/80 bg-slate-50 p-3 text-xs font-medium leading-relaxed text-slate-600 dark:border-slate-800 dark:bg-slate-800/60 dark:text-slate-300">
                        📌 {scenario.scenarioNote}
                      </div>

                      {/* Best Score Display */}
                      <div className="mt-4">
                        {hasBest && bestInfo ? (
                          <div className="rounded-xl border border-slate-200 bg-white p-3.5 dark:border-slate-700 dark:bg-slate-800/40">
                            <div className="flex items-center justify-between gap-2">
                              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-slate-700 dark:text-slate-200">
                                <Trophy className="h-4 w-4 text-amber-500" />
                                En İyi Notun
                              </span>
                              <span
                                className={`rounded-lg border px-2 py-0.5 text-xs font-black ${bestInfo.badgeClass}`}
                              >
                                {best} / 100 • {bestInfo.grade}
                              </span>
                            </div>
                            <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-700">
                              <div
                                className={`h-full rounded-full bg-gradient-to-r ${bestInfo.gradient}`}
                                style={{ width: `${Math.min(100, best)}%` }}
                              />
                            </div>
                          </div>
                        ) : (
                          <div className="rounded-xl border border-dashed border-slate-200 px-3.5 py-2.5 text-xs font-bold text-slate-500 dark:border-slate-700 dark:text-slate-400">
                            ✨ Henüz çözülmedi — ilk yazılı provanı hemen başlat!
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="border-t border-slate-100 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-900/60">
                    <button
                      type="button"
                      onClick={() => startScenario(scenario)}
                      className={`flex w-full items-center justify-center gap-2 rounded-xl border-b-4 border-black/20 bg-gradient-to-r ${subject.gradient} px-5 py-3 text-sm font-black text-white shadow-sm transition hover:brightness-105 active:translate-y-0.5`}
                    >
                      <span>
                        {hasBest
                          ? 'Tekrar Çöz ve Notunu Yükselt'
                          : examMode === 'real'
                            ? '⏱️ Gerçek Sınavı Başlat'
                            : '📝 Alıştırma Modunda Başlat'}
                      </span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    );
  }

  if (!activeScenario) return null;

  const totalScenarioPoints = activeScenario.questions.reduce((s, q) => s + q.points, 0);
  const unansweredCount = activeScenario.questions.length - answeredCount;
  const isTimeWarning = examMode === 'real' && secondsLeft > 0 && secondsLeft <= 300;
  const isTimeCritical = examMode === 'real' && secondsLeft > 0 && secondsLeft <= 60;
  const isTimeUp = examMode === 'real' && secondsLeft === 0;

  // ============================================================================
  // PHASE 2: TAKING THE WRITTEN EXAM (AUTHENTIC SCHOOL PAPER UI)
  // ============================================================================
  if (phase === 'taking') {
    return (
      <div className="space-y-5">
        {/* Sticky Control Toolbar (Hidden on Print) */}
        <div className="sticky top-[108px] z-20 rounded-2xl border border-slate-200 bg-white/95 p-3.5 shadow-md backdrop-blur dark:border-slate-700 dark:bg-slate-900/95 md:top-[68px] print:hidden">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              {confirmExit ? (
                <div className="flex items-center gap-1.5 rounded-xl bg-rose-50 px-2.5 py-1.5 text-xs font-bold text-rose-700 dark:bg-rose-950/60 dark:text-rose-300">
                  <span>Çıkılsın mı?</span>
                  <button
                    type="button"
                    onClick={() => {
                      setConfirmExit(false);
                      setPhase('picker');
                    }}
                    className="rounded-lg bg-rose-600 px-2 py-1 text-white hover:bg-rose-700"
                  >
                    Evet
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmExit(false)}
                    className="rounded-lg bg-slate-200 px-2 py-1 text-slate-700 dark:bg-slate-700 dark:text-slate-200"
                  >
                    Hayır
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    if (answeredCount > 0) {
                      setConfirmExit(true);
                    } else {
                      setPhase('picker');
                    }
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  Senaryolar
                </button>
              )}

              {/* Timer or Practice Pill */}
              {examMode === 'real' ? (
                <div className="flex items-center gap-1.5">
                  <div
                    className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 font-mono text-sm font-black tabular-nums ${
                      isTimeUp || isTimeCritical
                        ? 'animate-pulse border-rose-300 bg-rose-100 text-rose-700 dark:border-rose-700 dark:bg-rose-950/70 dark:text-rose-300'
                        : isTimeWarning
                          ? 'border-amber-300 bg-amber-100 text-amber-800 dark:border-amber-700 dark:bg-amber-950/70 dark:text-amber-300'
                          : 'border-slate-200 bg-slate-100 text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100'
                    }`}
                  >
                    <Clock className="h-4 w-4" />
                    {formatSeconds(secondsLeft)}
                  </div>
                  {!isTimeUp && (
                    <button
                      type="button"
                      onClick={() => setIsPaused((p) => !p)}
                      title={isPaused ? 'Devam Et' : 'Duraklat'}
                      className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                    >
                      {isPaused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
                    </button>
                  )}
                </div>
              ) : (
                <span className="inline-flex items-center gap-1.5 rounded-xl bg-amber-100 px-3 py-2 text-xs font-extrabold text-amber-800 dark:bg-amber-950/60 dark:text-amber-300">
                  <Lightbulb className="h-3.5 w-3.5" />
                  Alıştırma Modu (Süresiz)
                </span>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-50 px-3 py-2 text-xs font-extrabold text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300">
                {answeredCount} / {activeScenario.questions.length} Soru Cevaplandı
              </span>

              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
              >
                <Printer className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Yazdır (PDF)</span>
              </button>

              <button
                type="button"
                onClick={enterGradingPhase}
                className="inline-flex items-center gap-1.5 rounded-xl border-b-2 border-emerald-700 bg-emerald-600 px-4 py-2 text-xs font-black text-white shadow-sm transition hover:bg-emerald-500 active:translate-y-0.5"
              >
                <Check className="h-3.5 w-3.5" />
                Sınavı Bitir ve Puanla
              </button>
            </div>
          </div>

          {/* Progress Bar + Quick Question Jump Pills */}
          <div className="mt-3 flex flex-wrap items-center gap-1.5">
            {activeScenario.questions.map((q) => {
              const filled = hasStudentAnswered(q, answers[q.id]);
              return (
                <button
                  key={`nav-${q.id}`}
                  type="button"
                  onClick={() => scrollToQuestion(q.id)}
                  className={`rounded-lg px-2.5 py-1 text-[11px] font-extrabold transition ${
                    filled
                      ? 'bg-emerald-500 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                  }`}
                >
                  S{q.number}
                </button>
              );
            })}
          </div>
        </div>

        {/* Paused Banner */}
        {examMode === 'real' && isPaused && !isTimeUp && (
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border-2 border-indigo-200 bg-indigo-50 p-4 text-indigo-900 dark:border-indigo-800 dark:bg-indigo-950/50 dark:text-indigo-200 print:hidden">
            <div className="flex items-center gap-2 text-sm font-extrabold">
              <Pause className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
              <span>Sınav sayacı duraklatıldı. Hazır olduğunda devam edebilirsin!</span>
            </div>
            <button
              type="button"
              onClick={() => setIsPaused(false)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-black text-white hover:bg-indigo-500"
            >
              <Play className="h-3.5 w-3.5" />
              Devam Et
            </button>
          </div>
        )}

        {/* Time Up Alert Banner */}
        {isTimeUp && (
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border-2 border-rose-300 bg-rose-50 p-4 text-rose-900 dark:border-rose-800 dark:bg-rose-950/50 dark:text-rose-200 print:hidden">
            <div className="flex items-center gap-2.5 text-sm font-extrabold">
              <AlertTriangle className="h-5 w-5 shrink-0 text-rose-500" />
              <span>
                ⏰ {activeScenario.durationMinutes} dakikalık sınav süresi doldu! Son kontrollerini
                yapıp puanlama ekranına geçebilirsin.
              </span>
            </div>
            <button
              type="button"
              onClick={enterGradingPhase}
              className="rounded-xl bg-rose-600 px-4 py-2 text-xs font-black text-white hover:bg-rose-700"
            >
              Puanlamaya Geç →
            </button>
          </div>
        )}

        {/* Authentic School Exam Paper Sheet */}
        <div className="overflow-hidden rounded-2xl border-2 border-slate-200 bg-white shadow-lg dark:border-slate-700 dark:bg-slate-900 print:rounded-none print:border print:border-slate-400 print:bg-white print:text-black print:shadow-none">
          {/* Official Exam Header */}
          <div className="border-b-2 border-slate-200 bg-slate-50/90 px-5 py-6 text-center dark:border-slate-700 dark:bg-slate-800/60 print:border-slate-400 print:bg-white">
            <div className="text-xs font-black tracking-widest text-slate-500 uppercase dark:text-slate-400 print:text-slate-700">
              2026-2027 EĞİTİM-ÖĞRETİM YILI • MEB ORTAK YAZILI FORMATI
            </div>
            <h1 className="mt-1.5 text-lg font-black tracking-tight text-slate-900 dark:text-white sm:text-2xl print:text-black">
              7. SINIF {subject.name.toLocaleUpperCase('tr-TR')} DERSİ 1. DÖNEM 2. YAZILI PROVASI
            </h1>
            <p className="mt-1 text-xs font-bold text-slate-600 dark:text-slate-300 print:text-slate-700">
              {activeScenario.title} — {activeScenario.subtitle}
            </p>

            {/* Student Info Strip */}
            <div className="mt-5 grid grid-cols-2 gap-2 rounded-xl border border-slate-200 bg-white p-3 text-left text-xs font-bold text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 sm:grid-cols-4 print:border-slate-400 print:bg-white print:text-black">
              <div>Adı Soyadı: ........................</div>
              <div>Sınıf / No: 7 / ......</div>
              <div>Süre: {activeScenario.durationMinutes} Dakika</div>
              <div>Toplam: {totalScenarioPoints} Puan</div>
            </div>
          </div>

          {/* Questions Body */}
          <div className="divide-y divide-slate-200 dark:divide-slate-800 print:divide-slate-300">
            {activeScenario.questions.map((q) => {
              const ans = answers[q.id] ?? {
                text: '',
                selectedOptionIndex: null,
                selectedBool: null,
              };
              const isHintVisible = Boolean(revealedHints[q.id]);

              return (
                <div
                  key={q.id}
                  id={`exam-q-${q.id}`}
                  className="scroll-mt-52 p-5 sm:p-7 md:scroll-mt-40 print:break-inside-avoid print:p-4"
                >
                  {/* Question Metadata Row */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center rounded-xl bg-slate-900 px-3 py-1 text-xs font-black text-white dark:bg-white dark:text-slate-900 print:border print:border-slate-800 print:bg-white print:text-black">
                        Soru {q.number}
                      </span>
                      <span className="inline-flex items-center rounded-xl border border-amber-300 bg-amber-50 px-2.5 py-1 text-xs font-black text-amber-800 dark:border-amber-800 dark:bg-amber-950/60 dark:text-amber-300 print:border-slate-400 print:bg-white print:text-black">
                        {q.points} Puan
                      </span>
                      <span className="rounded-lg bg-slate-100 px-2 py-1 text-[11px] font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-300 print:hidden">
                        {FORMAT_LABELS[q.format]}
                      </span>
                    </div>

                    {examMode === 'practice' && q.hint && (
                      <button
                        type="button"
                        onClick={() =>
                          setRevealedHints((prev) => ({ ...prev, [q.id]: !prev[q.id] }))
                        }
                        className="inline-flex items-center gap-1 rounded-xl bg-amber-100 px-2.5 py-1 text-xs font-extrabold text-amber-800 transition hover:bg-amber-200 dark:bg-amber-950/60 dark:text-amber-300 print:hidden"
                      >
                        <Lightbulb className="h-3.5 w-3.5" />
                        {isHintVisible ? 'İpucunu Gizle' : 'İpucu'}
                      </button>
                    )}
                  </div>

                  {/* MEB Kazanım Tag */}
                  <div className="mt-2 text-[11px] font-semibold text-slate-500 dark:text-slate-400 print:text-slate-600">
                    🎯 Kazanım: {q.kazanim}
                  </div>

                  {/* Practice Mode Hint Box */}
                  {examMode === 'practice' && isHintVisible && q.hint && (
                    <div className="mt-3 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs font-semibold text-amber-900 dark:border-amber-800/70 dark:bg-amber-950/40 dark:text-amber-200 print:hidden">
                      💡 <span className="font-extrabold">İpucu:</span> {q.hint}
                    </div>
                  )}

                  {/* Question Prompt */}
                  <div className="mt-3.5 text-base font-bold leading-relaxed text-slate-900 whitespace-pre-line dark:text-white print:text-black">
                    {q.prompt}
                  </div>

                  {/* Interactive Answer Area */}
                  <div className="mt-4">
                    {/* Open Ended */}
                    {q.format === 'open_ended' && (
                      <>
                        <div className="print:hidden">
                          <textarea
                            rows={4}
                            value={ans.text}
                            onChange={(e) => updateAnswer(q.id, { text: e.target.value })}
                            placeholder="Cevabını buraya yaz — sınav kağıdına yazar gibi, adım adım açıkla!"
                            className="w-full rounded-2xl border-2 border-slate-200 bg-slate-50/70 p-4 text-sm font-medium leading-relaxed text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-indigo-500 focus:bg-white dark:border-slate-700 dark:bg-slate-800/70 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-indigo-400 dark:focus:bg-slate-900"
                          />
                          <div className="mt-1 flex justify-end text-[11px] font-semibold text-slate-400">
                            {ans.text.trim().length > 0
                              ? `${ans.text.trim().split(/\s+/).length} kelime yazıldı`
                              : 'Henüz yazılmadı'}
                          </div>
                        </div>

                        {/* Print-friendly answer lines */}
                        <div className="hidden print:block mt-3">
                          {ans.text.trim() ? (
                            <div className="rounded border border-slate-300 p-3 text-sm whitespace-pre-line">
                              {ans.text}
                            </div>
                          ) : (
                            <div className="space-y-5 pt-2">
                              <div className="border-b border-dashed border-slate-400" />
                              <div className="border-b border-dashed border-slate-400" />
                              <div className="border-b border-dashed border-slate-400" />
                              <div className="border-b border-dashed border-slate-400" />
                            </div>
                          )}
                        </div>
                      </>
                    )}

                    {/* Short Answer / Fill Blank */}
                    {(q.format === 'short_answer' || q.format === 'fill_blank') && (
                      <>
                        <input
                          type="text"
                          value={ans.text}
                          onChange={(e) => updateAnswer(q.id, { text: e.target.value })}
                          placeholder="Cevabını buraya yaz..."
                          className="w-full rounded-xl border-2 border-slate-200 bg-slate-50/70 px-4 py-3 text-sm font-bold text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-indigo-500 focus:bg-white dark:border-slate-700 dark:bg-slate-800/70 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-indigo-400 dark:focus:bg-slate-900 print:hidden"
                        />
                        <div className="hidden print:block mt-3">
                          {ans.text.trim() ? (
                            <div className="text-sm font-semibold">Cevap: {ans.text}</div>
                          ) : (
                            <div className="pt-4 border-b border-dashed border-slate-400" />
                          )}
                        </div>
                      </>
                    )}

                    {/* MCQ */}
                    {q.format === 'mcq' && (
                      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                        {(q.options ?? []).map((opt, optIdx) => {
                          const letter = String.fromCharCode(65 + optIdx);
                          const selected = ans.selectedOptionIndex === optIdx;
                          return (
                            <button
                              key={`${q.id}-opt-${optIdx}`}
                              type="button"
                              onClick={() =>
                                updateAnswer(q.id, { selectedOptionIndex: optIdx })
                              }
                              className={`flex items-center gap-3 rounded-xl border-2 p-3.5 text-left transition active:translate-y-0.5 print:border-slate-300 ${
                                selected
                                  ? 'border-indigo-600 bg-indigo-50 dark:border-indigo-400 dark:bg-indigo-950/50'
                                  : 'border-slate-200 bg-white hover:border-indigo-300 dark:border-slate-700 dark:bg-slate-800/70 dark:hover:border-indigo-500'
                              }`}
                            >
                              <span
                                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-black ${
                                  selected
                                    ? 'bg-indigo-600 text-white'
                                    : 'bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-200'
                                }`}
                              >
                                {letter}
                              </span>
                              <span className="text-sm font-bold text-slate-800 dark:text-slate-100 print:text-black">
                                {opt}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    )}

                    {/* True / False */}
                    {q.format === 'true_false' && (
                      <div className="flex flex-wrap gap-3">
                        {(
                          [
                            { val: true, label: 'DOĞRU ✓' },
                            { val: false, label: 'YANLIŞ ✗' },
                          ] as const
                        ).map((choice) => {
                          const selected = ans.selectedBool === choice.val;
                          return (
                            <button
                              key={`${q.id}-${choice.label}`}
                              type="button"
                              onClick={() => updateAnswer(q.id, { selectedBool: choice.val })}
                              className={`flex-1 min-w-[140px] rounded-xl border-2 px-4 py-3 text-sm font-black transition active:translate-y-0.5 ${
                                selected
                                  ? choice.val
                                    ? 'border-emerald-500 bg-emerald-500 text-white shadow-sm'
                                    : 'border-rose-500 bg-rose-500 text-white shadow-sm'
                                  : 'border-slate-200 bg-white text-slate-700 hover:border-slate-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                              }`}
                            >
                              {choice.label}
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bottom Finish Bar */}
          <div className="border-t-2 border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-800/50 print:hidden">
            <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
              <div className="text-sm font-bold text-slate-600 dark:text-slate-300">
                {unansweredCount > 0 ? (
                  <span className="inline-flex items-center gap-1.5 text-amber-700 dark:text-amber-300">
                    <AlertTriangle className="h-4 w-4 shrink-0" />
                    {unansweredCount} soru henüz boş — istersen doldurup ya da direkt puanlamaya
                    geçebilirsin.
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 text-emerald-700 dark:text-emerald-300">
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                    Tüm soruları cevapladın! Puanlamaya hazırsın 🎉
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={enterGradingPhase}
                className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border-b-4 border-emerald-700 bg-emerald-600 px-6 py-3.5 text-sm font-black text-white shadow-md transition hover:bg-emerald-500 active:translate-y-0.5 sm:w-auto"
              >
                <CheckCircle2 className="h-5 w-5" />
                Sınavı Bitir ve Puanla
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ============================================================================
  // PHASE 3: INTERACTIVE GRADING & RUBRIC REVIEW
  // ============================================================================
  const gradeInfo = getTurkishGradeInfo(gradingTotals.normalizedScore);
  const previewXp = Math.max(
    25,
    Math.round(gradingTotals.normalizedScore * 1.2) +
      (gradingTotals.normalizedScore >= 85
        ? 30
        : gradingTotals.normalizedScore >= 70
          ? 15
          : 0)
  );

  return (
    <div className="space-y-6">
      {/* Live 100-Point Score Calculator Banner */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-md dark:border-slate-800 dark:bg-slate-900">
        <div
          className={`bg-gradient-to-r ${gradeInfo.gradient} px-6 py-6 text-white sm:px-8`}
        >
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <div className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-xs font-extrabold backdrop-blur-sm">
                <Award className="h-3.5 w-3.5" />
                MEB Cevap Anahtarı & Rubrik Puanlama
              </div>
              <h2 className="mt-2 text-2xl font-black tracking-tight sm:text-3xl">
                {gradeInfo.headline}
              </h2>
              <p className="mt-1 text-sm font-medium text-white/90">
                {activeScenario.title} •{' '}
                {gradingTotals.openCount > 0 && !savedSummary
                  ? `Açık uçlu soruların rubrik kutucuklarını işaretledikçe notun anında güncellenir (${gradingTotals.reviewedOpenCount}/${gradingTotals.openCount} incelendi).`
                  : 'Yazılı performansın hazır!'}
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-4 rounded-2xl bg-black/20 px-5 py-4 backdrop-blur-sm">
              <div className="text-center">
                <div className="text-[11px] font-bold uppercase tracking-wider text-white/80">
                  Yazılı Notun
                </div>
                <div className="text-4xl font-black tabular-nums leading-none">
                  {gradingTotals.normalizedScore}
                  <span className="text-lg font-bold text-white/75"> / 100</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Save & Action Controls */}
        <div className="p-5 sm:p-6">
          {savedSummary ? (
            <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border-2 border-emerald-300 bg-emerald-50 p-4 dark:border-emerald-800 dark:bg-emerald-950/40 sm:flex-row sm:items-center">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2 text-base font-black text-emerald-800 dark:text-emerald-200">
                  <Trophy className="h-5 w-5 text-amber-500" />
                  <span>Notun Kaydedildi: {savedSummary.score} / 100 🎉</span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-amber-400/25 px-2.5 py-0.5 text-xs font-black text-amber-800 dark:text-amber-300">
                    <Sparkles className="h-3.5 w-3.5" />+{savedSummary.xpEarned} XP
                  </span>
                  {savedSummary.isNewRecord && (
                    <span className="rounded-full bg-rose-500 px-2.5 py-0.5 text-xs font-black text-white">
                      🔥 Yeni Rekor!
                    </span>
                  )}
                </div>
                <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                  Aşağıdan tüm soruların MEB cevap anahtarını incelemeye devam edebilir veya yeni bir
                  provaya geçebilirsin.
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => startScenario(activeScenario)}
                  className="inline-flex items-center gap-1.5 rounded-xl border-b-2 border-indigo-700 bg-indigo-600 px-4 py-2.5 text-xs font-black text-white hover:bg-indigo-500 active:translate-y-0.5"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Tekrar Çöz
                </button>
                {otherScenario && (
                  <button
                    type="button"
                    onClick={() => startScenario(otherScenario)}
                    className="inline-flex items-center gap-1.5 rounded-xl border-b-2 border-emerald-700 bg-emerald-600 px-4 py-2.5 text-xs font-black text-white hover:bg-emerald-500 active:translate-y-0.5"
                  >
                    Diğer Senaryoya Geç
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 print:hidden"
                >
                  <Printer className="h-3.5 w-3.5" />
                  Yazdır
                </button>
                <button
                  type="button"
                  onClick={() => setPhase('picker')}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 print:hidden"
                >
                  Senaryo Listesi
                </button>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
              <div className="text-sm font-semibold text-slate-600 dark:text-slate-300">
                Puanlamanı tamamladığında notunu kaydet ve{' '}
                <span className="font-black text-amber-600 dark:text-amber-400">
                  +{previewXp} XP
                </span>{' '}
                kazan!
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setPhase('picker')}
                  className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                >
                  Kaydetmeden Çık
                </button>
                <button
                  type="button"
                  onClick={handleSaveExamResult}
                  className="inline-flex items-center gap-2 rounded-xl border-b-4 border-emerald-700 bg-emerald-600 px-5 py-3 text-sm font-black text-white shadow-sm transition hover:bg-emerald-500 active:translate-y-0.5"
                >
                  <Trophy className="h-4 w-4" />
                  Notu Kaydet ve +{previewXp} XP Kazan
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* AI Teacher / Smart Local Pre-Grading Status Banner */}
      {aiGradingStatus === 'loading' && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border-2 border-indigo-200 bg-indigo-50 px-5 py-4 text-indigo-900 dark:border-indigo-800 dark:bg-indigo-950/50 dark:text-indigo-200 print:hidden">
          <div className="flex items-center gap-3 text-sm font-extrabold">
            <Loader2 className="h-5 w-5 shrink-0 animate-spin text-indigo-600 dark:text-indigo-400" />
            <span>
              🤖 Yapay Zekâ Öğretmen yazılı kağıdını okuyor... (Ön puanların hazır, birkaç saniye
              içinde anlam bazlı yorumlar eklenecek!)
            </span>
          </div>
        </div>
      )}

      {aiGradingStatus === 'gemini' && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border-2 border-emerald-300 bg-emerald-50 px-5 py-4 text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200 print:hidden">
          <div className="flex items-center gap-2.5 text-sm font-extrabold">
            <Bot className="h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
            <span>
              Gemini AI Hoca yazılı kağıdını anlam bazlı okudu ve puanladı! İstersen aşağıdaki
              rubrik kutularını yine de düzenleyebilirsin.
            </span>
          </div>
        </div>
      )}

      {aiGradingStatus === 'fallback' && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border-2 border-amber-200 bg-amber-50/90 px-5 py-4 text-amber-950 dark:border-amber-800/70 dark:bg-amber-950/35 dark:text-amber-200 print:hidden">
          <div className="flex items-start gap-2.5 text-xs font-bold leading-relaxed sm:text-sm">
            <Zap className="mt-0.5 h-5 w-5 shrink-0 text-amber-500" />
            <span>
              {aiFallbackReason === 'quota_exceeded'
                ? 'Yapay Zekâ günlük kotası dolduğu için Hızlı Yerel Ön-Puanlama uygulandı. Birebir aynı cümle gerekmez — anlamca doğru olan maddeleri aşağıdan rahatça işaretleyebilirsin!'
                : 'Hızlı Yerel Ön-Puanlama uygulandı — Birebir aynı cümle gerekmez! Kendi cümlelerinle doğru anlamı verdiysen ilgili maddeleri işaretleyip tam puan alabilirsin.'}
            </span>
          </div>
          {!savedSummary && (
            <button
              type="button"
              onClick={() => void runAIBatchGrading(activeScenario, answers, true)}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-amber-300 bg-white px-3.5 py-2 text-xs font-black text-amber-900 shadow-sm transition hover:bg-amber-100 active:translate-y-0.5 dark:border-amber-700 dark:bg-slate-800 dark:text-amber-200 dark:hover:bg-slate-700"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              AI Hoca ile Tekrar Oku
            </button>
          )}
        </div>
      )}

      {/* Per-Question Side-by-Side Review & Rubric Grading Cards */}
      <div className="space-y-4">
        {activeScenario.questions.map((q) => {
          const autoGradable = isAutoGradableQuestion(q);
          const earned = getQuestionEarnedPoints(q);
          const ans = answers[q.id];
          const isFullCredit = earned === q.points;
          const isZero = earned === 0;
          const canOverrideAuto =
            autoGradable &&
            (q.format === 'short_answer' || q.format === 'fill_blank') &&
            evaluateAutoScore(q, ans, answerLocale) === 0 &&
            hasStudentAnswered(q, ans);

          const renderStudentResponse = () => {
            if (!hasStudentAnswered(q, ans)) {
              return (
                <span className="italic text-slate-400 dark:text-slate-500">
                  (Boş bırakıldı)
                </span>
              );
            }
            if (q.format === 'mcq' && ans && ans.selectedOptionIndex !== null) {
              const letter = String.fromCharCode(65 + ans.selectedOptionIndex);
              const optText = q.options?.[ans.selectedOptionIndex] ?? '';
              return `${letter}) ${optText}`;
            }
            if (q.format === 'true_false' && ans && ans.selectedBool !== null) {
              return ans.selectedBool ? 'DOĞRU ✓' : 'YANLIŞ ✗';
            }
            return ans?.text ?? '';
          };

          const renderModelResponse = () => {
            if (q.format === 'mcq' && typeof q.correctIndex === 'number') {
              const letter = String.fromCharCode(65 + q.correctIndex);
              const optText = q.options?.[q.correctIndex] ?? '';
              return (
                <div className="space-y-1.5">
                  <div className="font-extrabold text-emerald-700 dark:text-emerald-300">
                    Doğru Şık: {letter}) {optText}
                  </div>
                  {q.modelAnswer && (
                    <div className="text-xs leading-relaxed whitespace-pre-line">
                      {q.modelAnswer}
                    </div>
                  )}
                </div>
              );
            }
            if (q.format === 'true_false' && typeof q.correctBool === 'boolean') {
              return (
                <div className="space-y-1.5">
                  <div className="font-extrabold text-emerald-700 dark:text-emerald-300">
                    Doğru Cevap: {q.correctBool ? 'DOĞRU ✓' : 'YANLIŞ ✗'}
                  </div>
                  {q.modelAnswer && (
                    <div className="text-xs leading-relaxed whitespace-pre-line">
                      {q.modelAnswer}
                    </div>
                  )}
                </div>
              );
            }
            return <div className="whitespace-pre-line">{q.modelAnswer}</div>;
          };

          return (
            <div
              key={`grade-${q.id}`}
              className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900"
            >
              {/* Card Header */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 bg-slate-50/70 px-5 py-3.5 dark:border-slate-800 dark:bg-slate-800/40">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-lg bg-slate-900 px-2.5 py-1 text-xs font-black text-white dark:bg-white dark:text-slate-900">
                    Soru {q.number}
                  </span>
                  <span className="rounded-lg bg-slate-200/70 px-2 py-1 text-[11px] font-bold text-slate-700 dark:bg-slate-700 dark:text-slate-200">
                    {FORMAT_LABELS[q.format]}
                  </span>
                  <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                    {autoGradable
                      ? aiGradedIds[q.id]
                        ? '🤖 AI Hoca İnceledi'
                        : '⚡ Otomatik Puanlandı'
                      : aiGradedIds[q.id]
                        ? '🤖 AI Hoca Puanladı • Düzenlenebilir'
                        : '⚡ Ön-Puanlandı • Rubrik Düzenlenebilir'}
                  </span>
                </div>

                <span
                  className={`inline-flex items-center gap-1 rounded-xl px-3 py-1 text-xs font-black ${
                    isFullCredit
                      ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/70 dark:text-emerald-300'
                      : isZero
                        ? 'bg-rose-100 text-rose-700 dark:bg-rose-950/70 dark:text-rose-300'
                        : 'bg-amber-100 text-amber-800 dark:bg-amber-950/70 dark:text-amber-300'
                  }`}
                >
                  {isFullCredit ? (
                    <CheckCircle2 className="h-3.5 w-3.5" />
                  ) : isZero ? (
                    <XCircle className="h-3.5 w-3.5" />
                  ) : (
                    <Award className="h-3.5 w-3.5" />
                  )}
                  {earned} / {q.points} Puan
                </span>
              </div>

              <div className="p-5 space-y-4">
                <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  🎯 {q.kazanim}
                </div>
                <div className="text-sm font-bold leading-relaxed text-slate-900 whitespace-pre-line dark:text-white sm:text-base">
                  {q.prompt}
                </div>

                {/* Side-by-side comparison */}
                <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
                  <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800/60">
                    <div className="mb-1.5 text-[11px] font-black uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Senin Cevabın
                    </div>
                    <div className="text-sm font-medium leading-relaxed text-slate-800 whitespace-pre-line dark:text-slate-100">
                      {renderStudentResponse()}
                    </div>
                  </div>

                  <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 dark:border-emerald-900/70 dark:bg-emerald-950/30">
                    <div className="mb-1.5 text-[11px] font-black uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                      MEB Örnek Tam Puan Cevap (Cevap Anahtarı)
                    </div>
                    <div className="text-sm font-medium leading-relaxed text-emerald-950 dark:text-emerald-100">
                      {renderModelResponse()}
                    </div>
                  </div>
                </div>

                {/* AI Hoca / Local Pre-Grade Feedback Box */}
                {aiFeedbackById[q.id] && (
                  <div
                    className={`rounded-2xl border p-3.5 text-xs sm:text-sm ${
                      aiGradedIds[q.id]
                        ? 'border-indigo-200 bg-indigo-50/80 text-indigo-950 dark:border-indigo-800/70 dark:bg-indigo-950/35 dark:text-indigo-100'
                        : 'border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-200'
                    }`}
                  >
                    <div className="mb-1 flex items-center gap-1.5 text-xs font-black">
                      {aiGradedIds[q.id] ? (
                        <>
                          <Bot className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
                          <span className="text-indigo-700 dark:text-indigo-300">
                            AI Hoca Yorumu
                          </span>
                        </>
                      ) : (
                        <>
                          <Zap className="h-4 w-4 text-amber-500" />
                          <span className="text-slate-700 dark:text-slate-200">
                            Yerel Ön-Puanlama Notu
                          </span>
                        </>
                      )}
                    </div>
                    <p className="font-semibold leading-relaxed">{aiFeedbackById[q.id]}</p>
                  </div>
                )}

                {/* Auto-grade phrasing override for short_answer / fill_blank */}
                {canOverrideAuto && !savedSummary && (
                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-amber-200 bg-amber-50/70 px-3.5 py-2.5 text-xs dark:border-amber-800/60 dark:bg-amber-950/30">
                    <span className="font-semibold text-amber-900 dark:text-amber-200">
                      Cevabın anlam olarak doğruysa ama farklı bir ifadeyle yazdıysan kabul
                      edebilirsin:
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        userEditedIdsRef.current.add(q.id);
                        setAutoOverrides((prev) => ({ ...prev, [q.id]: !prev[q.id] }));
                      }}
                      className={`rounded-lg px-3 py-1.5 font-extrabold transition ${
                        autoOverrides[q.id]
                          ? 'bg-emerald-600 text-white'
                          : 'bg-white text-amber-800 border border-amber-300 hover:bg-amber-100 dark:bg-slate-800 dark:text-amber-300 dark:border-amber-700'
                      }`}
                    >
                      {autoOverrides[q.id]
                        ? `✓ Doğru Kabul Edildi (+${q.points} Puan)`
                        : `Doğru Kabul Et (+${q.points} Puan)`}
                    </button>
                  </div>
                )}

                {/* Rubric Checklist or Quick Self-Grade Controls */}
                {!autoGradable && (
                  <div className="rounded-2xl border border-indigo-200 bg-indigo-50/60 p-4 space-y-3 dark:border-indigo-900/60 dark:bg-indigo-950/25">
                    <div className="rounded-xl bg-white/80 px-3 py-2 text-xs font-bold text-indigo-800 dark:bg-slate-900/60 dark:text-indigo-200">
                      💡 Kendi cümlelerinle doğru anlamı verdiysen tam puan alırsın — örnek cevapla
                      kelimesi kelimesine aynı olması gerekmez!
                    </div>
                    {q.rubricItems && q.rubricItems.length > 0 ? (
                      <div className="space-y-2.5">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="text-xs font-black uppercase tracking-wider text-indigo-800 dark:text-indigo-300">
                            Puanlama Kriterleri (Rubrik) — Yaptıklarını İşaretle
                          </div>
                          {!savedSummary && (
                            <div className="flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => handleSetAllRubric(q, true)}
                                className="rounded-lg bg-emerald-600 px-2.5 py-1 text-[11px] font-extrabold text-white hover:bg-emerald-500"
                              >
                                Tam Puan ({q.points})
                              </button>
                              <button
                                type="button"
                                onClick={() => handleSetAllRubric(q, false)}
                                className="rounded-lg bg-slate-200 px-2.5 py-1 text-[11px] font-extrabold text-slate-700 hover:bg-slate-300 dark:bg-slate-700 dark:text-slate-200"
                              >
                                0 Puan
                              </button>
                            </div>
                          )}
                        </div>

                        <div className="space-y-2">
                          {q.rubricItems.map((item, rIdx) => {
                            const checked = Boolean(rubricChecks[q.id]?.[rIdx]);
                            return (
                              <button
                                key={`${q.id}-rubric-${rIdx}`}
                                type="button"
                                disabled={Boolean(savedSummary)}
                                onClick={() => handleToggleRubricItem(q.id, rIdx)}
                                className={`flex w-full items-center justify-between gap-3 rounded-xl border-2 p-3 text-left transition disabled:cursor-default ${
                                  checked
                                    ? 'border-emerald-500 bg-emerald-50 dark:border-emerald-500 dark:bg-emerald-950/50'
                                    : 'border-white bg-white hover:border-indigo-300 dark:border-slate-700 dark:bg-slate-800/80 dark:hover:border-indigo-500'
                                }`}
                              >
                                <div className="flex items-center gap-2.5">
                                  {checked ? (
                                    <CheckSquare className="h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                                  ) : (
                                    <Square className="h-5 w-5 shrink-0 text-slate-400" />
                                  )}
                                  <span className="text-sm font-bold text-slate-800 dark:text-slate-100">
                                    {item.label}
                                  </span>
                                </div>
                                <span
                                  className={`shrink-0 rounded-lg px-2 py-0.5 text-xs font-black ${
                                    checked
                                      ? 'bg-emerald-600 text-white'
                                      : 'bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300'
                                  }`}
                                >
                                  +{item.points} Puan
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    ) : (
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="text-xs font-black uppercase tracking-wider text-indigo-800 dark:text-indigo-300">
                          Bu soruya kendi puanını ver:
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {[
                            { label: `Tam Puan (${q.points})`, value: q.points },
                            {
                              label: `Yarım Puan (${Math.round(q.points / 2)})`,
                              value: Math.round(q.points / 2),
                            },
                            { label: '0 Puan', value: 0 },
                          ].map((preset) => {
                            const active = (manualScores[q.id] ?? 0) === preset.value && reviewedOpenIds[q.id];
                            return (
                              <button
                                key={preset.label}
                                type="button"
                                disabled={Boolean(savedSummary)}
                                onClick={() => handleSetManualScore(q.id, preset.value)}
                                className={`rounded-xl px-3.5 py-2 text-xs font-black transition disabled:opacity-60 ${
                                  active
                                    ? 'bg-indigo-600 text-white shadow-sm'
                                    : 'border border-slate-200 bg-white text-slate-700 hover:border-indigo-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                                }`}
                              >
                                {preset.label}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom Save Button (Convenience when scrolled to bottom) */}
      {!savedSummary && (
        <div className="flex justify-center pt-2">
          <button
            type="button"
            onClick={handleSaveExamResult}
            className="inline-flex items-center gap-2 rounded-2xl border-b-4 border-emerald-700 bg-emerald-600 px-8 py-4 text-base font-black text-white shadow-lg transition hover:bg-emerald-500 active:translate-y-0.5"
          >
            <Trophy className="h-5 w-5" />
            Notumu Kaydet ({gradingTotals.normalizedScore} / 100) ve +{previewXp} XP Kazan
          </button>
        </div>
      )}
    </div>
  );
};
