import React, { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, X } from 'lucide-react';
import { SUBJECTS } from './data';
import { SubjectId } from './types/curriculum';
import { StudentRecord } from './types/leaderboard';
import { useProgress } from './context/ProgressContext';
import { ActiveView, Navbar } from './components/Navbar';
import { Dashboard, SubjectTab } from './components/Dashboard';
import { SubjectDetail } from './components/SubjectDetail';
import { QuickBlitzGame } from './components/QuickBlitzGame';
import { BadgeShowcase } from './components/BadgeShowcase';
import { PomodoroTimer } from './components/PomodoroTimer';
import { OnboardingModal } from './components/OnboardingModal';
import { LeaderboardPanel } from './components/LeaderboardPanel';
import { StudentReportModal } from './components/StudentReportModal';

export default function App() {
  const {
    toasts,
    dismissToast,
    hasOnboarded,
    isObserverMode,
    studentId,
    roomCode,
    leaderboard,
    syncMode,
    isRefreshingLeaderboard,
    joinAsStudent,
    joinAsObserver,
    setRoomCode,
    refreshLeaderboard,
    setActiveStudyContext,
    recordBlitzAnswer,
    recordBlitzCompleted,
  } = useProgress();

  const [activeView, setActiveView] = useState<ActiveView>('dashboard');
  const [selectedSubjectId, setSelectedSubjectId] = useState<SubjectId | null>(
    null
  );
  const [selectedTab, setSelectedTab] = useState<SubjectTab>('topics');
  const [blitzSubjectId, setBlitzSubjectId] = useState<SubjectId | undefined>(
    undefined
  );

  // Onboarding / Profile Switcher modal
  const [switchProfileOpen, setSwitchProfileOpen] = useState(false);

  // Right-side leaderboard panel state & selected student report modal
  const [leaderboardCollapsed, setLeaderboardCollapsed] = useState(false);
  const [selectedReportId, setSelectedReportId] = useState<string | null>(null);
  const [selectedReportFallback, setSelectedReportFallback] =
    useState<StudentRecord | null>(null);

  const selectedSubject = useMemo(
    () => SUBJECTS.find((s) => s.id === selectedSubjectId) ?? null,
    [selectedSubjectId]
  );

  // Live-updated student record for StudentReportModal
  const selectedReportStudent = useMemo<StudentRecord | null>(() => {
    if (!selectedReportId) return null;
    return (
      leaderboard.find((s) => s.studentId === selectedReportId) ??
      selectedReportFallback
    );
  }, [selectedReportId, leaderboard, selectedReportFallback]);

  // Keep active study context updated when on non-subject views
  useEffect(() => {
    if (activeView === 'dashboard') {
      setActiveStudyContext('all', 'Ana Üs • Ders Seçimi');
    } else if (activeView === 'badges') {
      setActiveStudyContext('all', 'Başarı Vitrini • Rozetler');
    } else if (activeView === 'blitz') {
      const targetSubject = blitzSubjectId
        ? SUBJECTS.find((s) => s.id === blitzSubjectId)
        : undefined;
      setActiveStudyContext(
        blitzSubjectId ?? 'all',
        targetSubject
          ? `${targetSubject.shortName} • 60sn Hızlı Av`
          : '60sn Hızlı Bilgi Avı'
      );
    }
  }, [activeView, blitzSubjectId, setActiveStudyContext]);

  const navigateTo = (view: ActiveView) => {
    if (view === 'blitz') {
      setBlitzSubjectId(undefined);
    }
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectSubject = (
    subjectId: SubjectId,
    initialTab: SubjectTab = 'topics'
  ) => {
    setSelectedSubjectId(subjectId);
    setSelectedTab(initialTab);
    setActiveView('subject');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenBlitz = (subjectId?: SubjectId) => {
    setBlitzSubjectId(subjectId);
    setActiveView('blitz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleJoinStudent = (name: string, avatar: string, room: string) => {
    joinAsStudent(name, avatar, room);
    setSwitchProfileOpen(false);
  };

  const handleJoinObserver = (room: string) => {
    joinAsObserver(room);
    setSwitchProfileOpen(false);
  };

  const handleSelectReportStudent = (student: StudentRecord) => {
    setSelectedReportId(student.studentId);
    setSelectedReportFallback(student);
  };

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900 transition-colors duration-200 dark:bg-slate-950 dark:text-slate-100">
      <Navbar
        activeView={activeView}
        onNavigate={navigateTo}
        onOpenSwitchProfile={() => setSwitchProfileOpen(true)}
      />

      {/* Responsive Main Content + Right-Side Study Leaderboard Layout */}
      <div className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col items-start lg:flex-row lg:gap-4 lg:pr-6">
        <main className="w-full min-w-0 flex-1 pb-24">
          {activeView === 'dashboard' && (
            <Dashboard
              subjects={SUBJECTS}
              onSelectSubject={handleSelectSubject}
              onOpenBlitz={handleOpenBlitz}
              onOpenBadges={() => navigateTo('badges')}
            />
          )}

          {activeView === 'subject' && selectedSubject && (
            <SubjectDetail
              subject={selectedSubject}
              initialTab={selectedTab}
              onBack={() => navigateTo('dashboard')}
              onOpenBlitz={handleOpenBlitz}
            />
          )}

          {activeView === 'subject' && !selectedSubject && (
            <Dashboard
              subjects={SUBJECTS}
              onSelectSubject={handleSelectSubject}
              onOpenBlitz={handleOpenBlitz}
              onOpenBadges={() => navigateTo('badges')}
            />
          )}

          {activeView === 'blitz' && (
            <div className="mx-auto max-w-5xl space-y-5 px-4 py-6 sm:px-6">
              <div>
                <button
                  type="button"
                  onClick={() => navigateTo('dashboard')}
                  className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-2 text-sm font-extrabold text-slate-700 shadow-xs transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>Ana Üsse Dön</span>
                </button>
              </div>
              <QuickBlitzGame
                subjects={SUBJECTS}
                initialSubjectId={blitzSubjectId}
                onAnswer={(sid, isCorrect) => recordBlitzAnswer(sid, isCorrect)}
                onGameComplete={(score, xpEarned, subjId) =>
                  recordBlitzCompleted(score, xpEarned, subjId)
                }
              />
            </div>
          )}

          {activeView === 'badges' && (
            <BadgeShowcase onBack={() => navigateTo('dashboard')} />
          )}
        </main>

        {/* Right-side "Kim Ne Kadar Çalışmış?" Study Leaderboard */}
        <div className="no-print shrink-0 lg:sticky lg:top-[76px] lg:my-6">
          <LeaderboardPanel
            students={leaderboard}
            currentStudentId={studentId}
            isObserverMode={isObserverMode}
            roomCode={roomCode}
            syncMode={syncMode}
            isRefreshing={isRefreshingLeaderboard}
            onRefresh={() => {
              void refreshLeaderboard();
            }}
            onSelectStudent={handleSelectReportStudent}
            onChangeRoom={setRoomCode}
            onOpenSwitchProfile={() => setSwitchProfileOpen(true)}
            isCollapsed={leaderboardCollapsed}
            onToggleCollapse={() => setLeaderboardCollapsed((prev) => !prev)}
          />
        </div>
      </div>

      <footer className="no-print border-t border-slate-200/80 bg-white/70 py-5 text-center text-xs font-semibold text-slate-500 dark:border-slate-800/80 dark:bg-slate-900/60 dark:text-slate-400">
        <div className="mx-auto max-w-[1440px] px-4">
          🚀 7. Sınıf Yazılı Kampı • MEB 1. Dönem 2. Yazılı Çalışma Üssü •
          Oda: <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400">{roomCode}</span>
        </div>
      </footer>

      {/* Floating Collapsible Pomodoro Timer (bottom-left to stay clear of right leaderboard) */}
      <PomodoroTimer />

      {/* First-Visit Mandatory Name Entry / Profile Switcher Modal */}
      <OnboardingModal
        isOpen={!hasOnboarded || switchProfileOpen}
        canClose={hasOnboarded}
        defaultRoomCode={roomCode}
        existingStudents={leaderboard}
        onJoinAsStudent={handleJoinStudent}
        onJoinAsObserver={handleJoinObserver}
        onClose={() => setSwitchProfileOpen(false)}
      />

      {/* Detailed Student Study Report Modal */}
      <StudentReportModal
        student={selectedReportStudent}
        subjects={SUBJECTS}
        isCurrentUser={
          Boolean(studentId) && selectedReportStudent?.studentId === studentId
        }
        onClose={() => {
          setSelectedReportId(null);
          setSelectedReportFallback(null);
        }}
      />

      {/* Celebratory Gamification Toast Stack */}
      {toasts.length > 0 && (
        <div
          aria-live="polite"
          className="no-print pointer-events-none fixed top-20 right-4 z-50 flex w-80 max-w-[calc(100vw-2rem)] flex-col gap-2.5"
        >
          {toasts.map((toast) => {
            const bgClass =
              toast.variant === 'badge'
                ? 'from-amber-500 to-orange-600'
                : toast.variant === 'level'
                ? 'from-indigo-600 to-fuchsia-600'
                : toast.variant === 'mission'
                ? 'from-emerald-500 to-teal-600'
                : 'from-violet-600 to-indigo-600';

            return (
              <div
                key={toast.id}
                className={`animate-toast pointer-events-auto flex items-center gap-3 rounded-2xl bg-gradient-to-r ${bgClass} p-3.5 text-white shadow-xl`}
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/20 text-2xl backdrop-blur-sm">
                  {toast.emoji}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="font-display truncate text-sm font-bold">
                    {toast.title}
                  </div>
                  <div className="text-xs font-semibold text-white/90">
                    {toast.subtitle}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => dismissToast(toast.id)}
                  aria-label="Bildirimi kapat"
                  className="rounded-lg p-1 text-white/75 hover:bg-white/15 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
