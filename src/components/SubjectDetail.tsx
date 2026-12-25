import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  ClipboardCheck,
  Info,
  Layers,
  Lock,
  Target,
  Zap,
} from 'lucide-react';
import { SubjectData, SubjectId } from '../types/curriculum';
import { useProgress } from '../context/ProgressContext';
import { playClickSound } from '../utils/sound';
import { SubjectTab } from './Dashboard';
import { TopicSummaryView } from './TopicSummaryView';
import { FlashcardDeck } from './FlashcardDeck';
import { PracticeArena } from './PracticeArena';
import { WrittenExamSimulator } from './WrittenExamSimulator';

interface SubjectDetailProps {
  subject: SubjectData;
  initialTab?: SubjectTab;
  onBack: () => void;
  onOpenBlitz: (subjectId: SubjectId) => void;
}

const TAB_ACTIVITY_LABELS: Record<SubjectTab, string> = {
  topics: 'Konu Özetleri',
  flashcards: 'Akıl Kartları',
  practice: 'Çalışma Soruları',
  exam: 'Yazılı Simülasyonu',
};

export const SubjectDetail: React.FC<SubjectDetailProps> = ({
  subject,
  initialTab = 'topics',
  onBack,
  onOpenBlitz,
}) => {
  const {
    state,
    getSubjectStats,
    recordPracticeAnswer,
    recordExamCompleted,
    setActiveStudyContext,
  } = useProgress();

  const [activeTab, setActiveTab] = useState<SubjectTab>(initialTab);
  const [practiceTopicId, setPracticeTopicId] = useState<string | undefined>(
    undefined
  );
  const [flashcardTopicId, setFlashcardTopicId] = useState<string | undefined>(
    undefined
  );

  useEffect(() => {
    setActiveTab(initialTab);
    setPracticeTopicId(undefined);
    setFlashcardTopicId(undefined);
  }, [subject.id, initialTab]);

  // Keep live study timer & activity indicator synced to current subject + tab
  useEffect(() => {
    setActiveStudyContext(
      subject.id,
      `${subject.shortName} • ${TAB_ACTIVITY_LABELS[activeTab]}`
    );
  }, [subject.id, subject.shortName, activeTab, setActiveStudyContext]);

  const stats = getSubjectStats(subject);
  const unlockedTopics = useMemo(
    () => subject.topics.filter((t) => !t.locked),
    [subject.topics]
  );
  const lockedCount = subject.topics.length - unlockedTopics.length;
  const unlockedTopicIds = useMemo(
    () => new Set(unlockedTopics.map((t) => t.id)),
    [unlockedTopics]
  );
  const totalFlashcards = useMemo(
    () => unlockedTopics.reduce((acc, t) => acc + t.flashcards.length, 0),
    [unlockedTopics]
  );
  const activePracticeCount = useMemo(
    () =>
      subject.practiceQuestions.filter((q) => unlockedTopicIds.has(q.topicId))
        .length,
    [subject.practiceQuestions, unlockedTopicIds]
  );

  const switchTab = (tab: SubjectTab) => {
    playClickSound(state.soundEnabled);
    if (tab !== 'practice') setPracticeTopicId(undefined);
    if (tab !== 'flashcards') setFlashcardTopicId(undefined);
    setActiveTab(tab);
  };

  const handleJumpToPractice = (topicId: string) => {
    playClickSound(state.soundEnabled);
    setPracticeTopicId(topicId);
    setActiveTab('practice');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleJumpToFlashcards = (topicId: string) => {
    playClickSound(state.soundEnabled);
    setFlashcardTopicId(topicId);
    setActiveTab('flashcards');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-6">
      {/* Top Navigation Strip */}
      <div className="no-print flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => {
            playClickSound(state.soundEnabled);
            onBack();
          }}
          className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-2 text-sm font-extrabold text-slate-700 shadow-xs transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Tüm Dersler</span>
        </button>

        <button
          type="button"
          onClick={() => {
            playClickSound(state.soundEnabled);
            onOpenBlitz(subject.id);
          }}
          className="btn-tactile inline-flex items-center gap-1.5 rounded-2xl bg-gradient-to-r from-amber-400 to-orange-500 px-4 py-2 text-xs font-black text-slate-950 sm:text-sm"
        >
          <Zap className="h-4 w-4 fill-slate-950" />
          <span>{subject.shortName} • 60sn Hızlı Av</span>
        </button>
      </div>

      {/* Subject Hero Header */}
      <section
        className={`no-print relative overflow-hidden rounded-[2rem] bg-gradient-to-br ${subject.gradient} p-6 text-white shadow-xl sm:p-7`}
      >
        <div className="bg-dot-pattern pointer-events-none absolute inset-0 opacity-50" />
        <div className="relative flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
          <div className="flex items-start gap-4">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-3xl bg-white/20 text-4xl shadow-inner backdrop-blur-sm">
              {subject.emoji}
            </div>
            <div>
              <span className="inline-block rounded-full bg-black/20 px-3 py-0.5 text-xs font-extrabold backdrop-blur-sm">
                7. Sınıf • 1. Dönem 2. Yazılı
              </span>
              <h1 className="font-display mt-1 text-2xl font-bold sm:text-3xl">
                {subject.name}
              </h1>
              <p className="mt-0.5 text-sm font-semibold text-white/90">
                {subject.tagline}
              </p>
            </div>
          </div>

          {/* Subject Stats Pills */}
          <div className="grid grid-cols-3 gap-2.5 sm:flex sm:items-center">
            <div className="rounded-2xl bg-white/15 px-3.5 py-2.5 text-center backdrop-blur-sm">
              <div className="text-[11px] font-bold text-white/80">Konular</div>
              <div className="font-display text-lg font-bold">
                {stats.topicsDone}/{stats.topicsTotal}
              </div>
            </div>
            <div className="rounded-2xl bg-white/15 px-3.5 py-2.5 text-center backdrop-blur-sm">
              <div className="text-[11px] font-bold text-white/80">Doğruluk</div>
              <div className="font-display text-lg font-bold">
                {stats.practiceSolved > 0 ? `%${stats.practiceAccuracy}` : '—'}
              </div>
            </div>
            <div className="rounded-2xl bg-white/15 px-3.5 py-2.5 text-center backdrop-blur-sm">
              <div className="text-[11px] font-bold text-white/80">En İyi Not</div>
              <div className="font-display text-lg font-bold">
                {stats.bestExamScore !== null ? stats.bestExamScore : '—'}
              </div>
            </div>
          </div>
        </div>

        {/* MEB Exam Scope Note Banner */}
        <div className="relative mt-5 flex flex-col gap-2 rounded-2xl bg-black/20 px-4 py-3 text-xs leading-relaxed font-semibold text-white/95 backdrop-blur-sm sm:text-sm">
          <div className="flex items-start gap-2.5">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-200" />
            <div>
              <span className="font-black text-amber-200">
                MEB 1. Dönem 2. Yazılı Kapsamı:{' '}
              </span>
              {subject.examScopeNote}
            </div>
          </div>
          {lockedCount > 0 && (
            <div className="flex items-center">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[11px] font-extrabold text-amber-100 backdrop-blur-sm">
                <Lock className="h-3 w-3 shrink-0" />
                <span>
                  {lockedCount} kapsam dışı konu bu sınav için erişime kapatıldı
                </span>
              </span>
            </div>
          )}
        </div>
      </section>

      {/* 4 Crisp Mode Tabs */}
      <div
        role="tablist"
        aria-label="Çalışma modları"
        className="no-print grid grid-cols-2 gap-2 rounded-3xl border border-slate-200 bg-white p-2 shadow-sm sm:gap-2.5 xl:grid-cols-4 dark:border-slate-800 dark:bg-slate-900"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'topics'}
          onClick={() => switchTab('topics')}
          className={`flex items-center justify-center gap-1.5 rounded-2xl px-2.5 py-2.5 text-xs font-extrabold whitespace-nowrap transition-all sm:gap-2 sm:px-3 sm:py-3 2xl:text-sm ${
            activeTab === 'topics'
              ? `bg-gradient-to-r ${subject.gradient} text-white shadow-md`
              : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white'
          }`}
        >
          <BookOpen className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
          <span>Konu Özetleri</span>
          <span
            className={`rounded-full px-1.5 py-0.5 text-[10px] sm:text-[11px] ${
              activeTab === 'topics'
                ? 'bg-white/25 text-white'
                : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400'
            }`}
          >
            {unlockedTopics.length}
          </span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'flashcards'}
          onClick={() => switchTab('flashcards')}
          className={`flex items-center justify-center gap-1.5 rounded-2xl px-2.5 py-2.5 text-xs font-extrabold whitespace-nowrap transition-all sm:gap-2 sm:px-3 sm:py-3 2xl:text-sm ${
            activeTab === 'flashcards'
              ? `bg-gradient-to-r ${subject.gradient} text-white shadow-md`
              : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white'
          }`}
        >
          <Layers className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
          <span>Akıl Kartları</span>
          <span
            className={`rounded-full px-1.5 py-0.5 text-[10px] sm:text-[11px] ${
              activeTab === 'flashcards'
                ? 'bg-white/25 text-white'
                : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400'
            }`}
          >
            {totalFlashcards}
          </span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'practice'}
          onClick={() => switchTab('practice')}
          className={`flex items-center justify-center gap-1.5 rounded-2xl px-2.5 py-2.5 text-xs font-extrabold whitespace-nowrap transition-all sm:gap-2 sm:px-3 sm:py-3 2xl:text-sm ${
            activeTab === 'practice'
              ? `bg-gradient-to-r ${subject.gradient} text-white shadow-md`
              : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white'
          }`}
        >
          <Target className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
          <span>Çalışma Soruları</span>
          <span
            className={`rounded-full px-1.5 py-0.5 text-[10px] sm:text-[11px] ${
              activeTab === 'practice'
                ? 'bg-white/25 text-white'
                : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400'
            }`}
          >
            {activePracticeCount}
          </span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'exam'}
          onClick={() => switchTab('exam')}
          className={`relative flex items-center justify-center gap-1.5 rounded-2xl px-2.5 py-2.5 text-xs font-extrabold whitespace-nowrap transition-all sm:gap-2 sm:px-3 sm:py-3 2xl:text-sm ${
            activeTab === 'exam'
              ? `bg-gradient-to-r ${subject.gradient} text-white shadow-md`
              : 'border border-amber-200/80 bg-amber-50/60 text-amber-900 hover:bg-amber-100/70 dark:border-amber-800/60 dark:bg-amber-950/30 dark:text-amber-200 dark:hover:bg-amber-950/50'
          }`}
        >
          <ClipboardCheck className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
          <span>Yazılı Simülasyonu</span>
          <span
            className={`hidden rounded-full px-2 py-0.5 text-[10px] font-black tracking-tight uppercase 2xl:inline-block ${
              activeTab === 'exam'
                ? 'bg-amber-300 text-slate-950'
                : 'bg-amber-400 text-slate-950'
            }`}
          >
            MEB Formatı
          </span>
          <span
            aria-hidden="true"
            className="absolute -top-2 right-2 rounded-full bg-amber-400 px-1.5 py-0.5 text-[9px] leading-none font-black tracking-tight text-slate-950 uppercase shadow-xs 2xl:hidden"
          >
            MEB
          </span>
        </button>
      </div>

      {/* Active Tab Panel */}
      <div>
        {activeTab === 'topics' && (
          <TopicSummaryView
            subject={subject}
            onStartTopicPractice={handleJumpToPractice}
            onOpenFlashcards={handleJumpToFlashcards}
          />
        )}

        {activeTab === 'flashcards' && (
          <FlashcardDeck
            subject={subject}
            initialTopicId={flashcardTopicId}
          />
        )}

        {activeTab === 'practice' && (
          <PracticeArena
            subject={subject}
            initialTopicId={practiceTopicId}
            onQuestionAnswered={(questionId, isCorrect, xpEarned) =>
              recordPracticeAnswer(subject.id, questionId, isCorrect, xpEarned)
            }
          />
        )}

        {activeTab === 'exam' && (
          <WrittenExamSimulator
            subject={subject}
            bestScores={state.examBestScores}
            onExamCompleted={(scenarioId, score, xpEarned) =>
              recordExamCompleted(subject.id, scenarioId, score, xpEarned)
            }
          />
        )}
      </div>
    </div>
  );
};
