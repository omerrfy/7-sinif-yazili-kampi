import React, { useEffect, useState } from 'react';
import { Pause, Play, RotateCcw, Timer, X, Coffee, Flame } from 'lucide-react';
import { useProgress } from '../context/ProgressContext';
import { playClickSound, playTimerDoneSound } from '../utils/sound';

type PomodoroMode = 'focus25' | 'sprint15' | 'break5';

const MODE_CONFIG: Record<
  PomodoroMode,
  { label: string; minutes: number; isFocus: boolean; color: string; ringColor: string }
> = {
  focus25: {
    label: '25 dk Çalış',
    minutes: 25,
    isFocus: true,
    color: 'from-rose-500 to-orange-500',
    ringColor: '#f43f5e',
  },
  sprint15: {
    label: '15 dk Sprint',
    minutes: 15,
    isFocus: true,
    color: 'from-indigo-500 to-violet-600',
    ringColor: '#6366f1',
  },
  break5: {
    label: '5 dk Mola',
    minutes: 5,
    isFocus: false,
    color: 'from-emerald-500 to-teal-500',
    ringColor: '#10b981',
  },
};

function formatTime(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export const PomodoroTimer: React.FC = () => {
  const { state, recordPomodoroCompleted } = useProgress();
  const [expanded, setExpanded] = useState(false);
  const [mode, setMode] = useState<PomodoroMode>('focus25');
  const [secondsLeft, setSecondsLeft] = useState(MODE_CONFIG.focus25.minutes * 60);
  const [isRunning, setIsRunning] = useState(false);

  const currentConfig = MODE_CONFIG[mode];
  const totalSeconds = currentConfig.minutes * 60;
  const progress = Math.max(0, Math.min(1, 1 - secondsLeft / totalSeconds));

  useEffect(() => {
    if (!isRunning) return;
    const interval = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(interval);
          setIsRunning(false);
          playTimerDoneSound(state.soundEnabled);
          if (currentConfig.isFocus) {
            recordPomodoroCompleted();
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(interval);
  }, [isRunning, currentConfig.isFocus, recordPomodoroCompleted, state.soundEnabled]);

  const switchMode = (nextMode: PomodoroMode) => {
    playClickSound(state.soundEnabled);
    setMode(nextMode);
    setIsRunning(false);
    setSecondsLeft(MODE_CONFIG[nextMode].minutes * 60);
  };

  const toggleRun = () => {
    playClickSound(state.soundEnabled);
    if (secondsLeft === 0) {
      setSecondsLeft(totalSeconds);
    }
    setIsRunning((prev) => !prev);
  };

  const resetTimer = () => {
    playClickSound(state.soundEnabled);
    setIsRunning(false);
    setSecondsLeft(totalSeconds);
  };

  const radius = 50;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - progress);

  return (
    <div className="no-print fixed bottom-4 left-4 z-40 sm:bottom-6 sm:left-6">
      {!expanded ? (
        <button
          type="button"
          onClick={() => {
            playClickSound(state.soundEnabled);
            setExpanded(true);
          }}
          aria-label="Pomodoro çalışma sayacını aç"
          className={`btn-tactile flex items-center gap-2 rounded-full bg-gradient-to-r ${currentConfig.color} px-4 py-2.5 text-sm font-extrabold text-white shadow-lg`}
        >
          <span className="text-base leading-none">
            {currentConfig.isFocus ? '🍅' : '☕'}
          </span>
          <span className="font-mono tracking-tight">{formatTime(secondsLeft)}</span>
          {isRunning && (
            <span className="h-2 w-2 animate-ping rounded-full bg-white" />
          )}
        </button>
      ) : (
        <div className="animate-pop-in w-72 rounded-3xl border border-slate-200 bg-white p-4 shadow-2xl dark:border-slate-700 dark:bg-slate-900">
          {/* Header */}
          <div className="mb-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Timer className="h-4 w-4 text-rose-500" />
              <span className="font-display text-sm font-bold text-slate-900 dark:text-white">
                Odak Sayacı
              </span>
            </div>
            <button
              type="button"
              onClick={() => setExpanded(false)}
              aria-label="Sayacı küçült"
              className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Mode Pills */}
          <div className="mb-4 grid grid-cols-3 gap-1 rounded-2xl bg-slate-100 p-1 dark:bg-slate-800">
            {(Object.keys(MODE_CONFIG) as PomodoroMode[]).map((mKey) => (
              <button
                key={mKey}
                type="button"
                onClick={() => switchMode(mKey)}
                className={`rounded-xl px-1.5 py-1.5 text-[11px] font-extrabold transition ${
                  mode === mKey
                    ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-700 dark:text-white'
                    : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
                }`}
              >
                {MODE_CONFIG[mKey].label}
              </button>
            ))}
          </div>

          {/* Ring Countdown */}
          <div className="relative mx-auto mb-4 flex h-32 w-32 items-center justify-center">
            <svg className="h-full w-full -rotate-90" viewBox="0 0 120 120">
              <circle
                cx="60"
                cy="60"
                r={radius}
                fill="none"
                stroke="currentColor"
                strokeWidth="8"
                className="text-slate-100 dark:text-slate-800"
              />
              <circle
                cx="60"
                cy="60"
                r={radius}
                fill="none"
                stroke={currentConfig.ringColor}
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={dashOffset}
                className="transition-all duration-500"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="font-mono text-2xl font-black text-slate-900 dark:text-white">
                {formatTime(secondsLeft)}
              </span>
              <span className="mt-0.5 flex items-center gap-1 text-[11px] font-bold text-slate-500 dark:text-slate-400">
                {currentConfig.isFocus ? (
                  <>
                    <Flame className="h-3 w-3 text-rose-500" /> Odaklan
                  </>
                ) : (
                  <>
                    <Coffee className="h-3 w-3 text-emerald-500" /> Dinlen
                  </>
                )}
              </span>
            </div>
          </div>

          {/* Controls */}
          <div className="mb-3 flex items-center justify-center gap-2">
            <button
              type="button"
              onClick={toggleRun}
              className={`btn-tactile flex flex-1 items-center justify-center gap-1.5 rounded-2xl bg-gradient-to-r ${currentConfig.color} px-4 py-2.5 text-sm font-extrabold text-white`}
            >
              {isRunning ? (
                <>
                  <Pause className="h-4 w-4" /> Duraklat
                </>
              ) : (
                <>
                  <Play className="h-4 w-4" /> {secondsLeft === 0 ? 'Tekrar' : 'Başlat'}
                </>
              )}
            </button>
            <button
              type="button"
              onClick={resetTimer}
              aria-label="Sıfırla"
              className="flex h-10 w-10 items-center justify-center rounded-2xl border border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
          </div>

          {/* Footer info */}
          <div className="flex items-center justify-between rounded-xl bg-slate-50 px-3 py-2 text-[11px] font-bold text-slate-600 dark:bg-slate-800/80 dark:text-slate-300">
            <span>🍅 Tamamlanan: {state.pomodorosCompleted}</span>
            <span className="text-indigo-600 dark:text-indigo-400">+30 XP / seans</span>
          </div>
        </div>
      )}
    </div>
  );
};
