import React, { useState } from 'react';
import {
  Award,
  Flame,
  Home,
  Moon,
  RotateCcw,
  Sun,
  Volume2,
  VolumeX,
  X,
  Zap,
  Check,
  Sparkles,
  Users,
  Eye,
} from 'lucide-react';
import {
  AVATAR_OPTIONS,
  BADGE_DEFINITIONS,
  useProgress,
} from '../context/ProgressContext';

export type ActiveView = 'dashboard' | 'subject' | 'blitz' | 'badges';

interface NavbarProps {
  activeView: ActiveView;
  onNavigate: (view: ActiveView) => void;
  onOpenSwitchProfile: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeView,
  onNavigate,
  onOpenSwitchProfile,
}) => {
  const {
    state,
    rank,
    isObserverMode,
    roomCode,
    toggleTheme,
    toggleSound,
    setStudentProfile,
    resetAllProgress,
  } = useProgress();

  const [profileOpen, setProfileOpen] = useState(false);
  const [nameInput, setNameInput] = useState(state.studentName);
  const [selectedAvatar, setSelectedAvatar] = useState(state.avatarEmoji);
  const [confirmReset, setConfirmReset] = useState(false);

  const openProfile = () => {
    setNameInput(state.studentName);
    setSelectedAvatar(state.avatarEmoji);
    setConfirmReset(false);
    setProfileOpen(true);
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    setStudentProfile(nameInput, selectedAvatar);
    setProfileOpen(false);
  };

  return (
    <>
      <header className="no-print sticky top-0 z-40 border-b border-slate-200/80 bg-white/85 backdrop-blur-md dark:border-slate-800/90 dark:bg-slate-900/85">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-2 px-3 py-2.5 sm:px-6">
          {/* Brand */}
          <button
            type="button"
            onClick={() => onNavigate('dashboard')}
            className="group flex min-w-0 items-center gap-2 text-left focus:outline-none sm:gap-2.5"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 via-violet-500 to-fuchsia-500 text-lg shadow-md shadow-indigo-500/25 transition-transform duration-200 group-hover:scale-105 sm:h-10 sm:w-10 sm:text-xl">
              🚀
            </div>
            <div className="min-w-0 leading-tight">
              <div className="font-display truncate text-sm font-bold tracking-tight text-slate-900 sm:text-lg dark:text-white">
                7. Sınıf Yazılı Kampı
              </div>
              <div className="hidden text-[11px] font-bold tracking-wide text-indigo-600 uppercase sm:block dark:text-indigo-400">
                1. Dönem 2. Yazılı Üssü
              </div>
            </div>
          </button>

          {/* Center Nav */}
          <nav
            aria-label="Ana menü"
            className="hidden items-center gap-1.5 rounded-2xl bg-slate-100/90 p-1 md:flex dark:bg-slate-800/80"
          >
            <button
              type="button"
              onClick={() => onNavigate('dashboard')}
              className={`flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-sm font-bold transition-all ${
                activeView === 'dashboard' || activeView === 'subject'
                  ? 'bg-white text-indigo-600 shadow-sm dark:bg-slate-700 dark:text-indigo-300'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              <Home className="h-4 w-4" />
              <span>Dersler</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('blitz')}
              className={`flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-sm font-bold transition-all ${
                activeView === 'blitz'
                  ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-sm'
                  : 'text-slate-600 hover:text-amber-600 dark:text-slate-300 dark:hover:text-amber-400'
              }`}
            >
              <Zap className="h-4 w-4" />
              <span>60sn Hızlı Av</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('badges')}
              className={`flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-sm font-bold transition-all ${
                activeView === 'badges'
                  ? 'bg-white text-indigo-600 shadow-sm dark:bg-slate-700 dark:text-indigo-300'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              <Award className="h-4 w-4" />
              <span>Rozetler</span>
              <span className="rounded-full bg-indigo-100 px-1.5 py-0.5 text-[11px] font-extrabold text-indigo-700 dark:bg-indigo-900/70 dark:text-indigo-300">
                {state.unlockedBadges.length}/{BADGE_DEFINITIONS.length}
              </span>
            </button>
          </nav>

          {/* Right Status + Controls */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            {isObserverMode ? (
              <button
                type="button"
                onClick={onOpenSwitchProfile}
                title="Takip Modu aktif — profil veya oda değiştirmek için tıkla"
                className="flex h-8 shrink-0 items-center gap-1.5 rounded-xl border border-amber-300 bg-amber-50 px-2.5 text-xs font-extrabold whitespace-nowrap text-amber-800 transition hover:bg-amber-100 sm:h-9 dark:border-amber-700/80 dark:bg-amber-950/50 dark:text-amber-200 dark:hover:bg-amber-900/50"
              >
                <Eye className="h-3.5 w-3.5 shrink-0" />
                <span>Takip Modu</span>
                <span className="hidden rounded-md bg-amber-200/80 px-1.5 py-0.5 font-mono text-[10px] text-amber-900 sm:inline dark:bg-amber-900/80 dark:text-amber-200">
                  {roomCode}
                </span>
              </button>
            ) : (
              <>
                {/* Streak Pill */}
                <div
                  title="Günlük çalışma serin"
                  className="hidden items-center gap-1 rounded-xl border border-orange-200 bg-orange-50 px-2.5 py-1.5 text-xs font-extrabold whitespace-nowrap text-orange-700 sm:flex dark:border-orange-900/60 dark:bg-orange-950/50 dark:text-orange-300"
                >
                  <Flame className="h-3.5 w-3.5 shrink-0 fill-orange-500 text-orange-500" />
                  <span>{state.streakDays} gün</span>
                </div>

                {/* XP Pill */}
                <button
                  type="button"
                  onClick={() => onNavigate('badges')}
                  title={`Seviye ${rank.level} - ${rank.title}`}
                  className="flex shrink-0 items-center gap-1 rounded-xl border border-indigo-200 bg-indigo-50 px-2 py-1.5 text-xs font-extrabold whitespace-nowrap text-indigo-700 transition hover:bg-indigo-100 sm:gap-1.5 sm:px-2.5 dark:border-indigo-800/80 dark:bg-indigo-950/60 dark:text-indigo-300 dark:hover:bg-indigo-900/60"
                >
                  <Sparkles className="h-3.5 w-3.5 shrink-0 text-indigo-500 dark:text-indigo-400" />
                  <span>{state.xp} XP</span>
                  <span className="hidden rounded-md bg-indigo-600 px-1.5 py-0.5 text-[10px] text-white sm:inline">
                    Sv.{rank.level}
                  </span>
                </button>
              </>
            )}

            {/* Sound Toggle */}
            <button
              type="button"
              onClick={toggleSound}
              aria-label={state.soundEnabled ? 'Ses efektlerini kapat' : 'Ses efektlerini aç'}
              title={state.soundEnabled ? 'Ses açık' : 'Ses kapalı'}
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-100 sm:h-9 sm:w-9 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
            >
              {state.soundEnabled ? (
                <Volume2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
              ) : (
                <VolumeX className="h-4 w-4 text-slate-400" />
              )}
            </button>

            {/* Theme Toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={state.theme === 'dark' ? 'Açık moda geç' : 'Karanlık moda geç'}
              title={state.theme === 'dark' ? 'Açık Mod' : 'Karanlık Mod'}
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-100 sm:h-9 sm:w-9 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
            >
              {state.theme === 'dark' ? (
                <Sun className="h-4 w-4 text-amber-400" />
              ) : (
                <Moon className="h-4 w-4 text-indigo-600" />
              )}
            </button>

            {/* Profile Button */}
            {!isObserverMode && (
              <button
                type="button"
                onClick={openProfile}
                title="Profilini düzenle veya profil değiştir"
                className="flex h-8 shrink-0 items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-2 text-xs font-extrabold text-slate-800 transition hover:border-indigo-300 hover:bg-indigo-50/50 sm:h-9 sm:px-2.5 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:border-indigo-600"
              >
                <span className="text-base leading-none">{state.avatarEmoji}</span>
                <span className="hidden max-w-[96px] truncate sm:inline">
                  {state.studentName}
                </span>
              </button>
            )}
          </div>
        </div>

        {/* Mobile Secondary Nav */}
        <div className="flex items-center justify-around border-t border-slate-100 bg-slate-50/80 px-2 py-1.5 md:hidden dark:border-slate-800 dark:bg-slate-900/90">
          <button
            type="button"
            onClick={() => onNavigate('dashboard')}
            className={`flex items-center gap-1 rounded-lg px-3 py-1 text-xs font-bold ${
              activeView === 'dashboard' || activeView === 'subject'
                ? 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/60 dark:text-indigo-300'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            <Home className="h-3.5 w-3.5" />
            <span>Dersler</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('blitz')}
            className={`flex items-center gap-1 rounded-lg px-3 py-1 text-xs font-bold ${
              activeView === 'blitz'
                ? 'bg-amber-500 text-white'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            <Zap className="h-3.5 w-3.5" />
            <span>60sn Hızlı Av</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('badges')}
            className={`flex items-center gap-1 rounded-lg px-3 py-1 text-xs font-bold ${
              activeView === 'badges'
                ? 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/60 dark:text-indigo-300'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            <Award className="h-3.5 w-3.5" />
            <span>
              Rozetler ({state.unlockedBadges.length}/{BADGE_DEFINITIONS.length})
            </span>
          </button>
        </div>
      </header>

      {/* Profile Edit Modal */}
      {profileOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
          onClick={() => setProfileOpen(false)}
        >
          <div
            className="animate-pop-in w-full max-w-md rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-700 dark:bg-slate-900"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                Öğrenci Profilin
              </h2>
              <button
                type="button"
                onClick={() => setProfileOpen(false)}
                aria-label="Kapat"
                className="rounded-xl p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSaveProfile} className="space-y-5">
              <div>
                <label
                  htmlFor="student-name-input"
                  className="mb-1.5 block text-xs font-extrabold tracking-wide text-slate-500 uppercase dark:text-slate-400"
                >
                  Adın veya Lakabın
                </label>
                <input
                  id="student-name-input"
                  type="text"
                  maxLength={24}
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  placeholder="Örn: Deniz, Efe, Şampiyon..."
                  className="w-full rounded-2xl border-2 border-slate-200 bg-slate-50 px-4 py-2.5 text-base font-bold text-slate-900 placeholder:text-slate-400 outline-none focus:border-indigo-500 focus:bg-white dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-indigo-400 dark:focus:bg-slate-900"
                />
              </div>

              <div>
                <span className="mb-2 block text-xs font-extrabold tracking-wide text-slate-500 uppercase dark:text-slate-400">
                  Avatarını Seç
                </span>
                <div className="grid grid-cols-6 gap-2">
                  {AVATAR_OPTIONS.map((emoji) => (
                    <button
                      key={emoji}
                      type="button"
                      onClick={() => setSelectedAvatar(emoji)}
                      className={`flex h-11 items-center justify-center rounded-2xl border-2 text-2xl transition ${
                        selectedAvatar === emoji
                          ? 'scale-105 border-indigo-500 bg-indigo-50 shadow-sm dark:border-indigo-400 dark:bg-indigo-950/70'
                          : 'border-slate-200 bg-slate-50 hover:border-slate-300 dark:border-slate-700 dark:bg-slate-800'
                      }`}
                    >
                      {emoji}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between rounded-2xl bg-slate-50 p-3.5 text-xs dark:bg-slate-800/80">
                <div>
                  <div className="font-extrabold text-slate-700 dark:text-slate-200">
                    {rank.emoji} Seviye {rank.level} • {rank.title}
                  </div>
                  <div className="text-slate-500 dark:text-slate-400">
                    Oda: <strong className="font-mono text-indigo-600 dark:text-indigo-400">{roomCode}</strong> • {state.xp} XP
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setProfileOpen(false);
                    onOpenSwitchProfile();
                  }}
                  className="inline-flex items-center gap-1 rounded-xl border border-indigo-200 bg-indigo-50 px-2.5 py-1.5 text-[11px] font-extrabold text-indigo-700 hover:bg-indigo-100 dark:border-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-300"
                >
                  <Users className="h-3.5 w-3.5" />
                  <span>Profil / Oda Değiştir</span>
                </button>
              </div>

              <div className="flex items-center justify-between gap-3 pt-1">
                {!confirmReset ? (
                  <button
                    type="button"
                    onClick={() => setConfirmReset(true)}
                    className="flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold text-rose-600 hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-950/50"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>İlerlemeyi Sıfırla</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      resetAllProgress();
                      setConfirmReset(false);
                      setProfileOpen(false);
                    }}
                    className="rounded-xl bg-rose-600 px-3 py-2 text-xs font-extrabold text-white hover:bg-rose-700"
                  >
                    Eminim, Sıfırla!
                  </button>
                )}

                <button
                  type="submit"
                  className="btn-tactile flex items-center gap-1.5 rounded-2xl bg-indigo-600 px-5 py-2.5 text-sm font-extrabold text-white hover:bg-indigo-700"
                >
                  <Check className="h-4 w-4" />
                  <span>Kaydet</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};
