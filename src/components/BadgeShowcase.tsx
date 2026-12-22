import React from 'react';
import { ArrowLeft, CheckCircle2, Lock, Sparkles, Trophy, Flame, Zap } from 'lucide-react';
import {
  BADGE_DEFINITIONS,
  useProgress,
} from '../context/ProgressContext';

interface BadgeShowcaseProps {
  onBack: () => void;
}

const RANK_LADDER = [
  { level: 1, title: 'Çırak', emoji: '🌱', minXp: 0 },
  { level: 2, title: 'Kaşif', emoji: '🧭', minXp: 100 },
  { level: 3, title: 'Not Avcısı', emoji: '📝', minXp: 250 },
  { level: 4, title: 'Konu Ustası', emoji: '📚', minXp: 450 },
  { level: 5, title: 'Yazılı Avcısı', emoji: '🎯', minXp: 700 },
  { level: 6, title: 'Bilgi Savaşçısı', emoji: '⚡', minXp: 1000 },
  { level: 7, title: 'Sınav Efsanesi', emoji: '🏆', minXp: 1400 },
  { level: 8, title: '7. Sınıf Şampiyonu', emoji: '👑', minXp: 1900 },
];

export const BadgeShowcase: React.FC<BadgeShowcaseProps> = ({ onBack }) => {
  const { state, rank } = useProgress();
  const totalSolved = Object.keys(state.answeredQuestions).length;
  const totalCorrect = Object.values(state.answeredQuestions).filter(
    (a) => a.correct
  ).length;
  const examsDone = Object.keys(state.examBestScores).length;

  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-2 text-sm font-extrabold text-slate-700 shadow-sm transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Ana Üsse Dön</span>
        </button>

        <div className="inline-flex items-center gap-2 rounded-2xl bg-indigo-50 px-4 py-2 text-sm font-extrabold text-indigo-700 dark:bg-indigo-950/70 dark:text-indigo-300">
          <Trophy className="h-4 w-4" />
          <span>
            {state.unlockedBadges.length} / {BADGE_DEFINITIONS.length} Rozet Açıldı
          </span>
        </div>
      </div>

      {/* Hero Trophy Card */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600 p-6 text-white shadow-xl sm:p-8">
        <div className="bg-dot-pattern pointer-events-none absolute inset-0 opacity-60" />
        <div className="relative flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-3xl bg-white/20 text-4xl shadow-inner backdrop-blur-sm">
              {state.avatarEmoji}
            </div>
            <div>
              <div className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-0.5 text-xs font-extrabold">
                <span>{rank.emoji}</span>
                <span>
                  Seviye {rank.level} • {rank.title}
                </span>
              </div>
              <h1 className="font-display mt-1 text-2xl font-bold sm:text-3xl">
                {state.studentName}&apos;in Başarı Vitrini
              </h1>
              <p className="mt-0.5 text-sm font-medium text-indigo-100">
                Her yeni rozet ekstra XP kazandırır ve seni 7. Sınıf Şampiyonu yapar!
              </p>
            </div>
          </div>

          {/* Stats Mini-grid */}
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            <div className="rounded-2xl bg-white/15 px-3.5 py-2.5 backdrop-blur-sm">
              <div className="text-[11px] font-bold text-indigo-100">Toplam XP</div>
              <div className="font-display text-xl font-bold">{state.xp}</div>
            </div>
            <div className="rounded-2xl bg-white/15 px-3.5 py-2.5 backdrop-blur-sm">
              <div className="text-[11px] font-bold text-indigo-100">Doğru Soru</div>
              <div className="font-display text-xl font-bold">
                {totalCorrect}/{totalSolved}
              </div>
            </div>
            <div className="rounded-2xl bg-white/15 px-3.5 py-2.5 backdrop-blur-sm">
              <div className="text-[11px] font-bold text-indigo-100">En İyi Seri</div>
              <div className="font-display flex items-center gap-1 text-xl font-bold">
                <Flame className="h-4 w-4 text-amber-300" />
                {state.bestAnswerStreak}x
              </div>
            </div>
            <div className="rounded-2xl bg-white/15 px-3.5 py-2.5 backdrop-blur-sm">
              <div className="text-[11px] font-bold text-indigo-100">Hızlı Av Rekor</div>
              <div className="font-display flex items-center gap-1 text-xl font-bold">
                <Zap className="h-4 w-4 text-yellow-300" />
                {state.blitzBestScore}
              </div>
            </div>
          </div>
        </div>

        {/* XP Bar */}
        <div className="relative mt-6">
          <div className="mb-1.5 flex items-center justify-between text-xs font-extrabold text-indigo-100">
            <span>Seviye {rank.level} İlerlemesi</span>
            <span>
              {state.xp} / {rank.nextXp} XP ({rank.progressPercent}%)
            </span>
          </div>
          <div className="h-3 overflow-hidden rounded-full bg-black/25">
            <div
              className="h-full rounded-full bg-gradient-to-r from-amber-300 via-yellow-300 to-emerald-300 transition-all duration-500"
              style={{ width: `${Math.max(4, rank.progressPercent)}%` }}
            />
          </div>
        </div>
      </section>

      {/* Badges Grid */}
      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
            🏅 Rozet Koleksiyonu
          </h2>
          <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
            Tamamlanan yazılı provası: {examsDone}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {BADGE_DEFINITIONS.map((badge) => {
            const unlocked = state.unlockedBadges.includes(badge.id);
            return (
              <div
                key={badge.id}
                className={`relative overflow-hidden rounded-3xl border-2 p-5 transition-all ${
                  unlocked
                    ? 'border-indigo-200 bg-white shadow-md dark:border-indigo-800/80 dark:bg-slate-900'
                    : 'border-slate-200/80 bg-slate-50/80 opacity-85 dark:border-slate-800 dark:bg-slate-900/50'
                }`}
              >
                <div className="flex items-start gap-4">
                  <div
                    className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-3xl shadow-sm ${
                      unlocked
                        ? `bg-gradient-to-br ${badge.colorClass} text-white`
                        : 'bg-slate-200 grayscale dark:bg-slate-800'
                    }`}
                  >
                    {badge.emoji}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display truncate text-base font-bold text-slate-900 dark:text-white">
                        {badge.title}
                      </h3>
                      {unlocked ? (
                        <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-[11px] font-extrabold text-emerald-700 dark:bg-emerald-950/70 dark:text-emerald-300">
                          <CheckCircle2 className="h-3 w-3" /> Açık
                        </span>
                      ) : (
                        <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-slate-200 px-2 py-0.5 text-[11px] font-extrabold text-slate-600 dark:bg-slate-800 dark:text-slate-400">
                          <Lock className="h-3 w-3" /> Kilitli
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-xs leading-relaxed font-medium text-slate-600 dark:text-slate-400">
                      {badge.description}
                    </p>
                    <div className="mt-2.5 inline-flex items-center gap-1 rounded-lg bg-indigo-50 px-2 py-0.5 text-[11px] font-extrabold text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300">
                      <Sparkles className="h-3 w-3" />+{badge.xpBonus} XP Ödülü
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Rank Ladder */}
      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <h2 className="font-display mb-4 text-lg font-bold text-slate-900 dark:text-white">
          🪜 Rütbe Basamakları
        </h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {RANK_LADDER.map((tier) => {
            const reached = state.xp >= tier.minXp;
            const isCurrent = rank.level === tier.level;
            return (
              <div
                key={tier.level}
                className={`rounded-2xl border-2 p-3.5 text-center transition ${
                  isCurrent
                    ? 'border-indigo-500 bg-indigo-50 shadow-sm dark:border-indigo-400 dark:bg-indigo-950/50'
                    : reached
                    ? 'border-emerald-200 bg-emerald-50/50 dark:border-emerald-900/60 dark:bg-emerald-950/20'
                    : 'border-slate-200 bg-slate-50/60 opacity-65 dark:border-slate-800 dark:bg-slate-800/40'
                }`}
              >
                <div className="text-2xl">{tier.emoji}</div>
                <div className="mt-1 text-xs font-extrabold text-slate-900 dark:text-white">
                  Sv.{tier.level} • {tier.title}
                </div>
                <div className="mt-0.5 text-[11px] font-bold text-slate-500 dark:text-slate-400">
                  {tier.minXp} XP
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
