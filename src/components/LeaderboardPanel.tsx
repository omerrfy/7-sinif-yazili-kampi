import React, { useEffect, useMemo, useState } from 'react';
import {
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Edit3,
  Eye,
  Link2,
  RefreshCw,
  Trophy,
  UserCheck,
  Users,
  X,
  XCircle,
} from 'lucide-react';
import type { LeaderboardSortBy, StudentRecord } from '../types/leaderboard';

export interface LeaderboardPanelProps {
  students: StudentRecord[];
  currentStudentId: string | null;
  isObserverMode: boolean;
  roomCode: string;
  syncMode: 'server' | 'local';
  isRefreshing: boolean;
  onRefresh: () => void;
  onSelectStudent: (student: StudentRecord) => void;
  onChangeRoom: (newRoomCode: string) => void;
  onOpenSwitchProfile: () => void;
  isCollapsed: boolean;
  onToggleCollapse: () => void;
}

function formatStudyDurationCompact(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  if (safe < 60) {
    return `${safe} sn`;
  }
  const totalMinutes = Math.floor(safe / 60);
  if (totalMinutes < 60) {
    return `${totalMinutes} dk`;
  }
  const hours = Math.floor(totalMinutes / 60);
  const remMins = totalMinutes % 60;
  return remMins > 0 ? `${hours} sa ${remMins} dk` : `${hours} sa`;
}

function formatRelativeLastSeen(isoTimestamp: string, nowMs: number): string {
  const parsed = Date.parse(isoTimestamp);
  if (!Number.isFinite(parsed)) return '';
  const diffSec = Math.max(0, Math.floor((nowMs - parsed) / 1000));
  if (diffSec < 90) return 'Aktif';
  const mins = Math.floor(diffSec / 60);
  if (mins < 60) return `${mins} dk önce`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours} sa önce`;
  const days = Math.floor(hours / 24);
  return `${days} gün önce`;
}

function isRecentlyActive(isoTimestamp: string, nowMs: number): boolean {
  const parsed = Date.parse(isoTimestamp);
  return Number.isFinite(parsed) && nowMs - parsed < 90_000;
}

function getRankBadge(index: number): string {
  if (index === 0) return '🥇';
  if (index === 1) return '🥈';
  if (index === 2) return '🥉';
  return `#${index + 1}`;
}

export const LeaderboardPanel: React.FC<LeaderboardPanelProps> = ({
  students,
  currentStudentId,
  isObserverMode,
  roomCode,
  syncMode,
  isRefreshing,
  onRefresh,
  onSelectStudent,
  onChangeRoom,
  onOpenSwitchProfile,
  isCollapsed,
  onToggleCollapse,
}) => {
  const [sortBy, setSortBy] = useState<LeaderboardSortBy>('studyTime');
  const [mobileOpen, setMobileOpen] = useState<boolean>(false);
  const [editingRoom, setEditingRoom] = useState<boolean>(false);
  const [roomDraft, setRoomDraft] = useState<string>(roomCode);
  const [copiedLink, setCopiedLink] = useState<boolean>(false);
  const [nowMs, setNowMs] = useState<number>(() => Date.now());

  useEffect(() => {
    setRoomDraft(roomCode);
  }, [roomCode]);

  // Periodically refresh relative active/last-seen indicators
  useEffect(() => {
    const id = window.setInterval(() => {
      setNowMs(Date.now());
    }, 30_000);
    return () => window.clearInterval(id);
  }, []);

  // Close mobile drawer on Escape
  useEffect(() => {
    if (!mobileOpen) return undefined;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const sortedStudents = useMemo(() => {
    const list = [...students];
    list.sort((a, b) => {
      if (sortBy === 'studyTime') {
        if (b.totalStudySeconds !== a.totalStudySeconds) {
          return b.totalStudySeconds - a.totalStudySeconds;
        }
        if (b.xp !== a.xp) return b.xp - a.xp;
        return b.totalCorrect - a.totalCorrect;
      }
      if (sortBy === 'correct') {
        if (b.totalCorrect !== a.totalCorrect) {
          return b.totalCorrect - a.totalCorrect;
        }
        if (b.totalStudySeconds !== a.totalStudySeconds) {
          return b.totalStudySeconds - a.totalStudySeconds;
        }
        return b.xp - a.xp;
      }
      if (b.xp !== a.xp) return b.xp - a.xp;
      if (b.totalStudySeconds !== a.totalStudySeconds) {
        return b.totalStudySeconds - a.totalStudySeconds;
      }
      return b.totalCorrect - a.totalCorrect;
    });
    return list;
  }, [students, sortBy]);

  const activeCount = useMemo(
    () => students.filter((s) => isRecentlyActive(s.lastSeenAt, nowMs)).length,
    [students, nowMs]
  );

  const handleCopyInviteLink = async () => {
    const url = `${window.location.origin}${window.location.pathname}?oda=${encodeURIComponent(
      roomCode
    )}`;

    let copied = false;

    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      try {
        await navigator.clipboard.writeText(url);
        copied = true;
      } catch {
        copied = false;
      }
    }

    if (!copied) {
      try {
        const temp = document.createElement('textarea');
        temp.value = url;
        temp.setAttribute('readonly', '');
        temp.style.position = 'fixed';
        temp.style.top = '0';
        temp.style.left = '-9999px';
        temp.style.opacity = '0';
        document.body.appendChild(temp);
        temp.focus();
        temp.select();
        temp.setSelectionRange(0, url.length);
        copied = document.execCommand('copy');
        document.body.removeChild(temp);
      } catch {
        copied = false;
      }
    }

    if (copied) {
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2400);
    } else {
      setCopiedLink(false);
    }
  };

  const handleRoomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = roomDraft
      .trim()
      .replace(/[çÇ]/g, 'C')
      .replace(/[ğĞ]/g, 'G')
      .replace(/[ıİ]/g, 'I')
      .replace(/[öÖ]/g, 'O')
      .replace(/[şŞ]/g, 'S')
      .replace(/[üÜ]/g, 'U')
      .toUpperCase()
      .replace(/[\s_]+/g, '-')
      .replace(/[^A-Z0-9-]/g, '')
      .replace(/-+/g, '-')
      .replace(/^-|-$/g, '')
      .slice(0, 20);
    if (cleaned) {
      onChangeRoom(cleaned);
    }
    setEditingRoom(false);
  };

  const handleCardSelect = (student: StudentRecord) => {
    setMobileOpen(false);
    onSelectStudent(student);
  };

  const renderPanelContent = (isMobileDrawer: boolean) => (
    <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
      {/* Header */}
      <div className="border-b border-slate-100 bg-gradient-to-r from-indigo-50/90 via-violet-50/70 to-white px-4 py-3.5 dark:border-slate-800 dark:from-indigo-950/50 dark:via-slate-900 dark:to-slate-900">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-600 dark:bg-amber-950/70 dark:text-amber-400">
              <Trophy className="h-4 w-4" />
            </span>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <h2 className="truncate text-sm font-black text-slate-900 dark:text-white">
                  Kim Ne Kadar Çalışmış?
                </h2>
                <span className="shrink-0 rounded-full bg-indigo-100 px-2 py-0.5 text-[11px] font-extrabold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                  {students.length}
                </span>
              </div>
              {activeCount > 0 && (
                <div className="flex items-center gap-1 text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
                  <span className="inline-block h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
                  <span>{activeCount} kişi şu an çalışıyor</span>
                </div>
              )}
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-1">
            <button
              type="button"
              onClick={onRefresh}
              disabled={isRefreshing}
              title="Tabloyu yenile"
              aria-label="Tabloyu yenile"
              className="flex h-8 w-8 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${isRefreshing ? 'animate-spin' : ''}`} />
            </button>

            {isMobileDrawer ? (
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Kapat"
                className="flex h-8 w-8 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
              >
                <X className="h-4 w-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={onToggleCollapse}
                title="Paneli daralt"
                aria-label="Paneli daralt"
                className="flex h-8 w-8 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {/* Observer Banner */}
        {isObserverMode && (
          <div className="mt-2.5 flex items-center gap-1.5 rounded-xl bg-violet-100/80 px-2.5 py-1.5 text-[11px] font-extrabold text-violet-800 dark:bg-violet-950/60 dark:text-violet-300">
            <Eye className="h-3.5 w-3.5 shrink-0" />
            <span>Takip Modu: Detaylı rapor için öğrenciye tıkla</span>
          </div>
        )}
      </div>

      {/* Room Bar & Invite Link */}
      <div className="space-y-2 border-b border-slate-100 bg-slate-50/70 px-4 py-3 dark:border-slate-800 dark:bg-slate-800/40">
        {editingRoom ? (
          <form onSubmit={handleRoomSubmit} className="flex items-center gap-1.5">
            <input
              type="text"
              maxLength={20}
              value={roomDraft}
              onChange={(e) => setRoomDraft(e.target.value.toLocaleUpperCase('tr-TR'))}
              placeholder="Oda kodu..."
              className="min-w-0 flex-1 rounded-xl border border-indigo-400 bg-white px-2.5 py-1.5 font-mono text-xs font-bold text-slate-900 uppercase outline-none dark:border-indigo-500 dark:bg-slate-900 dark:text-white"
              autoFocus
            />
            <button
              type="submit"
              className="rounded-xl bg-indigo-600 px-2.5 py-1.5 text-xs font-extrabold text-white hover:bg-indigo-500"
            >
              Kaydet
            </button>
            <button
              type="button"
              onClick={() => {
                setRoomDraft(roomCode);
                setEditingRoom(false);
              }}
              className="rounded-xl bg-slate-200 px-2 py-1.5 text-xs font-bold text-slate-700 dark:bg-slate-700 dark:text-slate-200"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </form>
        ) : (
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 text-xs font-bold text-slate-600 dark:text-slate-300">
              <span>Oda:</span>
              <span className="rounded-lg bg-white px-2 py-0.5 font-mono font-black text-indigo-700 ring-1 ring-slate-200 dark:bg-slate-900 dark:text-indigo-300 dark:ring-slate-700">
                {roomCode}
              </span>
              <button
                type="button"
                onClick={() => setEditingRoom(true)}
                title="Oda kodunu değiştir"
                aria-label="Oda kodunu değiştir"
                className="rounded-lg p-1 text-slate-400 transition hover:bg-slate-200/70 hover:text-slate-700 dark:hover:bg-slate-700 dark:hover:text-slate-200"
              >
                <Edit3 className="h-3.5 w-3.5" />
              </button>
            </div>

            <button
              type="button"
              onClick={handleCopyInviteLink}
              className={`inline-flex items-center gap-1 rounded-xl px-2.5 py-1.5 text-[11px] font-extrabold transition active:translate-y-0.5 ${
                copiedLink
                  ? 'bg-emerald-500 text-white shadow-sm'
                  : 'bg-indigo-600 text-white hover:bg-indigo-500'
              }`}
            >
              {copiedLink ? (
                <>
                  <Check className="h-3 w-3" />
                  <span>Link Kopyalandı ✓</span>
                </>
              ) : (
                <>
                  <Link2 className="h-3 w-3" />
                  <span>Arkadaşlarını Davet Et</span>
                </>
              )}
            </button>
          </div>
        )}

        {/* Sort Selector Pills */}
        <div className="grid grid-cols-3 gap-1 rounded-xl bg-slate-200/70 p-1 dark:bg-slate-800">
          {(
            [
              { id: 'studyTime', label: '⏱️ Süre' },
              { id: 'correct', label: '✅ Doğru' },
              { id: 'xp', label: '⚡ XP' },
            ] as const
          ).map((opt) => {
            const active = sortBy === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => setSortBy(opt.id)}
                className={`rounded-lg py-1.5 text-[11px] font-extrabold transition ${
                  active
                    ? 'bg-white text-indigo-700 shadow-sm dark:bg-slate-700 dark:text-white'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Student List */}
      <div className="flex-1 space-y-2.5 overflow-y-auto p-3">
        {sortedStudents.length === 0 ? (
          <div className="rounded-2xl border-2 border-dashed border-slate-200 px-4 py-8 text-center dark:border-slate-800">
            <Users className="mx-auto h-8 w-8 text-slate-300 dark:text-slate-600" />
            <p className="mt-2.5 text-xs font-extrabold text-slate-700 dark:text-slate-200">
              Henüz bu odada öğrenci yok!
            </p>
            <p className="mt-1 text-[11px] font-medium leading-relaxed text-slate-500 dark:text-slate-400">
              İlk çalışan sen ol veya davet linkini arkadaşlarına göndererek birlikte yarışın 🚀
            </p>
          </div>
        ) : (
          sortedStudents.map((student, index) => {
            const isSelf = currentStudentId !== null && student.studentId === currentStudentId;
            const online = isRecentlyActive(student.lastSeenAt, nowMs);
            const totalAnswers = student.totalCorrect + student.totalWrong;
            const accuracy =
              totalAnswers > 0 ? Math.round((student.totalCorrect / totalAnswers) * 100) : null;

            return (
              <button
                key={student.studentId}
                type="button"
                onClick={() => handleCardSelect(student)}
                className={`group w-full rounded-2xl border p-3 text-left transition hover:-translate-y-0.5 hover:shadow-md ${
                  isSelf
                    ? 'border-indigo-300 bg-indigo-50/70 hover:border-indigo-400 dark:border-indigo-700/80 dark:bg-indigo-950/35'
                    : 'border-slate-200 bg-white hover:border-indigo-300 dark:border-slate-800 dark:bg-slate-800/60 dark:hover:border-indigo-600'
                }`}
              >
                {/* Row 1: Rank + Avatar + Name + Active */}
                <div className="flex items-center justify-between gap-2">
                  <div className="flex min-w-0 items-center gap-2">
                    <span
                      className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-xs font-black ${
                        index < 3
                          ? 'text-base'
                          : 'bg-slate-100 text-slate-500 dark:bg-slate-700 dark:text-slate-300'
                      }`}
                    >
                      {getRankBadge(index)}
                    </span>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-lg dark:bg-slate-800">
                      {student.avatar}
                    </span>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="truncate text-xs font-black text-slate-900 dark:text-white">
                          {student.name}
                        </span>
                        {isSelf && (
                          <span className="shrink-0 rounded-md bg-indigo-600 px-1.5 py-0.5 text-[10px] font-black text-white">
                            Sen
                          </span>
                        )}
                      </div>
                      <div className="text-[10px] font-bold text-slate-400 dark:text-slate-500">
                        Sv.{student.level} • {student.rankTitle}
                      </div>
                    </div>
                  </div>

                  {online ? (
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-extrabold text-emerald-700 dark:bg-emerald-950/70 dark:text-emerald-300">
                      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
                      Aktif
                    </span>
                  ) : (
                    <span className="shrink-0 text-[10px] font-semibold text-slate-400 dark:text-slate-500">
                      {formatRelativeLastSeen(student.lastSeenAt, nowMs)}
                    </span>
                  )}
                </div>

                {/* Row 2: Key Metrics */}
                <div className="mt-2.5 flex flex-wrap items-center gap-1.5 text-[11px] font-extrabold">
                  <span className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2 py-0.5 text-slate-800 dark:bg-slate-900/80 dark:text-slate-100">
                    <Clock className="h-3 w-3 text-indigo-500" />
                    {formatStudyDurationCompact(student.totalStudySeconds)}
                  </span>

                  <span className="inline-flex items-center gap-1 rounded-lg bg-emerald-50 px-2 py-0.5 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300">
                    <CheckCircle2 className="h-3 w-3" />
                    {student.totalCorrect}
                  </span>

                  <span className="inline-flex items-center gap-1 rounded-lg bg-rose-50 px-2 py-0.5 text-rose-700 dark:bg-rose-950/50 dark:text-rose-300">
                    <XCircle className="h-3 w-3" />
                    {student.totalWrong}
                  </span>

                  {accuracy !== null && (
                    <span className="rounded-lg bg-amber-50 px-1.5 py-0.5 text-[10px] font-black text-amber-700 dark:bg-amber-950/50 dark:text-amber-300">
                      %{accuracy}
                    </span>
                  )}
                </div>

                {/* Row 3: Topics + XP */}
                <div className="mt-1.5 flex items-center justify-between gap-2 text-[11px] font-bold text-slate-500 dark:text-slate-400">
                  <span>
                    {student.completedTopicsCount} konu •{' '}
                    <span className="text-indigo-600 dark:text-indigo-400">
                      {student.xp} XP
                    </span>
                  </span>
                  {student.averageExamScore !== null && (
                    <span className="rounded-md bg-violet-100/80 px-1.5 py-0.5 text-[10px] font-extrabold text-violet-700 dark:bg-violet-950/60 dark:text-violet-300">
                      Yazılı: {student.averageExamScore}
                    </span>
                  )}
                </div>

                {/* Row 4: Current Activity + Detail Cue */}
                <div className="mt-2 flex items-center justify-between gap-2 border-t border-slate-100 pt-1.5 dark:border-slate-700/70">
                  <span className="truncate text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    {student.currentActivity || 'Yazılı Kampında'}
                  </span>
                  <span className="shrink-0 text-[11px] font-extrabold text-indigo-600 transition group-hover:translate-x-0.5 dark:text-indigo-400">
                    Detayı Gör →
                  </span>
                </div>
              </button>
            );
          })
        )}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between gap-2 border-t border-slate-100 bg-slate-50/90 px-3.5 py-2.5 dark:border-slate-800 dark:bg-slate-900">
        <span className="inline-flex items-center gap-1.5 text-[10px] font-bold text-slate-500 dark:text-slate-400">
          {syncMode === 'server' ? (
            <>
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              <span>Canlı Oda Senkronize</span>
            </>
          ) : (
            <>
              <span aria-hidden="true">💾</span>
              <span>Yerel Tarayıcı Kaydı</span>
            </>
          )}
        </span>

        <button
          type="button"
          onClick={() => {
            setMobileOpen(false);
            onOpenSwitchProfile();
          }}
          className="inline-flex items-center gap-1 rounded-lg bg-white px-2.5 py-1 text-[11px] font-extrabold text-indigo-700 ring-1 ring-slate-200 transition hover:bg-indigo-50 dark:bg-slate-800 dark:text-indigo-300 dark:ring-slate-700 dark:hover:bg-slate-700"
        >
          <UserCheck className="h-3 w-3" />
          <span>Profil / İsim Değiştir</span>
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sticky Right-Side Panel */}
      <aside className="hidden shrink-0 lg:block print:hidden">
        {isCollapsed ? (
          <div className="sticky top-[76px]">
            <button
              type="button"
              onClick={onToggleCollapse}
              className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-3.5 py-3 text-xs font-black text-slate-800 shadow-sm transition hover:border-indigo-400 hover:bg-indigo-50/70 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-indigo-500"
            >
              <ChevronLeft className="h-4 w-4 text-indigo-500" />
              <span>🏆 Çalışma Tablosu ({students.length})</span>
            </button>
          </div>
        ) : (
          <div className="sticky top-[76px] max-h-[calc(100vh-92px)] w-80 xl:w-[340px] flex flex-col">
            {renderPanelContent(false)}
          </div>
        )}
      </aside>

      {/* Mobile Floating Trigger Pill */}
      <button
        type="button"
        onClick={() => setMobileOpen(true)}
        className="fixed right-4 bottom-4 z-40 inline-flex items-center gap-2 rounded-full border-b-4 border-indigo-800 bg-gradient-to-r from-indigo-600 to-violet-600 px-4 py-3 text-xs font-black text-white shadow-xl transition hover:brightness-110 active:translate-y-0.5 lg:hidden print:hidden"
      >
        <span>🏆 Kim Çalıştı? ({students.length})</span>
        {activeCount > 0 && (
          <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-300" />
        )}
      </button>

      {/* Mobile Slide-Over Drawer */}
      {mobileOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Kim Ne Kadar Çalışmış?"
          className="fixed inset-0 z-50 flex justify-end bg-slate-950/60 backdrop-blur-sm lg:hidden print:hidden"
          onClick={() => setMobileOpen(false)}
        >
          <div
            className="h-full w-full max-w-sm p-2.5 sm:p-3"
            onClick={(e) => e.stopPropagation()}
          >
            {renderPanelContent(true)}
          </div>
        </div>
      )}
    </>
  );
};
