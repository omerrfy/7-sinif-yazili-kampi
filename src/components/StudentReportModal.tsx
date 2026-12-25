import React, { useEffect, useMemo } from 'react';
import {
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  FileText,
  Flame,
  Layers,
  Sparkles,
  Target,
  Trophy,
  X,
  XCircle,
} from 'lucide-react';
import type { SubjectData } from '../types/curriculum';
import type { ActivityEventType, StudentRecord } from '../types/leaderboard';

export interface StudentReportModalProps {
  student: StudentRecord | null;
  subjects: SubjectData[];
  isCurrentUser: boolean;
  onClose: () => void;
}

const EVENT_TYPE_META: Record<
  ActivityEventType,
  { label: string; badgeClass: string }
> = {
  topic: {
    label: 'Konu',
    badgeClass:
      'bg-indigo-100 text-indigo-700 dark:bg-indigo-950/70 dark:text-indigo-300',
  },
  practice: {
    label: 'Soru',
    badgeClass:
      'bg-sky-100 text-sky-700 dark:bg-sky-950/70 dark:text-sky-300',
  },
  exam: {
    label: 'Yazılı',
    badgeClass:
      'bg-violet-100 text-violet-700 dark:bg-violet-950/70 dark:text-violet-300',
  },
  flashcard: {
    label: 'Kart',
    badgeClass:
      'bg-amber-100 text-amber-800 dark:bg-amber-950/70 dark:text-amber-300',
  },
  blitz: {
    label: 'Hızlı Av',
    badgeClass:
      'bg-orange-100 text-orange-800 dark:bg-orange-950/70 dark:text-orange-300',
  },
};

function formatDetailedDuration(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  if (safe < 60) {
    return `${safe} sn`;
  }
  const hours = Math.floor(safe / 3600);
  const mins = Math.floor((safe % 3600) / 60);
  const secs = safe % 60;
  if (hours > 0) {
    return mins > 0 ? `${hours} sa ${mins} dk` : `${hours} sa`;
  }
  return secs > 0 ? `${mins} dk ${secs} sn` : `${mins} dk`;
}

function formatCompactDuration(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  if (safe < 60) return `${safe} sn`;
  const mins = Math.floor(safe / 60);
  if (mins < 60) return `${mins} dk`;
  const h = Math.floor(mins / 60);
  const rem = mins % 60;
  return rem > 0 ? `${h} sa ${rem} dk` : `${h} sa`;
}

function formatRelativeSeen(isoTimestamp: string): { isActive: boolean; label: string } {
  const parsed = Date.parse(isoTimestamp);
  if (!Number.isFinite(parsed)) {
    return { isActive: false, label: 'Bilinmiyor' };
  }
  const diffSec = Math.max(0, Math.floor((Date.now() - parsed) / 1000));
  if (diffSec < 90) {
    return { isActive: true, label: 'Şu an aktif' };
  }
  const mins = Math.floor(diffSec / 60);
  if (mins < 60) {
    return { isActive: false, label: `${mins} dk önce aktifti` };
  }
  const hours = Math.floor(mins / 60);
  if (hours < 24) {
    return { isActive: false, label: `${hours} saat önce aktifti` };
  }
  const days = Math.floor(hours / 24);
  return { isActive: false, label: `${days} gün önce aktifti` };
}

function formatClockTime(isoTimestamp: string): string {
  const date = new Date(isoTimestamp);
  if (Number.isNaN(date.getTime())) return '--:--';
  return date.toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' });
}

function formatJoinDate(isoTimestamp: string): string {
  const date = new Date(isoTimestamp);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleDateString('tr-TR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

function getExamScoreBadgeClass(score: number): string {
  if (score >= 85) {
    return 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300';
  }
  if (score >= 70) {
    return 'border-sky-200 bg-sky-50 text-sky-700 dark:border-sky-800 dark:bg-sky-950/50 dark:text-sky-300';
  }
  if (score >= 55) {
    return 'border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-800 dark:bg-amber-950/50 dark:text-amber-300';
  }
  return 'border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-800 dark:bg-rose-950/50 dark:text-rose-300';
}

export const StudentReportModal: React.FC<StudentReportModalProps> = ({
  student,
  subjects,
  isCurrentUser,
  onClose,
}) => {
  useEffect(() => {
    if (!student) return undefined;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [student, onClose]);

  const subjectMap = useMemo(() => {
    const map = new Map<string, SubjectData>();
    for (const s of subjects) {
      map.set(s.id, s);
    }
    return map;
  }, [subjects]);

  const totalCurriculumTopics = useMemo(
    () =>
      subjects.reduce(
        (sum, s) => sum + (s.topics?.filter((t) => !t.locked).length ?? 0),
        0
      ),
    [subjects]
  );

  if (!student) return null;

  const hasBySubjectTopicIds = subjects.some(
    (s) => (student.bySubject?.[s.id]?.completedTopicIds?.length ?? 0) > 0
  );
  const unlockedCompletedTopicsTotal = subjects.reduce((sum, s) => {
    const completedIds = new Set(student.bySubject?.[s.id]?.completedTopicIds ?? []);
    return sum + (s.topics ?? []).filter((t) => !t.locked && completedIds.has(t.id)).length;
  }, 0);
  const displayedCompletedTopicsCount = hasBySubjectTopicIds
    ? unlockedCompletedTopicsTotal
    : Math.min(student.completedTopicsCount, totalCurriculumTopics);

  const seenInfo = formatRelativeSeen(student.lastSeenAt);
  const totalAnswers = student.totalCorrect + student.totalWrong;
  const overallAccuracy =
    totalAnswers > 0 ? Math.round((student.totalCorrect / totalAnswers) * 100) : null;
  const topicsPercent =
    totalCurriculumTopics > 0
      ? Math.min(100, Math.round((displayedCompletedTopicsCount / totalCurriculumTopics) * 100))
      : 0;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="student-report-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-3 backdrop-blur-md sm:p-5 print:hidden"
      onClick={onClose}
    >
      <div
        className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl dark:border-slate-700 dark:bg-slate-900"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="relative bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-600 px-5 py-5 text-white sm:px-7">
          <button
            type="button"
            onClick={onClose}
            aria-label="Raporu kapat"
            className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-xl bg-white/15 text-white transition hover:bg-white/25"
          >
            <X className="h-5 w-5" />
          </button>

          <div className="flex flex-wrap items-center gap-4 pr-10">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white/20 text-4xl shadow-inner backdrop-blur-sm">
              {student.avatar}
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h2
                  id="student-report-title"
                  className="truncate text-xl font-black tracking-tight sm:text-2xl"
                >
                  {student.name}
                </h2>
                {isCurrentUser && (
                  <span className="rounded-lg bg-amber-400 px-2 py-0.5 text-xs font-black text-slate-900">
                    Sen
                  </span>
                )}
                <span className="rounded-lg bg-white/20 px-2.5 py-0.5 text-xs font-extrabold backdrop-blur-sm">
                  Sv.{student.level} • {student.rankTitle}
                </span>
              </div>

              <div className="mt-2 flex flex-wrap items-center gap-2 text-xs font-bold text-white/90">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 ${
                    seenInfo.isActive
                      ? 'bg-emerald-400/25 text-emerald-100'
                      : 'bg-black/20 text-white/85'
                  }`}
                >
                  <span
                    className={`h-2 w-2 rounded-full ${
                      seenInfo.isActive ? 'animate-pulse bg-emerald-300' : 'bg-slate-300'
                    }`}
                  />
                  {seenInfo.label}
                </span>

                <span className="inline-flex items-center gap-1 rounded-full bg-black/20 px-2.5 py-0.5">
                  <Sparkles className="h-3 w-3 text-amber-300" />
                  {student.xp} XP
                </span>

                <span className="inline-flex items-center gap-1 rounded-full bg-black/20 px-2.5 py-0.5">
                  <Flame className="h-3 w-3 text-orange-300" />
                  {student.streakDays} gün seri
                </span>

                <span className="rounded-full bg-black/20 px-2.5 py-0.5 font-mono">
                  Oda: {student.roomCode}
                </span>
              </div>

              {student.currentActivity && (
                <div className="mt-1.5 text-xs font-semibold text-indigo-100">
                  📍 Şu an / Son aktivite: {student.currentActivity}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 space-y-6 overflow-y-auto p-5 sm:p-6">
          {/* 4 Top KPI Cards */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {/* 1. Study Time */}
            <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-3.5 dark:border-slate-800 dark:bg-slate-800/50">
              <div className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                <Clock className="h-3.5 w-3.5 text-indigo-500" />
                Çalışma Süresi
              </div>
              <div className="mt-1.5 text-lg font-black text-slate-900 dark:text-white sm:text-xl">
                {formatDetailedDuration(student.totalStudySeconds)}
              </div>
              <div className="mt-0.5 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                Aktif çalışma
              </div>
            </div>

            {/* 2. Correct / Wrong */}
            <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-3.5 dark:border-slate-800 dark:bg-slate-800/50">
              <div className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                <Target className="h-3.5 w-3.5 text-emerald-500" />
                Doğru / Yanlış
              </div>
              <div className="mt-1.5 flex items-center gap-2 text-base font-black sm:text-lg">
                <span className="text-emerald-600 dark:text-emerald-400">
                  ✅ {student.totalCorrect}
                </span>
                <span className="text-rose-600 dark:text-rose-400">
                  ❌ {student.totalWrong}
                </span>
              </div>
              <div className="mt-0.5 text-[11px] font-bold text-slate-500 dark:text-slate-400">
                {overallAccuracy !== null ? `%${overallAccuracy} Başarı` : 'Henüz çözülmedi'}
              </div>
            </div>

            {/* 3. Completed Topics */}
            <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-3.5 dark:border-slate-800 dark:bg-slate-800/50">
              <div className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                <BookOpen className="h-3.5 w-3.5 text-amber-500" />
                Bitirilen Konu
              </div>
              <div className="mt-1.5 text-lg font-black text-slate-900 dark:text-white sm:text-xl">
                {displayedCompletedTopicsCount}{' '}
                <span className="text-xs font-bold text-slate-400">
                  / {totalCurriculumTopics}
                </span>
              </div>
              <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
                <div
                  className="h-full rounded-full bg-indigo-500"
                  style={{ width: `${topicsPercent}%` }}
                />
              </div>
            </div>

            {/* 4. Average Exam Score */}
            <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-3.5 dark:border-slate-800 dark:bg-slate-800/50">
              <div className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                <Trophy className="h-3.5 w-3.5 text-violet-500" />
                Yazılı Ortalaması
              </div>
              <div className="mt-1.5 text-lg font-black text-slate-900 dark:text-white sm:text-xl">
                {student.averageExamScore !== null ? (
                  <>
                    {student.averageExamScore}
                    <span className="text-xs font-bold text-slate-400"> / 100</span>
                  </>
                ) : (
                  <span className="text-sm font-bold text-slate-400">Henüz çözülmedi</span>
                )}
              </div>
              <div className="mt-0.5 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                {student.examsCompletedCount} yazılı provası
              </div>
            </div>
          </div>

          {/* Per-Subject Detailed Breakdown ("Nelere Çalışmış?") */}
          <div>
            <div className="mb-3 flex items-center justify-between gap-2">
              <h3 className="flex items-center gap-2 text-sm font-black uppercase tracking-wider text-slate-800 dark:text-slate-100">
                <Award className="h-4 w-4 text-indigo-500" />
                Ders Bazlı Detaylı İnceleme — Nelere Çalışmış?
              </h3>
            </div>

            <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
              {subjects.map((subject) => {
                const prog = student.bySubject?.[subject.id] ?? {
                  studySeconds: 0,
                  correctCount: 0,
                  wrongCount: 0,
                  completedTopicIds: [],
                  examScores: {},
                  flashcardsMastered: 0,
                };

                const subjTotalQ = prog.correctCount + prog.wrongCount;
                const subjAccuracy =
                  subjTotalQ > 0 ? Math.round((prog.correctCount / subjTotalQ) * 100) : null;

                const completedSet = new Set(prog.completedTopicIds ?? []);
                const unlockedTopics = (subject.topics ?? []).filter((t) => !t.locked);
                const completedTopics = unlockedTopics.filter((t) => completedSet.has(t.id));
                const remainingTopics = Math.max(0, unlockedTopics.length - completedTopics.length);
                const examEntries = Object.entries(prog.examScores ?? {});

                return (
                  <div
                    key={subject.id}
                    className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-800/40"
                  >
                    <div>
                      {/* Subject Header */}
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 min-w-0">
                          <span className="text-xl">{subject.emoji}</span>
                          <span className="truncate text-sm font-black text-slate-900 dark:text-white">
                            {subject.name}
                          </span>
                        </div>
                        <div className="flex shrink-0 items-center gap-1.5">
                          {prog.flashcardsMastered > 0 && (
                            <span className="inline-flex items-center gap-1 rounded-lg bg-amber-50 px-2 py-0.5 text-[10px] font-extrabold text-amber-700 dark:bg-amber-950/50 dark:text-amber-300">
                              <Layers className="h-3 w-3" />
                              {prog.flashcardsMastered} kart
                            </span>
                          )}
                          <span className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2 py-0.5 text-[11px] font-extrabold text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                            <Clock className="h-3 w-3 text-indigo-500" />
                            {formatCompactDuration(prog.studySeconds)}
                          </span>
                        </div>
                      </div>

                      {/* Right / Wrong + Accuracy Bar */}
                      <div className="mt-3">
                        {subjTotalQ > 0 && subjAccuracy !== null ? (
                          <div>
                            <div className="flex items-center justify-between text-xs font-extrabold">
                              <div className="flex items-center gap-2">
                                <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400">
                                  <CheckCircle2 className="h-3.5 w-3.5" />
                                  {prog.correctCount} Doğru
                                </span>
                                <span className="inline-flex items-center gap-1 text-rose-600 dark:text-rose-400">
                                  <XCircle className="h-3.5 w-3.5" />
                                  {prog.wrongCount} Yanlış
                                </span>
                              </div>
                              <span className="text-slate-700 dark:text-slate-200">
                                %{subjAccuracy}
                              </span>
                            </div>
                            <div className="mt-1.5 flex h-2 w-full overflow-hidden rounded-full bg-rose-200 dark:bg-rose-950">
                              <div
                                className="h-full bg-emerald-500 transition-all"
                                style={{ width: `${subjAccuracy}%` }}
                              />
                            </div>
                          </div>
                        ) : (
                          <div className="rounded-xl bg-slate-50 px-3 py-1.5 text-[11px] font-semibold text-slate-400 dark:bg-slate-900/50 dark:text-slate-500">
                            Henüz soru çözülmedi
                          </div>
                        )}
                      </div>

                      {/* Completed Topics */}
                      <div className="mt-3">
                        <div className="mb-1.5 text-[10px] font-black uppercase tracking-wider text-slate-400">
                          Tamamlanan Konular ({completedTopics.length}/{unlockedTopics.length})
                        </div>
                        {completedTopics.length > 0 ? (
                          <div className="flex flex-wrap gap-1.5">
                            {completedTopics.map((topic) => (
                              <span
                                key={topic.id}
                                className="inline-flex items-center gap-1 rounded-lg bg-emerald-50 px-2 py-0.5 text-[11px] font-bold text-emerald-800 ring-1 ring-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-300 dark:ring-emerald-900"
                              >
                                ✓ {topic.title}
                              </span>
                            ))}
                            {remainingTopics > 0 && (
                              <span className="inline-flex items-center rounded-lg bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                                +{remainingTopics} konu kaldı
                              </span>
                            )}
                          </div>
                        ) : (
                          <div className="text-[11px] font-medium text-slate-400 dark:text-slate-500">
                            Henüz tamamlanan konu yok
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Written Exam Scores */}
                    {examEntries.length > 0 && (
                      <div className="mt-3 border-t border-slate-100 pt-2.5 dark:border-slate-700/70">
                        <div className="mb-1.5 flex items-center gap-1 text-[10px] font-black uppercase tracking-wider text-slate-400">
                          <FileText className="h-3 w-3" />
                          Yazılı Notları
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {examEntries.map(([scenarioId, score]) => {
                            const scenarioIdx = subject.examScenarios.findIndex(
                              (sc) => sc.id === scenarioId
                            );
                            const label =
                              scenarioIdx >= 0
                                ? `Senaryo ${scenarioIdx + 1}`
                                : 'Yazılı Provası';
                            return (
                              <span
                                key={scenarioId}
                                className={`inline-flex items-center gap-1 rounded-lg border px-2 py-0.5 text-[11px] font-black ${getExamScoreBadgeClass(
                                  score
                                )}`}
                              >
                                📝 {label}: {score}/100
                              </span>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Recent Activity Timeline */}
          <div>
            <h3 className="mb-3 flex items-center gap-2 text-sm font-black uppercase tracking-wider text-slate-800 dark:text-slate-100">
              <Clock className="h-4 w-4 text-violet-500" />
              Son Çalışma Hareketleri (Zaman Çizelgesi)
            </h3>

            {(student.recentActivities ?? []).length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-200 p-6 text-center text-xs font-semibold text-slate-400 dark:border-slate-800 dark:text-slate-500">
                Henüz kayıtlı çalışma hareketi yok. Bir konu bitirince veya soru çözünce burada
                anında görünür!
              </div>
            ) : (
              <div className="divide-y divide-slate-100 rounded-2xl border border-slate-200 bg-white dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-800/40">
                {student.recentActivities.map((ev) => {
                  const meta = EVENT_TYPE_META[ev.type] ?? EVENT_TYPE_META.practice;
                  const subj =
                    ev.subjectId !== 'all' ? subjectMap.get(ev.subjectId) : undefined;

                  return (
                    <div
                      key={ev.id}
                      className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 text-xs"
                    >
                      <div className="flex min-w-0 flex-1 items-center gap-2.5">
                        <span className="shrink-0 font-mono text-[11px] font-bold text-slate-400">
                          {formatClockTime(ev.timestamp)}
                        </span>
                        <span
                          className={`shrink-0 rounded-lg px-2 py-0.5 text-[10px] font-black ${meta.badgeClass}`}
                        >
                          {meta.label}
                        </span>
                        {subj && (
                          <span className="shrink-0 text-sm" title={subj.name}>
                            {subj.emoji}
                          </span>
                        )}
                        <span className="truncate font-bold text-slate-800 dark:text-slate-100">
                          {ev.summary}
                        </span>
                      </div>

                      <div className="flex shrink-0 items-center gap-1.5">
                        {ev.detail &&
                          !(
                            typeof ev.isCorrect === 'boolean' &&
                            (ev.detail.includes('Doğru') || ev.detail.includes('Yanlış'))
                          ) &&
                          !(
                            typeof ev.score === 'number' &&
                            ev.detail.includes(String(ev.score))
                          ) && (
                            <span className="rounded-lg bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                              {ev.detail}
                            </span>
                          )}
                        {typeof ev.isCorrect === 'boolean' && (
                          <span
                            className={`rounded-lg px-2 py-0.5 text-[10px] font-black ${
                              ev.isCorrect
                                ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
                                : 'bg-rose-100 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300'
                            }`}
                          >
                            {ev.isCorrect ? 'Doğru ✓' : 'Yanlış ✗'}
                          </span>
                        )}
                        {typeof ev.score === 'number' && (
                          <span className="rounded-lg bg-violet-100 px-2 py-0.5 text-[10px] font-black text-violet-700 dark:bg-violet-950/60 dark:text-violet-300">
                            {ev.type === 'exam' ? `${ev.score}/100` : `${ev.score} puan`}
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between gap-3 border-t border-slate-100 bg-slate-50/90 px-5 py-3.5 dark:border-slate-800 dark:bg-slate-900 sm:px-6">
          <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
            {student.joinedAt ? `Kampa Katılım: ${formatJoinDate(student.joinedAt)}` : ''}
          </span>
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border-b-2 border-slate-900 bg-slate-800 px-5 py-2 text-xs font-black text-white transition hover:bg-slate-700 active:translate-y-0.5 dark:border-indigo-700 dark:bg-indigo-600 dark:hover:bg-indigo-500"
          >
            Kapat
          </button>
        </div>
      </div>
    </div>
  );
};
