import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Circle,
  ExternalLink,
  Eye,
  EyeOff,
  Layers,
  Lightbulb,
  Lock,
  Play,
  Sparkles,
  Target,
  Video,
} from 'lucide-react';
import { SubjectData } from '../types/curriculum';
import { useProgress } from '../context/ProgressContext';
import { playClickSound } from '../utils/sound';
import { getTopicVideoLinks } from '../utils/videoLinks';

interface TopicSummaryViewProps {
  subject: SubjectData;
  onStartTopicPractice: (topicId: string) => void;
  onOpenFlashcards: (topicId: string) => void;
}

function getWeightBadgeClass(weight: 'Çok Yüksek' | 'Yüksek' | 'Orta'): string {
  switch (weight) {
    case 'Çok Yüksek':
      return 'bg-rose-100 text-rose-700 border-rose-200 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-800/70';
    case 'Yüksek':
      return 'bg-amber-100 text-amber-800 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800/70';
    default:
      return 'bg-sky-100 text-sky-700 border-sky-200 dark:bg-sky-950/60 dark:text-sky-300 dark:border-sky-800/70';
  }
}

export const TopicSummaryView: React.FC<TopicSummaryViewProps> = ({
  subject,
  onStartTopicPractice,
  onOpenFlashcards,
}) => {
  const { state, toggleTopicCompleted } = useProgress();

  const unlockedTopics = useMemo(
    () => subject.topics.filter((t) => !t.locked),
    [subject.topics]
  );
  const lockedTopics = useMemo(
    () => subject.topics.filter((t) => Boolean(t.locked)),
    [subject.topics]
  );

  const firstUnlockedId = unlockedTopics[0]?.id ?? subject.topics[0]?.id ?? '';
  const [selectedTopicId, setSelectedTopicId] = useState<string>(firstUnlockedId);
  const [revealedSolutions, setRevealedSolutions] = useState<Record<string, boolean>>({});
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Reset selected topic to the first unlocked topic when subject changes
  useEffect(() => {
    setSelectedTopicId(firstUnlockedId);
    setRevealedSolutions({});
    setMobileMenuOpen(false);
  }, [subject.id, firstUnlockedId]);

  // Never allow a locked topic to be active; fall back to first unlocked topic
  const activeTopic = useMemo(() => {
    const found = unlockedTopics.find((t) => t.id === selectedTopicId);
    return found ?? unlockedTopics[0] ?? subject.topics[0];
  }, [unlockedTopics, selectedTopicId, subject.topics]);

  const videoLinks = useMemo(
    () => (activeTopic ? getTopicVideoLinks(subject, activeTopic) : []),
    [subject, activeTopic]
  );

  if (!activeTopic) {
    return (
      <div className="rounded-3xl border border-slate-200 bg-white p-8 text-center text-slate-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
        Bu ders için konu özeti henüz eklenmedi.
      </div>
    );
  }

  const activeUnlockedIndex = unlockedTopics.findIndex(
    (t) => t.id === activeTopic.id
  );
  const isCompleted =
    !activeTopic.locked && state.completedTopics.includes(activeTopic.id);
  const completedCount = unlockedTopics.filter((t) =>
    state.completedTopics.includes(t.id)
  ).length;
  const progressPct =
    unlockedTopics.length > 0
      ? Math.round((completedCount / unlockedTopics.length) * 100)
      : 0;

  const selectTopic = (topicId: string) => {
    const target = unlockedTopics.find((t) => t.id === topicId);
    if (!target || target.locked) return;
    playClickSound(state.soundEnabled);
    setSelectedTopicId(target.id);
    setMobileMenuOpen(false);
  };

  const toggleSolution = (key: string) => {
    playClickSound(state.soundEnabled);
    setRevealedSolutions((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const allSolutionsVisible =
    activeTopic.workedExamples.length > 0 &&
    activeTopic.workedExamples.every(
      (_, idx) => revealedSolutions[`${activeTopic.id}-${idx}`]
    );

  const toggleAllSolutions = () => {
    playClickSound(state.soundEnabled);
    const nextVal = !allSolutionsVisible;
    const updates: Record<string, boolean> = {};
    activeTopic.workedExamples.forEach((_, idx) => {
      updates[`${activeTopic.id}-${idx}`] = nextVal;
    });
    setRevealedSolutions((prev) => ({ ...prev, ...updates }));
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[245px_1fr] xl:grid-cols-[280px_1fr]">
      {/* Sidebar Topic List (Desktop) & Collapsible Picker (Mobile) */}
      <aside className="space-y-4">
        {/* Progress card (counts ONLY unlocked active exam topics) */}
        <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-2 flex items-center justify-between text-xs font-extrabold">
            <span className="text-slate-600 dark:text-slate-300">Konu İlerlemesi</span>
            <span className="text-indigo-600 dark:text-indigo-400">
              {completedCount} / {unlockedTopics.length} (%{progressPct})
            </span>
          </div>
          <div className="h-2.5 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
            <div
              className={`h-full rounded-full bg-gradient-to-r ${subject.gradient} transition-all duration-500`}
              style={{ width: `${Math.max(progressPct, 3)}%` }}
            />
          </div>

          {/* Mobile Accordion Trigger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="mt-3 flex w-full items-center justify-between rounded-2xl bg-slate-100 px-3.5 py-2.5 text-left text-sm font-extrabold text-slate-800 lg:hidden dark:bg-slate-800 dark:text-slate-100"
          >
            <span className="flex items-center gap-2 truncate">
              <span>{activeTopic.emoji}</span>
              <span className="truncate">{activeTopic.title}</span>
            </span>
            {mobileMenuOpen ? (
              <ChevronUp className="h-4 w-4 shrink-0" />
            ) : (
              <ChevronDown className="h-4 w-4 shrink-0" />
            )}
          </button>
        </div>

        {/* Topic List */}
        <nav
          aria-label="Konu listesi"
          className={`${
            mobileMenuOpen ? 'block' : 'hidden'
          } space-y-2 lg:block`}
        >
          {/* Active (Unlocked) Topics */}
          {unlockedTopics.map((topic) => {
            const done = state.completedTopics.includes(topic.id);
            const active = topic.id === activeTopic.id;
            return (
              <button
                key={topic.id}
                type="button"
                onClick={() => selectTopic(topic.id)}
                className={`group flex w-full items-start gap-3 rounded-2xl border-2 p-3.5 text-left transition-all ${
                  active
                    ? 'border-indigo-500 bg-indigo-50/70 shadow-sm dark:border-indigo-400 dark:bg-indigo-950/40'
                    : 'border-slate-200/80 bg-white hover:border-slate-300 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-700'
                }`}
              >
                <div className="mt-0.5 text-2xl leading-none">{topic.emoji}</div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-[10px] font-extrabold tracking-wide text-slate-400 uppercase dark:text-slate-500">
                      Ünite {topic.unitNumber}
                    </span>
                    {done ? (
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
                    ) : (
                      <Circle className="h-4 w-4 shrink-0 text-slate-300 dark:text-slate-700" />
                    )}
                  </div>
                  <div
                    className={`mt-0.5 text-sm leading-snug font-extrabold ${
                      active
                        ? 'text-indigo-950 dark:text-indigo-100'
                        : 'text-slate-800 dark:text-slate-200'
                    }`}
                  >
                    {topic.title}
                  </div>
                  <div className="mt-1.5 flex items-center gap-1.5">
                    <span
                      className={`inline-block rounded-full border px-2 py-0.5 text-[10px] font-extrabold ${getWeightBadgeClass(
                        topic.examWeight
                      )}`}
                    >
                      {topic.examWeight === 'Çok Yüksek' ? '🔥 ' : ''}
                      {topic.examWeight}
                    </span>
                  </div>
                </div>
              </button>
            );
          })}

          {/* Locked (Out-of-Scope) Topics */}
          {lockedTopics.length > 0 && (
            <div className="space-y-2 pt-2">
              <div className="flex items-center gap-2 px-1">
                <div className="h-px flex-1 bg-slate-200 dark:bg-slate-800" />
                <span className="inline-flex items-center gap-1 text-[10px] font-extrabold tracking-wide text-slate-400 uppercase dark:text-slate-500">
                  <Lock className="h-3 w-3" />
                  Kapsam Dışı ({lockedTopics.length})
                </span>
                <div className="h-px flex-1 bg-slate-200 dark:bg-slate-800" />
              </div>

              {lockedTopics.map((topic) => {
                const reason =
                  topic.lockedReason || 'Bu yazılı kapsamında çıkmıyor';
                return (
                  <button
                    key={topic.id}
                    type="button"
                    disabled
                    title={reason}
                    aria-disabled="true"
                    className="flex w-full cursor-not-allowed items-start gap-3 rounded-2xl border-2 border-dashed border-slate-200 bg-slate-100/75 p-3.5 text-left opacity-65 dark:border-slate-800 dark:bg-slate-900/50"
                  >
                    <div className="mt-0.5 text-xl leading-none grayscale">
                      {topic.emoji}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-1">
                        <span className="text-[10px] font-extrabold tracking-wide text-slate-400 uppercase dark:text-slate-500">
                          Ünite {topic.unitNumber}
                        </span>
                        <Lock className="h-3.5 w-3.5 shrink-0 text-slate-400 dark:text-slate-500" />
                      </div>
                      <div className="mt-0.5 text-sm leading-snug font-bold text-slate-500 line-through decoration-slate-300 dark:text-slate-400 dark:decoration-slate-600">
                        {topic.title}
                      </div>
                      <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                        <span className="inline-flex items-center gap-1 rounded-full border border-slate-300/80 bg-slate-200/80 px-2 py-0.5 text-[10px] font-extrabold text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400">
                          <Lock className="h-2.5 w-2.5" />
                          Erişime Kapalı
                        </span>
                      </div>
                      <p className="mt-1 text-[11px] leading-snug font-semibold text-slate-500 dark:text-slate-400">
                        {reason}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </nav>
      </aside>

      {/* Main Topic Study Content */}
      <article className="space-y-6">
        {/* Topic Header Card */}
        <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex items-start gap-3.5">
              <div
                className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${subject.gradient} text-3xl text-white shadow-md`}
              >
                {activeTopic.emoji}
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-lg bg-slate-100 px-2.5 py-0.5 text-xs font-extrabold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                    Ünite {activeTopic.unitNumber}: {activeTopic.unitTitle}
                  </span>
                  <span
                    className={`rounded-full border px-2.5 py-0.5 text-xs font-extrabold ${getWeightBadgeClass(
                      activeTopic.examWeight
                    )}`}
                  >
                    Sınavda Çıkma İhtimali: {activeTopic.examWeight}
                  </span>
                </div>
                <h2 className="font-display mt-2 text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
                  {activeTopic.title}
                </h2>
              </div>
            </div>

            {!activeTopic.locked && (
              <button
                type="button"
                onClick={() => toggleTopicCompleted(activeTopic.id)}
                className={`btn-tactile inline-flex items-center gap-2 rounded-2xl px-4 py-2.5 text-sm font-extrabold ${
                  isCompleted
                    ? 'bg-emerald-500 text-white hover:bg-emerald-600'
                    : 'bg-indigo-600 text-white hover:bg-indigo-700'
                }`}
              >
                <CheckCircle2 className="h-4 w-4" />
                <span>
                  {isCompleted ? 'Öğrenildi ✓' : 'Bu Konuyu Öğrendim (+25 XP)'}
                </span>
              </button>
            )}
          </div>

          {/* MEB Kazanımı */}
          <div className="mt-5 flex items-start gap-2.5 rounded-2xl border border-indigo-100 bg-indigo-50/70 p-3.5 text-sm dark:border-indigo-900/60 dark:bg-indigo-950/30">
            <Target className="mt-0.5 h-4 w-4 shrink-0 text-indigo-600 dark:text-indigo-400" />
            <div>
              <span className="font-extrabold text-indigo-900 dark:text-indigo-200">
                MEB Kazanımı:{' '}
              </span>
              <span className="font-semibold text-indigo-950/80 dark:text-indigo-100/90">
                {activeTopic.mebKazanimi}
              </span>
            </div>
          </div>

          {/* Konu Anlatım & Soru Çözüm Videoları */}
          {videoLinks.length > 0 && (
            <div className="mt-5 rounded-3xl border border-rose-200/80 bg-gradient-to-br from-rose-50/70 via-white to-amber-50/60 p-4 sm:p-5 dark:border-rose-900/50 dark:from-rose-950/25 dark:via-slate-900 dark:to-amber-950/20">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display flex items-center gap-2 text-base font-bold text-slate-900 sm:text-lg dark:text-white">
                  <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-rose-600 text-white shadow-xs">
                    <Video className="h-4 w-4" />
                  </span>
                  <span>🎬 Konu Anlatım &amp; Soru Çözüm Videoları</span>
                </h3>
                <span className="rounded-full bg-rose-100 px-2.5 py-0.5 text-[11px] font-extrabold text-rose-700 dark:bg-rose-950/70 dark:text-rose-300">
                  Yeni sekmede açılır
                </span>
              </div>

              <div
                className={`grid grid-cols-1 gap-2.5 ${
                  videoLinks.length === 4 ? 'sm:grid-cols-2' : 'sm:grid-cols-3'
                }`}
              >
                {videoLinks.map((video) => {
                  const isExamVideo = video.kind === 'exam';
                  return (
                    <a
                      key={video.url}
                      href={video.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`group flex items-start gap-3 rounded-2xl border-2 p-3 transition-all hover:-translate-y-0.5 hover:shadow-md ${
                        isExamVideo
                          ? 'border-amber-200/90 bg-white hover:border-amber-400 dark:border-amber-900/60 dark:bg-slate-900/90 dark:hover:border-amber-500'
                          : 'border-rose-200/80 bg-white hover:border-rose-400 dark:border-rose-900/50 dark:bg-slate-900/90 dark:hover:border-rose-500'
                      }`}
                    >
                      <div
                        className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-white shadow-xs transition-transform group-hover:scale-105 ${
                          isExamVideo
                            ? 'bg-gradient-to-br from-indigo-500 to-amber-500'
                            : 'bg-gradient-to-br from-red-600 to-rose-600'
                        }`}
                      >
                        <Play className="h-4 w-4 fill-white" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-1.5">
                          <span
                            className={`rounded-md px-1.5 py-0.5 text-[10px] font-extrabold uppercase ${
                              isExamVideo
                                ? 'bg-amber-100 text-amber-800 dark:bg-amber-950/70 dark:text-amber-300'
                                : 'bg-rose-100 text-rose-700 dark:bg-rose-950/70 dark:text-rose-300'
                            }`}
                          >
                            {isExamVideo ? 'Yazılı Çözüm' : 'Konu Anlatımı'}
                          </span>
                          <ExternalLink className="h-3.5 w-3.5 shrink-0 text-slate-400 transition group-hover:text-slate-700 dark:group-hover:text-slate-200" />
                        </div>
                        <div className="mt-1 line-clamp-2 text-xs leading-snug font-extrabold text-slate-900 dark:text-white">
                          {video.title}
                        </div>
                        {video.channel && (
                          <div className="mt-0.5 truncate text-[11px] font-bold text-slate-500 dark:text-slate-400">
                            {video.channel}
                          </div>
                        )}
                      </div>
                    </a>
                  );
                })}
              </div>
            </div>
          )}

          {/* Summary Points */}
          <div className="mt-6">
            <h3 className="font-display mb-3 flex items-center gap-2 text-lg font-bold text-slate-900 dark:text-white">
              <BookOpen className="h-5 w-5 text-indigo-500" />
              <span>Konu Özeti — Bilmen Gerekenler</span>
            </h3>
            <ul className="space-y-2.5">
              {activeTopic.summaryPoints.map((point, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 rounded-2xl border border-slate-100 bg-slate-50/80 p-3.5 text-sm leading-relaxed font-semibold text-slate-700 sm:text-[15px] dark:border-slate-800 dark:bg-slate-800/60 dark:text-slate-200"
                >
                  <span
                    className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br ${subject.gradient} text-xs font-black text-white`}
                  >
                    {idx + 1}
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Key Terms */}
          {activeTopic.keyTerms.length > 0 && (
            <div className="mt-6">
              <h3 className="font-display mb-3 flex items-center gap-2 text-lg font-bold text-slate-900 dark:text-white">
                <Sparkles className="h-5 w-5 text-violet-500" />
                <span>Anahtar Kavramlar</span>
              </h3>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {activeTopic.keyTerms.map((item, idx) => (
                  <div
                    key={idx}
                    className="rounded-2xl border border-violet-100 bg-violet-50/50 p-3.5 dark:border-violet-900/50 dark:bg-violet-950/25"
                  >
                    <div className="text-sm font-extrabold text-violet-900 dark:text-violet-300">
                      📌 {item.term}
                    </div>
                    <p className="mt-1 text-xs leading-relaxed font-semibold text-slate-600 sm:text-sm dark:text-slate-300">
                      {item.definition}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Teacher's Favorite Trap / Exam Tips */}
          {activeTopic.examTips.length > 0 && (
            <div className="mt-6 rounded-3xl border-2 border-amber-300/80 bg-gradient-to-br from-amber-50 to-orange-50/70 p-5 dark:border-amber-700/70 dark:from-amber-950/40 dark:to-orange-950/30">
              <div className="mb-3 flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-amber-400 text-amber-950 shadow-sm">
                  <AlertTriangle className="h-4 w-4" />
                </div>
                <h3 className="font-display text-base font-bold text-amber-950 sm:text-lg dark:text-amber-200">
                  Hocanın Favori Tuzağı &amp; Yazılı Tüyoları!
                </h3>
              </div>
              <ul className="space-y-2">
                {activeTopic.examTips.map((tip, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-sm leading-relaxed font-bold text-amber-950/90 dark:text-amber-100/90"
                  >
                    <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Worked Examples Card */}
        {activeTopic.workedExamples.length > 0 && (
          <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7 dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-display flex items-center gap-2 text-lg font-bold text-slate-900 dark:text-white">
                <span>🧩</span>
                <span>Çözümlü Yazılı Örnekleri</span>
              </h3>
              <button
                type="button"
                onClick={toggleAllSolutions}
                className="inline-flex items-center gap-1.5 rounded-xl bg-slate-100 px-3 py-1.5 text-xs font-extrabold text-slate-700 transition hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
              >
                {allSolutionsVisible ? (
                  <>
                    <EyeOff className="h-3.5 w-3.5" /> Tüm Çözümleri Gizle
                  </>
                ) : (
                  <>
                    <Eye className="h-3.5 w-3.5" /> Tüm Çözümleri Göster
                  </>
                )}
              </button>
            </div>

            <div className="space-y-4">
              {activeTopic.workedExamples.map((example, idx) => {
                const key = `${activeTopic.id}-${idx}`;
                const open = Boolean(revealedSolutions[key]);
                return (
                  <div
                    key={key}
                    className="overflow-hidden rounded-2xl border-2 border-slate-200/80 bg-slate-50/60 dark:border-slate-800 dark:bg-slate-800/40"
                  >
                    <div className="p-4 sm:p-5">
                      <div className="mb-2 inline-block rounded-lg bg-indigo-100 px-2.5 py-0.5 text-xs font-extrabold text-indigo-700 dark:bg-indigo-950/70 dark:text-indigo-300">
                        Örnek {idx + 1}
                      </div>
                      <p className="text-sm leading-relaxed font-bold whitespace-pre-line text-slate-900 sm:text-base dark:text-slate-100">
                        {example.question}
                      </p>

                      <button
                        type="button"
                        onClick={() => toggleSolution(key)}
                        className="mt-3.5 inline-flex items-center gap-1.5 rounded-xl border border-indigo-200 bg-white px-3.5 py-2 text-xs font-extrabold text-indigo-700 shadow-xs transition hover:bg-indigo-50 dark:border-indigo-800 dark:bg-slate-900 dark:text-indigo-300 dark:hover:bg-indigo-950/50"
                      >
                        {open ? (
                          <>
                            <EyeOff className="h-3.5 w-3.5" /> Çözümü Gizle
                          </>
                        ) : (
                          <>
                            <Eye className="h-3.5 w-3.5" /> Önce Kendin Dene, Sonra Çözümü Gör
                          </>
                        )}
                      </button>
                    </div>

                    {open && (
                      <div className="animate-pop-in border-t-2 border-emerald-200/80 bg-emerald-50/70 p-4 sm:p-5 dark:border-emerald-900/60 dark:bg-emerald-950/30">
                        <div className="mb-1.5 text-xs font-extrabold tracking-wide text-emerald-700 uppercase dark:text-emerald-400">
                          ✓ Adım Adım Çözüm
                        </div>
                        <p className="text-sm leading-relaxed font-semibold whitespace-pre-line text-slate-800 dark:text-slate-100">
                          {example.solution}
                        </p>
                        {example.tip && (
                          <div className="mt-3 rounded-xl bg-white/80 px-3 py-2 text-xs font-bold text-emerald-800 dark:bg-slate-900/70 dark:text-emerald-300">
                            💡 İpucu: {example.tip}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* Action Bar: Jump to Practice / Flashcards / Next Unlocked Topic */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => onStartTopicPractice(activeTopic.id)}
              className={`btn-tactile inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r ${subject.gradient} px-4 py-2.5 text-sm font-extrabold text-white`}
            >
              <Target className="h-4 w-4" />
              <span>Bu Konunun Sorularını Çöz</span>
            </button>

            <button
              type="button"
              onClick={() => onOpenFlashcards(activeTopic.id)}
              className="btn-tactile inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-extrabold text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
            >
              <Layers className="h-4 w-4 text-violet-500" />
              <span>Akıl Kartları ({activeTopic.flashcards.length})</span>
            </button>
          </div>

          {activeUnlockedIndex >= 0 &&
            activeUnlockedIndex < unlockedTopics.length - 1 && (
              <button
                type="button"
                onClick={() =>
                  selectTopic(unlockedTopics[activeUnlockedIndex + 1].id)
                }
                className="inline-flex items-center gap-1.5 rounded-2xl px-4 py-2.5 text-sm font-extrabold text-indigo-600 hover:bg-indigo-50 dark:text-indigo-400 dark:hover:bg-indigo-950/50"
              >
                <span>Sonraki Konu</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            )}
        </div>
      </article>
    </div>
  );
};
