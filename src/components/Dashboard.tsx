import React from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Flame,
  Sparkles,
  Target,
  Zap,
} from 'lucide-react';
import { SubjectData, SubjectId } from '../types/curriculum';
import { BADGE_DEFINITIONS, useProgress } from '../context/ProgressContext';

export type SubjectTab = 'topics' | 'flashcards' | 'practice' | 'exam';

interface DashboardProps {
  subjects: SubjectData[];
  onSelectSubject: (subjectId: SubjectId, initialTab?: SubjectTab) => void;
  onOpenBlitz: (subjectId?: SubjectId) => void;
  onOpenBadges: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({
  subjects,
  onSelectSubject,
  onOpenBlitz,
  onOpenBadges,
}) => {
  const {
    state,
    rank,
    isObserverMode,
    roomCode,
    dailyMissions,
    getSubjectStats,
    getOverallReadiness,
  } = useProgress();

  const overallReadiness = getOverallReadiness(subjects);
  const completedMissionsCount = dailyMissions.filter((m) => m.completed).length;

  const gaugeRadius = 42;
  const gaugeCirc = 2 * Math.PI * gaugeRadius;
  const gaugeOffset = gaugeCirc * (1 - overallReadiness / 100);

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-6 sm:px-6 sm:py-8">
      {/* Hero Banner */}
      <section className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-indigo-600 via-violet-600 to-fuchsia-600 p-6 text-white shadow-xl shadow-indigo-500/20 sm:p-8">
        <div className="bg-dot-pattern pointer-events-none absolute inset-0 opacity-65" />
        <div className="pointer-events-none absolute -top-20 -right-16 h-64 w-64 rounded-full bg-white/10 blur-2xl" />
        <div className="pointer-events-none absolute -bottom-24 left-1/3 h-64 w-64 rounded-full bg-amber-300/15 blur-2xl" />

        <div className="relative grid grid-cols-1 items-center gap-6 lg:grid-cols-[1fr_auto]">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-xs font-extrabold backdrop-blur-sm">
                <span>{rank.emoji}</span>
                <span>
                  Seviye {rank.level} • {rank.title}
                </span>
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-400/25 px-3 py-1 text-xs font-extrabold text-amber-100 backdrop-blur-sm">
                <Flame className="h-3.5 w-3.5 fill-amber-300 text-amber-300" />
                <span>{state.streakDays} Günlük Seri</span>
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-400/25 px-3 py-1 text-xs font-extrabold text-emerald-100 backdrop-blur-sm">
                <span>🎯 MEB 1. Dönem 2. Yazılı</span>
              </span>
            </div>

            <div>
              <h1 className="font-display text-3xl leading-tight font-bold sm:text-4xl">
                {isObserverMode
                  ? '👀 Takip Modu Aktif!'
                  : `Hoş geldin, ${state.studentName}! ${state.avatarEmoji}`}
              </h1>
              <p className="mt-1.5 max-w-2xl text-sm font-semibold text-indigo-100 sm:text-base">
                {isObserverMode
                  ? `${roomCode} odasındaki öğrencilerin çalışma sürelerini, bitirdikleri konuları ve doğru/yanlışlarını çalışma tablosundan anlık takip edebilir, detaylı rapor için isimlerine tıklayabilirsin.`
                  : '6 temel derste MEB uyumlu konu özetleri, 3D akıl kartları, alıştırma arenası ve gerçek yazılı simülatörü seni bekliyor. Hadi 100\'leri toplayalım!'}
              </p>
            </div>

            {/* XP Bar */}
            <div className="max-w-xl">
              <div className="mb-1.5 flex items-center justify-between text-xs font-extrabold text-indigo-100">
                <span>XP İlerlemesi</span>
                <span>
                  {state.xp} / {rank.nextXp} XP
                </span>
              </div>
              <div className="h-3 overflow-hidden rounded-full bg-black/25 p-0.5">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-amber-300 via-yellow-300 to-emerald-300 transition-all duration-500"
                  style={{ width: `${Math.max(5, rank.progressPercent)}%` }}
                />
              </div>
            </div>

            {/* Quick CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onOpenBlitz()}
                className="btn-tactile inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-amber-400 to-orange-500 px-5 py-3 text-sm font-black text-slate-950 hover:from-amber-300 hover:to-orange-400"
              >
                <Zap className="h-4 w-4 fill-slate-950" />
                <span>60 Saniye Hızlı Bilgi Avı</span>
              </button>

              <button
                type="button"
                onClick={onOpenBadges}
                className="btn-tactile inline-flex items-center gap-2 rounded-2xl bg-white/18 px-5 py-3 text-sm font-extrabold text-white backdrop-blur-sm hover:bg-white/25"
              >
                <Award className="h-4 w-4" />
                <span>
                  Rozetlerim ({state.unlockedBadges.length}/{BADGE_DEFINITIONS.length})
                </span>
              </button>
            </div>
          </div>

          {/* Overall Exam Readiness Circular Gauge */}
          <div className="flex items-center gap-4 rounded-3xl bg-white/15 p-5 backdrop-blur-md lg:flex-col lg:text-center">
            <div className="relative flex h-28 w-28 shrink-0 items-center justify-center">
              <svg className="h-full w-full -rotate-90" viewBox="0 0 100 100">
                <circle
                  cx="50"
                  cy="50"
                  r={gaugeRadius}
                  fill="none"
                  stroke="rgba(255,255,255,0.22)"
                  strokeWidth="9"
                />
                <circle
                  cx="50"
                  cy="50"
                  r={gaugeRadius}
                  fill="none"
                  stroke="#fde047"
                  strokeWidth="9"
                  strokeLinecap="round"
                  strokeDasharray={gaugeCirc}
                  strokeDashoffset={gaugeOffset}
                  className="transition-all duration-700"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="font-display text-2xl font-bold">
                  %{overallReadiness}
                </span>
                <span className="text-[10px] font-extrabold text-indigo-100 uppercase">
                  Hazırlık
                </span>
              </div>
            </div>
            <div>
              <div className="font-display text-base font-bold">
                Yazılı Hazırlık Skorun
              </div>
              <p className="mt-0.5 text-xs font-semibold text-indigo-100">
                Konu, alıştırma ve provalarla %100&apos;e ulaş!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Daily Missions */}
      <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-100 text-lg dark:bg-emerald-950/70">
              🎯
            </span>
            <div>
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                Bugünün Görevleri
              </h2>
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                Görevleri bitir, ekstra XP kap!
              </p>
            </div>
          </div>
          <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-extrabold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
            {completedMissionsCount} / {dailyMissions.length} Tamamlandı
          </span>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          {dailyMissions.map((mission) => {
            const pct = Math.round((mission.current / mission.target) * 100);
            return (
              <div
                key={mission.id}
                className={`rounded-2xl border-2 p-4 transition ${
                  mission.completed
                    ? 'border-emerald-300 bg-emerald-50/70 dark:border-emerald-800 dark:bg-emerald-950/30'
                    : 'border-slate-100 bg-slate-50/80 dark:border-slate-800 dark:bg-slate-800/50'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xl">{mission.emoji}</span>
                    <span className="text-sm font-extrabold text-slate-800 dark:text-slate-100">
                      {mission.title}
                    </span>
                  </div>
                  {mission.completed ? (
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-500" />
                  ) : (
                    <span className="inline-flex shrink-0 items-center gap-0.5 rounded-lg bg-indigo-100 px-2 py-0.5 text-[11px] font-extrabold text-indigo-700 dark:bg-indigo-950/70 dark:text-indigo-300">
                      <Sparkles className="h-3 w-3" />+{mission.xpReward} XP
                    </span>
                  )}
                </div>
                <div className="mt-3 flex items-center gap-2">
                  <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        mission.completed ? 'bg-emerald-500' : 'bg-indigo-500'
                      }`}
                      style={{ width: `${Math.max(pct, 4)}%` }}
                    />
                  </div>
                  <span className="font-mono text-xs font-extrabold text-slate-500 dark:text-slate-400">
                    {mission.current}/{mission.target}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 6 Subjects Grid */}
      <section>
        <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
              📚 Derslerim — 1. Dönem 2. Yazılı
            </h2>
            <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">
              Çalışmak istediğin dersi seç, konuları hızlıca bitirip yazılı provasına gir!
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {subjects.map((subject) => {
            const stats = getSubjectStats(subject);
            const lockedTopicsCount = subject.topics.filter((t) => t.locked).length;
            const topicPct =
              stats.topicsTotal > 0
                ? Math.round((stats.topicsDone / stats.topicsTotal) * 100)
                : 0;

            return (
              <div
                key={subject.id}
                className="group flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-xl dark:border-slate-800 dark:bg-slate-900"
              >
                {/* Colorful Subject Header */}
                <button
                  type="button"
                  onClick={() => onSelectSubject(subject.id, 'topics')}
                  className={`relative bg-gradient-to-br ${subject.gradient} p-5 text-left text-white focus:outline-none`}
                >
                  <div className="bg-dot-pattern pointer-events-none absolute inset-0 opacity-45" />
                  <div className="relative flex items-start justify-between gap-3">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/20 text-3xl shadow-inner backdrop-blur-sm transition-transform duration-200 group-hover:scale-110">
                      {subject.emoji}
                    </div>
                    <span className="rounded-full bg-black/20 px-3 py-1 text-xs font-extrabold backdrop-blur-sm">
                      %{stats.readinessPercent} Hazır
                    </span>
                  </div>
                  <div className="relative mt-4">
                    <h3 className="font-display text-xl font-bold">{subject.name}</h3>
                    <p className="mt-0.5 line-clamp-1 text-xs font-semibold text-white/90">
                      {subject.tagline}
                    </p>
                  </div>
                </button>

                {/* Metrics Body */}
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div className="space-y-3">
                    {/* Topic Progress */}
                    <div>
                      <div className="mb-1 flex items-center justify-between text-xs font-extrabold">
                        <span className="flex items-center gap-1 text-slate-600 dark:text-slate-300">
                          <BookOpen className="h-3.5 w-3.5 text-indigo-500" />
                          Konu Özetleri
                        </span>
                        <span className="text-slate-900 dark:text-white">
                          {stats.topicsDone} / {stats.topicsTotal}
                          {lockedTopicsCount > 0 && (
                            <span className="ml-1 text-[10px] font-bold text-slate-400 dark:text-slate-500">
                              ({lockedTopicsCount} kapalı)
                            </span>
                          )}
                        </span>
                      </div>
                      <div className="h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                        <div
                          className={`h-full rounded-full bg-gradient-to-r ${subject.gradient} transition-all duration-500`}
                          style={{ width: `${Math.max(topicPct, 3)}%` }}
                        />
                      </div>
                    </div>

                    {/* Practice + Best Exam */}
                    <div className="grid grid-cols-2 gap-2.5 pt-1">
                      <div className="rounded-2xl bg-slate-50 px-3 py-2 dark:bg-slate-800/70">
                        <div className="flex items-center gap-1 text-[11px] font-bold text-slate-500 dark:text-slate-400">
                          <Target className="h-3 w-3 text-emerald-500" />
                          Alıştırma
                        </div>
                        <div className="mt-0.5 text-sm font-black text-slate-900 dark:text-white">
                          {stats.practiceSolved > 0
                            ? `%${stats.practiceAccuracy} (${stats.practiceCorrect}/${stats.practiceSolved})`
                            : 'Başlamadı'}
                        </div>
                      </div>

                      <div className="rounded-2xl bg-slate-50 px-3 py-2 dark:bg-slate-800/70">
                        <div className="flex items-center gap-1 text-[11px] font-bold text-slate-500 dark:text-slate-400">
                          <ClipboardCheck className="h-3 w-3 text-amber-500" />
                          En İyi Yazılı
                        </div>
                        <div className="mt-0.5 text-sm font-black text-slate-900 dark:text-white">
                          {stats.bestExamScore !== null
                            ? `${stats.bestExamScore} / 100`
                            : 'Girilmedi'}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Card Actions */}
                  <div className="mt-5 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onSelectSubject(subject.id, 'topics')}
                      className={`btn-tactile flex flex-1 items-center justify-center gap-1.5 rounded-2xl bg-gradient-to-r ${subject.gradient} px-4 py-2.5 text-sm font-extrabold text-white`}
                    >
                      <span>Çalışmaya Başla</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onSelectSubject(subject.id, 'exam')}
                      title="Direkt MEB Yazılı Simülasyonuna Geç"
                      className="btn-tactile rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-xs font-extrabold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                    >
                      📝 Prova
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4-Step Study Recipe Banner */}
      <section className="rounded-3xl border border-indigo-100 bg-gradient-to-r from-indigo-50 via-white to-violet-50 p-6 dark:border-indigo-900/50 dark:from-slate-900 dark:via-slate-900 dark:to-indigo-950/40">
        <h2 className="font-display mb-4 text-lg font-bold text-slate-900 dark:text-white">
          🏆 Yazılıdan 100 Almanın 4 Adımlık Formülü
        </h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              step: '1',
              emoji: '📖',
              title: 'Konuyu Özetle',
              desc: 'Hocanın favori tuzaklarına ve çözümlü örneklere göz at.',
            },
            {
              step: '2',
              emoji: '🃏',
              title: 'Akıl Kartlarını Çevir',
              desc: 'Kavramları 3D kartlarla hafızana kalıcı olarak kazı.',
            },
            {
              step: '3',
              emoji: '🎯',
              title: 'Arenada Isın',
              desc: 'Çoktan seçmeli, boşluk doldurma ve eşleştirme sorularıyla seri yap.',
            },
            {
              step: '4',
              emoji: '📝',
              title: 'MEB Yazılı Provası',
              desc: 'Açık uçlu 100 puanlık sınavı çöz, rubrikle kendi notunu hesapla!',
            },
          ].map((item) => (
            <div
              key={item.step}
              className="flex items-start gap-3 rounded-2xl border border-slate-200/70 bg-white/80 p-3.5 dark:border-slate-800 dark:bg-slate-800/50"
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-indigo-100 text-lg dark:bg-indigo-950/80">
                {item.emoji}
              </div>
              <div>
                <div className="text-xs font-extrabold text-indigo-600 dark:text-indigo-400">
                  ADIM {item.step}
                </div>
                <div className="text-sm font-extrabold text-slate-900 dark:text-white">
                  {item.title}
                </div>
                <p className="mt-0.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
