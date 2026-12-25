import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { SubjectData, SubjectId } from '../types/curriculum';
import {
  StudentRecord,
  StudyActivityEvent,
  SubjectProgressSummary,
} from '../types/leaderboard';
import { SUBJECTS } from '../data';
import {
  playClickSound,
  playCorrectSound,
  playSuccessFanfare,
  playWrongSound,
} from '../utils/sound';
import {
  DEFAULT_ROOM_CODE,
  beaconSyncStudentRecord,
  fetchLeaderboard,
  getRoomCodeFromUrl,
  normalizeRoomCode,
  readLocalRoomRecords,
  syncRoomCodeToUrl,
  syncStudentRecord,
} from '../utils/syncClient';

const LEGACY_STORAGE_KEY = 'yazili-kampi-7-progress-v1';
const SESSION_STORAGE_KEY = 'yazili-kampi-7-session-v2';
const PROFILES_STORAGE_KEY = 'yazili-kampi-7-profiles-v2';

const ALL_SUBJECT_IDS: SubjectId[] = [
  'turkce',
  'matematik',
  'fen',
  'sosyal',
  'ingilizce',
  'din',
];

export interface RankInfo {
  level: number;
  title: string;
  emoji: string;
  minXp: number;
  nextXp: number;
  progressPercent: number;
}

export interface BadgeDefinition {
  id: string;
  title: string;
  description: string;
  emoji: string;
  xpBonus: number;
  colorClass: string;
}

export interface DailyMission {
  id: string;
  title: string;
  emoji: string;
  current: number;
  target: number;
  xpReward: number;
  completed: boolean;
}

export interface ToastNotification {
  id: string;
  title: string;
  subtitle: string;
  emoji: string;
  variant: 'badge' | 'level' | 'mission' | 'xp';
}

export interface ExamAttemptRecord {
  scenarioId: string;
  subjectId: SubjectId;
  score: number;
  date: string;
}

export interface AnsweredQuestionRecord {
  correct: boolean;
  attempts: number;
  subjectId: SubjectId;
}

interface DailyStats {
  topicsCompleted: number;
  questionsSolved: number;
  flashcardsMastered: number;
  examsCompleted: number;
  blitzPlayed: number;
}

interface PersistedState {
  // Multi-profile & Room session
  hasOnboarded: boolean;
  isObserverMode: boolean;
  studentId: string | null;
  roomCode: string;
  joinedAt: string;
  currentActivity: string;

  // Profile & preferences
  studentName: string;
  avatarEmoji: string;
  xp: number;
  theme: 'light' | 'dark';
  soundEnabled: boolean;
  streakDays: number;
  lastActiveDate: string;

  // Study time & accurate per-subject tracking
  totalStudySeconds: number;
  studySecondsBySubject: Record<SubjectId, number>;
  subjectCorrect: Record<SubjectId, number>;
  subjectWrong: Record<SubjectId, number>;
  recentActivities: StudyActivityEvent[];

  // Curriculum & gamification progress
  completedTopics: string[];
  masteredFlashcards: string[];
  reviewFlashcards: string[];
  answeredQuestions: Record<string, AnsweredQuestionRecord>;
  currentAnswerStreak: number;
  bestAnswerStreak: number;
  examBestScores: Record<string, number>;
  examHistory: ExamAttemptRecord[];
  blitzBestScore: number;
  blitzGamesPlayed: number;
  pomodorosCompleted: number;
  unlockedBadges: string[];
  dailyMissionDate: string;
  dailyStats: DailyStats;
  claimedDailyMissions: string[];
}

interface SavedSessionMeta {
  hasOnboarded: boolean;
  isObserverMode: boolean;
  studentId: string | null;
  roomCode: string;
  profileKey: string | null;
  theme: 'light' | 'dark';
  soundEnabled: boolean;
}

export const AVATAR_OPTIONS = [
  '🦊',
  '🦁',
  '🐼',
  '🚀',
  '⚡',
  '🦉',
  '🐯',
  '🦄',
  '🎮',
  '🧠',
  '🌟',
  '🐱',
];

const RANK_TIERS: Array<{ level: number; title: string; emoji: string; minXp: number }> = [
  { level: 1, title: 'Çırak', emoji: '🌱', minXp: 0 },
  { level: 2, title: 'Kaşif', emoji: '🧭', minXp: 100 },
  { level: 3, title: 'Not Avcısı', emoji: '📝', minXp: 250 },
  { level: 4, title: 'Konu Ustası', emoji: '📚', minXp: 450 },
  { level: 5, title: 'Yazılı Avcısı', emoji: '🎯', minXp: 700 },
  { level: 6, title: 'Bilgi Savaşçısı', emoji: '⚡', minXp: 1000 },
  { level: 7, title: 'Sınav Efsanesi', emoji: '🏆', minXp: 1400 },
  { level: 8, title: '7. Sınıf Şampiyonu', emoji: '👑', minXp: 1900 },
];

export const BADGE_DEFINITIONS: BadgeDefinition[] = [
  {
    id: 'ilk-adim',
    title: 'İlk Adım',
    description: 'İlk konu özetini tamamla veya ilk soruyu doğru çöz.',
    emoji: '🚀',
    xpBonus: 20,
    colorClass: 'from-sky-400 to-indigo-500',
  },
  {
    id: 'kart-ustasi',
    title: 'Kart Ustası',
    description: '10 farklı akıl kartını "Biliyorum" olarak işaretle.',
    emoji: '🃏',
    xpBonus: 30,
    colorClass: 'from-violet-400 to-fuchsia-500',
  },
  {
    id: 'tam-puan',
    title: '100 Tam Puan',
    description: 'Bir yazılı simülasyonundan 100 tam puan al.',
    emoji: '💯',
    xpBonus: 50,
    colorClass: 'from-amber-400 to-orange-500',
  },
  {
    id: 'seri-5',
    title: 'Durdurulamaz 5x',
    description: 'Üst üste 5 alıştırma sorusunu hatasız çöz.',
    emoji: '🔥',
    xpBonus: 30,
    colorClass: 'from-rose-500 to-orange-500',
  },
  {
    id: 'sayisal-dehasi',
    title: 'Sayısal Dehası',
    description: 'Matematik ve Fen Bilimleri derslerinden toplam 10 soruyu doğru çöz.',
    emoji: '🧮',
    xpBonus: 40,
    colorClass: 'from-indigo-500 to-emerald-500',
  },
  {
    id: 'sozel-yildizi',
    title: 'Sözel Yıldızı',
    description: 'Türkçe ve Sosyal Bilgiler derslerinden toplam 10 soruyu doğru çöz.',
    emoji: '📖',
    xpBonus: 40,
    colorClass: 'from-rose-500 to-amber-500',
  },
  {
    id: 'dunya-vatandasi',
    title: 'Dünya Vatandaşı',
    description: 'İngilizce ve Din Kültürü derslerinden toplam 8 soruyu doğru çöz.',
    emoji: '🌍',
    xpBonus: 35,
    colorClass: 'from-cyan-500 to-teal-500',
  },
  {
    id: 'hizli-refleks',
    title: 'Hızlı Refleks',
    description: '60 Saniye Hızlı Bilgi Avı oyununda 60+ puan topla.',
    emoji: '⚡',
    xpBonus: 35,
    colorClass: 'from-yellow-400 to-amber-500',
  },
  {
    id: 'gece-kusu',
    title: 'Gece Kuşu',
    description: 'Karanlık Mod ile çalış veya 20:00 sonrası derse gir.',
    emoji: '🦉',
    xpBonus: 15,
    colorClass: 'from-slate-600 to-indigo-700',
  },
  {
    id: 'odak-ustasi',
    title: 'Odak Ustası',
    description: 'Bir Pomodoro çalışma seansını kesintisiz tamamla.',
    emoji: '🍅',
    xpBonus: 25,
    colorClass: 'from-red-500 to-rose-600',
  },
  {
    id: 'yazili-fatihi',
    title: 'Yazılı Fatihi',
    description: '3 farklı yazılı provasını 70 puan ve üzerinde tamamla.',
    emoji: '🎓',
    xpBonus: 60,
    colorClass: 'from-emerald-500 to-cyan-600',
  },
];

function createEmptySubjectCounters(): Record<SubjectId, number> {
  return {
    turkce: 0,
    matematik: 0,
    fen: 0,
    sosyal: 0,
    ingilizce: 0,
    din: 0,
  };
}

function normalizeNameKey(name: string): string {
  return name.trim().toLocaleLowerCase('tr-TR').replace(/\s+/g, ' ');
}

function makeProfileKey(roomCode: string, name: string): string {
  return `${normalizeRoomCode(roomCode)}::${normalizeNameKey(name)}`;
}

function generateStudentId(name: string): string {
  const slug = name
    .replace(/[çÇ]/g, 'c')
    .replace(/[ğĞ]/g, 'g')
    .replace(/[ıİ]/g, 'i')
    .replace(/[öÖ]/g, 'o')
    .replace(/[şŞ]/g, 's')
    .replace(/[üÜ]/g, 'u')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 12);
  const rand = Math.random().toString(36).slice(2, 7);
  return `stu-${slug || 'ogrenci'}-${Date.now().toString(36).slice(-4)}${rand}`;
}

function getTodayKey(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getDaysDiff(dateStrA: string, dateStrB: string): number {
  if (!dateStrA || !dateStrB) return 99;
  const a = new Date(`${dateStrA}T00:00:00`);
  const b = new Date(`${dateStrB}T00:00:00`);
  return Math.round((b.getTime() - a.getTime()) / (1000 * 60 * 60 * 24));
}

export function getRankInfo(xp: number): RankInfo {
  let current = RANK_TIERS[0];
  let nextMin = RANK_TIERS[1].minXp;

  for (let i = 0; i < RANK_TIERS.length; i++) {
    if (xp >= RANK_TIERS[i].minXp) {
      current = RANK_TIERS[i];
      if (i < RANK_TIERS.length - 1) {
        nextMin = RANK_TIERS[i + 1].minXp;
      } else {
        const extraLevels = Math.floor((xp - current.minXp) / 500);
        const level = current.level + extraLevels;
        const floorXp = current.minXp + extraLevels * 500;
        const ceilXp = floorXp + 500;
        return {
          level,
          title: current.title,
          emoji: current.emoji,
          minXp: floorXp,
          nextXp: ceilXp,
          progressPercent: Math.min(100, Math.round(((xp - floorXp) / 500) * 100)),
        };
      }
    }
  }

  const span = Math.max(1, nextMin - current.minXp);
  const progressPercent = Math.min(100, Math.round(((xp - current.minXp) / span) * 100));

  return {
    level: current.level,
    title: current.title,
    emoji: current.emoji,
    minXp: current.minXp,
    nextXp: nextMin,
    progressPercent,
  };
}

function createInitialState(roomCode?: string): PersistedState {
  const today = getTodayKey();
  const nowIso = new Date().toISOString();
  return {
    hasOnboarded: false,
    isObserverMode: false,
    studentId: null,
    roomCode: normalizeRoomCode(roomCode ?? getRoomCodeFromUrl() ?? DEFAULT_ROOM_CODE),
    joinedAt: nowIso,
    currentActivity: 'Ana Üs • Ders Seçimi',
    studentName: 'Şampiyon',
    avatarEmoji: '🦊',
    xp: 0,
    theme: 'light',
    soundEnabled: true,
    streakDays: 1,
    lastActiveDate: today,
    totalStudySeconds: 0,
    studySecondsBySubject: createEmptySubjectCounters(),
    subjectCorrect: createEmptySubjectCounters(),
    subjectWrong: createEmptySubjectCounters(),
    recentActivities: [],
    completedTopics: [],
    masteredFlashcards: [],
    reviewFlashcards: [],
    answeredQuestions: {},
    currentAnswerStreak: 0,
    bestAnswerStreak: 0,
    examBestScores: {},
    examHistory: [],
    blitzBestScore: 0,
    blitzGamesPlayed: 0,
    pomodorosCompleted: 0,
    unlockedBadges: [],
    dailyMissionDate: today,
    dailyStats: {
      topicsCompleted: 0,
      questionsSolved: 0,
      flashcardsMastered: 0,
      examsCompleted: 0,
      blitzPlayed: 0,
    },
    claimedDailyMissions: [],
  };
}

function readSavedProfilesMap(): Record<string, Partial<PersistedState>> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(PROFILES_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object'
      ? (parsed as Record<string, Partial<PersistedState>>)
      : {};
  } catch {
    return {};
  }
}

function writeSavedProfile(profileKey: string, state: PersistedState): void {
  if (typeof window === 'undefined') return;
  try {
    const map = readSavedProfilesMap();
    map[profileKey] = state;
    window.localStorage.setItem(PROFILES_STORAGE_KEY, JSON.stringify(map));
  } catch {
    // Ignore storage quota errors
  }
}

function writeSessionMeta(meta: SavedSessionMeta): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(meta));
  } catch {
    // Ignore storage quota errors
  }
}

function hydrateDailyAndStreak(raw: Partial<PersistedState>, fallback: PersistedState): PersistedState {
  const today = getTodayKey();
  let streakDays = raw.streakDays ?? 1;
  const lastActive = raw.lastActiveDate ?? today;
  const diff = getDaysDiff(lastActive, today);
  if (diff === 1) {
    streakDays = streakDays + 1;
  } else if (diff > 1) {
    streakDays = 1;
  }

  const sameDay = raw.dailyMissionDate === today;

  return {
    ...fallback,
    ...raw,
    studySecondsBySubject: {
      ...createEmptySubjectCounters(),
      ...(raw.studySecondsBySubject ?? {}),
    },
    subjectCorrect: {
      ...createEmptySubjectCounters(),
      ...(raw.subjectCorrect ?? {}),
    },
    subjectWrong: {
      ...createEmptySubjectCounters(),
      ...(raw.subjectWrong ?? {}),
    },
    recentActivities: Array.isArray(raw.recentActivities)
      ? raw.recentActivities.slice(0, 30)
      : [],
    streakDays,
    lastActiveDate: today,
    dailyMissionDate: today,
    dailyStats:
      sameDay && raw.dailyStats ? raw.dailyStats : fallback.dailyStats,
    claimedDailyMissions:
      sameDay && raw.claimedDailyMissions ? raw.claimedDailyMissions : [],
  };
}

function loadState(): PersistedState {
  const urlRoom = getRoomCodeFromUrl();
  const fallback = createInitialState(urlRoom ?? DEFAULT_ROOM_CODE);
  if (typeof window === 'undefined') return fallback;

  try {
    const rawSession = window.localStorage.getItem(SESSION_STORAGE_KEY);
    if (!rawSession) {
      // Fresh v2 visit: inherit theme/sound from legacy v1 if present,
      // but keep hasOnboarded = false so first visit ALWAYS opens OnboardingModal!
      const rawLegacy = window.localStorage.getItem(LEGACY_STORAGE_KEY);
      if (rawLegacy) {
        const legacy = JSON.parse(rawLegacy) as Partial<PersistedState>;
        return {
          ...fallback,
          theme: legacy.theme === 'dark' ? 'dark' : 'light',
          soundEnabled: legacy.soundEnabled ?? true,
        };
      }
      return fallback;
    }

    const session = JSON.parse(rawSession) as Partial<SavedSessionMeta>;
    const effectiveRoom = normalizeRoomCode(
      urlRoom ?? session.roomCode ?? DEFAULT_ROOM_CODE
    );

    if (!session.hasOnboarded) {
      return {
        ...fallback,
        roomCode: effectiveRoom,
        theme: session.theme === 'dark' ? 'dark' : 'light',
        soundEnabled: session.soundEnabled ?? true,
      };
    }

    if (session.isObserverMode) {
      return {
        ...fallback,
        hasOnboarded: true,
        isObserverMode: true,
        studentId: null,
        roomCode: effectiveRoom,
        theme: session.theme === 'dark' ? 'dark' : 'light',
        soundEnabled: session.soundEnabled ?? true,
        currentActivity: 'Takip Modu',
      };
    }

    const profiles = readSavedProfilesMap();
    const storedProfile = session.profileKey ? profiles[session.profileKey] : undefined;
    if (storedProfile) {
      const hydrated = hydrateDailyAndStreak(storedProfile, fallback);
      return {
        ...hydrated,
        hasOnboarded: true,
        isObserverMode: false,
        roomCode: effectiveRoom,
        theme: session.theme === 'dark' ? 'dark' : hydrated.theme,
        soundEnabled: session.soundEnabled ?? hydrated.soundEnabled,
      };
    }

    return {
      ...fallback,
      roomCode: effectiveRoom,
      theme: session.theme === 'dark' ? 'dark' : 'light',
      soundEnabled: session.soundEnabled ?? true,
    };
  } catch {
    return fallback;
  }
}

function hydrateFromServerRecord(
  record: StudentRecord,
  fallback: PersistedState,
  name: string,
  avatar: string,
  roomCode: string
): PersistedState {
  const studySecondsBySubject = createEmptySubjectCounters();
  const subjectCorrect = createEmptySubjectCounters();
  const subjectWrong = createEmptySubjectCounters();
  const completedTopics: string[] = [];
  const examBestScores: Record<string, number> = {};

  for (const sid of ALL_SUBJECT_IDS) {
    const sub = record.bySubject?.[sid];
    if (sub) {
      studySecondsBySubject[sid] = Math.max(0, Number(sub.studySeconds) || 0);
      subjectCorrect[sid] = Math.max(0, Number(sub.correctCount) || 0);
      subjectWrong[sid] = Math.max(0, Number(sub.wrongCount) || 0);
      if (Array.isArray(sub.completedTopicIds)) {
        for (const tid of sub.completedTopicIds) {
          if (!completedTopics.includes(tid)) completedTopics.push(tid);
        }
      }
      if (sub.examScores && typeof sub.examScores === 'object') {
        for (const [scId, score] of Object.entries(sub.examScores)) {
          if (typeof score === 'number') examBestScores[scId] = score;
        }
      }
    }
  }

  return {
    ...fallback,
    hasOnboarded: true,
    isObserverMode: false,
    studentId: record.studentId,
    roomCode,
    studentName: name,
    avatarEmoji: avatar,
    xp: Math.max(0, Number(record.xp) || 0),
    streakDays: Math.max(1, Number(record.streakDays) || 1),
    totalStudySeconds: Math.max(0, Number(record.totalStudySeconds) || 0),
    studySecondsBySubject,
    subjectCorrect,
    subjectWrong,
    completedTopics,
    examBestScores,
    recentActivities: Array.isArray(record.recentActivities)
      ? record.recentActivities.slice(0, 30)
      : [],
    joinedAt: record.joinedAt || fallback.joinedAt,
  };
}

function buildStudentRecord(state: PersistedState): StudentRecord | null {
  if (!state.hasOnboarded || state.isObserverMode || !state.studentId) {
    return null;
  }

  const rank = getRankInfo(state.xp);
  const bySubject = {} as Record<SubjectId, SubjectProgressSummary>;

  let totalCorrect = 0;
  let totalWrong = 0;
  let completedTopicsCount = 0;
  const allExamScores: number[] = [];

  for (const subject of SUBJECTS) {
    const sid = subject.id;
    const correctCount = state.subjectCorrect[sid] ?? 0;
    const wrongCount = state.subjectWrong[sid] ?? 0;
    totalCorrect += correctCount;
    totalWrong += wrongCount;

    const unlockedTopics = subject.topics.filter((t) => !t.locked);
    const completedTopicIds = unlockedTopics
      .map((t) => t.id)
      .filter((id) => state.completedTopics.includes(id));
    completedTopicsCount += completedTopicIds.length;

    const examScores: Record<string, number> = {};
    for (const sc of subject.examScenarios) {
      const score = state.examBestScores[sc.id];
      if (typeof score === 'number') {
        examScores[sc.id] = score;
        allExamScores.push(score);
      }
    }

    const subjectFlashcardIds = new Set(
      unlockedTopics.flatMap((t) => t.flashcards.map((c) => c.id))
    );
    const flashcardsMastered = state.masteredFlashcards.filter((id) =>
      subjectFlashcardIds.has(id)
    ).length;

    bySubject[sid] = {
      studySeconds: state.studySecondsBySubject[sid] ?? 0,
      correctCount,
      wrongCount,
      completedTopicIds,
      examScores,
      flashcardsMastered,
    };
  }

  const averageExamScore =
    allExamScores.length > 0
      ? Math.round(
          allExamScores.reduce((sum, val) => sum + val, 0) / allExamScores.length
        )
      : null;

  return {
    studentId: state.studentId,
    name: state.studentName,
    avatar: state.avatarEmoji,
    roomCode: normalizeRoomCode(state.roomCode),
    xp: state.xp,
    level: rank.level,
    rankTitle: rank.title,
    streakDays: state.streakDays,
    totalStudySeconds: state.totalStudySeconds,
    totalCorrect,
    totalWrong,
    completedTopicsCount,
    examsCompletedCount: allExamScores.length,
    averageExamScore,
    bySubject,
    recentActivities: state.recentActivities.slice(0, 30),
    currentActivity: state.currentActivity || 'Ana Üs • Ders Seçimi',
    lastSeenAt: new Date().toISOString(),
    joinedAt: state.joinedAt,
  };
}

function computeDailyMissions(stats: DailyStats): DailyMission[] {
  return [
    {
      id: 'daily-topic',
      title: '1 Konu Özeti Bitir',
      emoji: '📖',
      current: Math.min(1, stats.topicsCompleted),
      target: 1,
      xpReward: 25,
      completed: stats.topicsCompleted >= 1,
    },
    {
      id: 'daily-questions',
      title: '5 Alıştırma Sorusu Çöz',
      emoji: '🎯',
      current: Math.min(5, stats.questionsSolved),
      target: 5,
      xpReward: 35,
      completed: stats.questionsSolved >= 5,
    },
    {
      id: 'daily-exam',
      title: '1 Yazılı Provası veya Hızlı Av Bitir',
      emoji: '📝',
      current: Math.min(1, stats.examsCompleted + stats.blitzPlayed),
      target: 1,
      xpReward: 40,
      completed: stats.examsCompleted + stats.blitzPlayed >= 1,
    },
  ];
}

function appendActivity(
  existing: StudyActivityEvent[],
  event: Omit<StudyActivityEvent, 'id' | 'timestamp'>
): StudyActivityEvent[] {
  const item: StudyActivityEvent = {
    ...event,
    id: `act-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
    timestamp: new Date().toISOString(),
  };
  return [item, ...existing].slice(0, 30);
}

function findTopicContext(topicId: string) {
  for (const subject of SUBJECTS) {
    const topic = subject.topics.find((t) => t.id === topicId);
    if (topic) return { subject, topic };
  }
  return null;
}

function findFlashcardContext(cardId: string) {
  for (const subject of SUBJECTS) {
    for (const topic of subject.topics) {
      const card = topic.flashcards.find((c) => c.id === cardId);
      if (card) return { subject, topic, card };
    }
  }
  return null;
}

function findSubjectById(subjectId: SubjectId): SubjectData | undefined {
  return SUBJECTS.find((s) => s.id === subjectId);
}

interface ProgressContextValue {
  state: PersistedState;
  rank: RankInfo;
  dailyMissions: DailyMission[];
  toasts: ToastNotification[];
  hasOnboarded: boolean;
  isObserverMode: boolean;
  studentId: string | null;
  roomCode: string;
  leaderboard: StudentRecord[];
  syncMode: 'server' | 'local';
  isRefreshingLeaderboard: boolean;
  dismissToast: (id: string) => void;
  joinAsStudent: (name: string, avatar: string, roomCode: string) => void;
  joinAsObserver: (roomCode: string) => void;
  setRoomCode: (code: string) => void;
  refreshLeaderboard: () => Promise<void>;
  setActiveStudyContext: (subjectId: SubjectId | 'all', label: string) => void;
  setStudentProfile: (name: string, avatarEmoji: string) => void;
  toggleTheme: () => void;
  toggleSound: () => void;
  toggleTopicCompleted: (topicId: string) => void;
  markFlashcard: (cardId: string, status: 'mastered' | 'review') => void;
  recordPracticeAnswer: (
    subjectId: SubjectId,
    questionId: string,
    isCorrect: boolean,
    xpEarned: number
  ) => void;
  recordExamCompleted: (
    subjectId: SubjectId,
    scenarioId: string,
    score: number,
    xpEarned: number
  ) => void;
  recordBlitzAnswer: (subjectId: SubjectId, isCorrect: boolean) => void;
  recordBlitzCompleted: (
    score: number,
    xpEarned: number,
    subjectId?: SubjectId | 'all'
  ) => void;
  recordPomodoroCompleted: () => void;
  getSubjectStats: (subject: SubjectData) => {
    topicsDone: number;
    topicsTotal: number;
    practiceSolved: number;
    practiceCorrect: number;
    practiceAccuracy: number;
    bestExamScore: number | null;
    readinessPercent: number;
  };
  getOverallReadiness: (subjects: SubjectData[]) => number;
  resetAllProgress: () => void;
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

export const ProgressProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<PersistedState>(() => loadState());
  const stateRef = useRef<PersistedState>(state);
  stateRef.current = state;

  const [toasts, setToasts] = useState<ToastNotification[]>([]);
  const [rawLeaderboard, setRawLeaderboard] = useState<StudentRecord[]>(() =>
    readLocalRoomRecords(state.roomCode)
  );
  const [syncMode, setSyncMode] = useState<'server' | 'local'>('local');
  const [isRefreshingLeaderboard, setIsRefreshingLeaderboard] = useState(false);

  const activeSubjectRef = useRef<SubjectId | 'all'>('all');
  const lastInteractionRef = useRef<number>(Date.now());
  const syncTimerRef = useRef<number | null>(null);

  const pushToast = useCallback((toast: Omit<ToastNotification, 'id'>) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev.slice(-3), { ...toast, id }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id));
    }, 4400);
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  // Persist current profile & session metadata
  const persistStateNow = useCallback((next: PersistedState) => {
    const profileKey =
      next.hasOnboarded && !next.isObserverMode && next.studentId
        ? makeProfileKey(next.roomCode, next.studentName)
        : null;

    if (profileKey) {
      writeSavedProfile(profileKey, next);
    }

    writeSessionMeta({
      hasOnboarded: next.hasOnboarded,
      isObserverMode: next.isObserverMode,
      studentId: next.studentId,
      roomCode: normalizeRoomCode(next.roomCode),
      profileKey,
      theme: next.theme,
      soundEnabled: next.soundEnabled,
    });
  }, []);

  // Sync dark mode class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (state.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [state.theme]);

  // Persist whenever state changes
  useEffect(() => {
    persistStateNow(state);
  }, [state, persistStateNow]);

  // Immediate sync helper
  const syncNow = useCallback(async (overrideState?: PersistedState) => {
    const target = overrideState ?? stateRef.current;
    const record = buildStudentRecord(target);
    if (!record) return;
    const result = await syncStudentRecord(record);
    setSyncMode(result.mode);
    if (normalizeRoomCode(stateRef.current.roomCode) === record.roomCode) {
      setRawLeaderboard(result.students);
    }
  }, []);

  // Debounced sync helper for rapid study interactions
  const scheduleSync = useCallback(
    (delayMs = 800) => {
      if (syncTimerRef.current !== null) {
        window.clearTimeout(syncTimerRef.current);
      }
      syncTimerRef.current = window.setTimeout(() => {
        syncTimerRef.current = null;
        void syncNow();
      }, delayMs);
    },
    [syncNow]
  );

  // Fetch room leaderboard manually or on poll
  const refreshLeaderboard = useCallback(async (targetRoom?: string) => {
    const room = normalizeRoomCode(targetRoom ?? stateRef.current.roomCode);
    setIsRefreshingLeaderboard(true);
    try {
      const result = await fetchLeaderboard(room);
      if (normalizeRoomCode(stateRef.current.roomCode) === room) {
        setSyncMode(result.mode);
        setRawLeaderboard(result.students);
      }
    } finally {
      setIsRefreshingLeaderboard(false);
    }
  }, []);

  // Initial fetch on mount + whenever roomCode changes
  useEffect(() => {
    void refreshLeaderboard(state.roomCode);
  }, [state.roomCode, refreshLeaderboard]);

  // Passive user activity detection (for 2-minute idle timeout on study timer)
  useEffect(() => {
    const touch = () => {
      lastInteractionRef.current = Date.now();
    };
    window.addEventListener('pointerdown', touch, { passive: true });
    window.addEventListener('keydown', touch, { passive: true });
    window.addEventListener('scroll', touch, { passive: true });
    window.addEventListener('touchstart', touch, { passive: true });
    return () => {
      window.removeEventListener('pointerdown', touch);
      window.removeEventListener('keydown', touch);
      window.removeEventListener('scroll', touch);
      window.removeEventListener('touchstart', touch);
    };
  }, []);

  // Active Study Timer: ticks +1s/sec while onboarded student is visible and recently active
  useEffect(() => {
    const interval = window.setInterval(() => {
      const cur = stateRef.current;
      if (!cur.hasOnboarded || cur.isObserverMode || !cur.studentId) return;
      if (typeof document !== 'undefined' && document.visibilityState !== 'visible') {
        return;
      }
      if (Date.now() - lastInteractionRef.current > 120_000) {
        return;
      }

      const activeSub = activeSubjectRef.current;
      const nextBySubject =
        activeSub !== 'all'
          ? {
              ...cur.studySecondsBySubject,
              [activeSub]: (cur.studySecondsBySubject[activeSub] ?? 0) + 1,
            }
          : cur.studySecondsBySubject;

      const next: PersistedState = {
        ...cur,
        totalStudySeconds: cur.totalStudySeconds + 1,
        studySecondsBySubject: nextBySubject,
      };
      stateRef.current = next;
      setState(next);
    }, 1000);

    return () => window.clearInterval(interval);
  }, []);

  // Periodic 15s sync (students) + live poll (observers / onboarding)
  useEffect(() => {
    const poll = window.setInterval(() => {
      const cur = stateRef.current;
      if (cur.hasOnboarded && !cur.isObserverMode && cur.studentId) {
        void syncNow(cur);
      } else {
        void refreshLeaderboard(cur.roomCode);
      }
    }, 15_000);

    return () => window.clearInterval(poll);
  }, [syncNow, refreshLeaderboard]);

  // Beacon sync on pagehide / beforeunload so study seconds are never lost
  useEffect(() => {
    const handleUnload = () => {
      const record = buildStudentRecord(stateRef.current);
      if (record) {
        beaconSyncStudentRecord(record);
      }
    };
    window.addEventListener('pagehide', handleUnload);
    window.addEventListener('beforeunload', handleUnload);
    return () => {
      window.removeEventListener('pagehide', handleUnload);
      window.removeEventListener('beforeunload', handleUnload);
    };
  }, []);

  // Core gamified state updater (StrictMode-safe: side effects outside setState)
  const updateProgress = useCallback(
    (
      updater: (prev: PersistedState) => PersistedState,
      soundEffect?: 'click' | 'correct' | 'wrong' | 'fanfare',
      shouldSync = true
    ) => {
      const prev = stateRef.current;
      const oldRank = getRankInfo(prev.xp);
      let next = updater(prev);
      const pendingToasts: Array<Omit<ToastNotification, 'id'>> = [];
      let playFanfare = soundEffect === 'fanfare';

      // 1. Check daily missions bonus XP
      const missions = computeDailyMissions(next.dailyStats);
      let missionBonusXp = 0;
      const newlyClaimed: string[] = [];
      for (const m of missions) {
        if (m.completed && !next.claimedDailyMissions.includes(m.id)) {
          newlyClaimed.push(m.id);
          missionBonusXp += m.xpReward;
        }
      }
      if (newlyClaimed.length > 0) {
        next = {
          ...next,
          xp: next.xp + missionBonusXp,
          claimedDailyMissions: [...next.claimedDailyMissions, ...newlyClaimed],
        };
        newlyClaimed.forEach((mId) => {
          const m = missions.find((item) => item.id === mId);
          if (m) {
            pendingToasts.push({
              title: 'Günlük Görev Tamam!',
              subtitle: `${m.title} (+${m.xpReward} XP)`,
              emoji: m.emoji,
              variant: 'mission',
            });
          }
        });
        playFanfare = true;
      }

      // 2. Check badge unlocks
      const totalCorrectFromCounters = ALL_SUBJECT_IDS.reduce(
        (acc, sid) => acc + (next.subjectCorrect[sid] ?? 0),
        0
      );
      const sayisalCorrect =
        (next.subjectCorrect.matematik ?? 0) + (next.subjectCorrect.fen ?? 0);
      const sozelCorrect =
        (next.subjectCorrect.turkce ?? 0) + (next.subjectCorrect.sosyal ?? 0);
      const dilDinCorrect =
        (next.subjectCorrect.ingilizce ?? 0) + (next.subjectCorrect.din ?? 0);
      const examScores = Object.values(next.examBestScores);
      const examsPassed70 = examScores.filter((s) => s >= 70).length;
      const hasPerfect100 = examScores.some((s) => s >= 100);
      const hour = new Date().getHours();

      const badgeChecks: Record<string, boolean> = {
        'ilk-adim': next.completedTopics.length >= 1 || totalCorrectFromCounters >= 1,
        'kart-ustasi': next.masteredFlashcards.length >= 10,
        'tam-puan': hasPerfect100,
        'seri-5': next.bestAnswerStreak >= 5,
        'sayisal-dehasi': sayisalCorrect >= 10,
        'sozel-yildizi': sozelCorrect >= 10,
        'dunya-vatandasi': dilDinCorrect >= 8,
        'hizli-refleks': next.blitzBestScore >= 60,
        'gece-kusu': next.theme === 'dark' || hour >= 20 || hour < 5,
        'odak-ustasi': next.pomodorosCompleted >= 1,
        'yazili-fatihi': examsPassed70 >= 3,
      };

      const newlyUnlocked: BadgeDefinition[] = [];
      let badgeBonusXp = 0;
      for (const def of BADGE_DEFINITIONS) {
        if (badgeChecks[def.id] && !next.unlockedBadges.includes(def.id)) {
          newlyUnlocked.push(def);
          badgeBonusXp += def.xpBonus;
        }
      }

      if (newlyUnlocked.length > 0) {
        next = {
          ...next,
          xp: next.xp + badgeBonusXp,
          unlockedBadges: [
            ...next.unlockedBadges,
            ...newlyUnlocked.map((b) => b.id),
          ],
        };
        newlyUnlocked.forEach((b) => {
          pendingToasts.push({
            title: `Yeni Rozet: ${b.title}!`,
            subtitle: `+${b.xpBonus} XP kazandın`,
            emoji: b.emoji,
            variant: 'badge',
          });
        });
        playFanfare = true;
      }

      // 3. Check Level Up
      const newRank = getRankInfo(next.xp);
      if (newRank.level > oldRank.level) {
        pendingToasts.push({
          title: `Seviye ${newRank.level}: ${newRank.title}!`,
          subtitle: 'Harika gidiyorsun, yazılılara hazırsın!',
          emoji: newRank.emoji,
          variant: 'level',
        });
        playFanfare = true;
      }

      stateRef.current = next;
      setState(next);

      if (playFanfare) {
        playSuccessFanfare(next.soundEnabled);
      } else if (soundEffect === 'correct') {
        playCorrectSound(next.soundEnabled);
      } else if (soundEffect === 'wrong') {
        playWrongSound(next.soundEnabled);
      } else if (soundEffect === 'click') {
        playClickSound(next.soundEnabled);
      }

      pendingToasts.forEach((t) => pushToast(t));

      if (shouldSync && next.hasOnboarded && !next.isObserverMode && next.studentId) {
        scheduleSync(700);
      }
    },
    [pushToast, scheduleSync]
  );

  // Join or switch to a student profile in a room
  const joinAsStudent = useCallback(
    (name: string, avatar: string, roomCodeInput: string) => {
      const room = normalizeRoomCode(roomCodeInput);
      const trimmedName = name.trim().slice(0, 24) || 'Şampiyon';
      const chosenAvatar = avatar || '🦊';
      const profileKey = makeProfileKey(room, trimmedName);
      const cur = stateRef.current;

      // Capture current student before switching (flushed sequentially before new student syncs)
      const prevRecord = buildStudentRecord(cur);

      const savedProfiles = readSavedProfilesMap();
      const existingLocal = savedProfiles[profileKey];
      const baseFresh = createInitialState(room);
      baseFresh.theme = cur.theme;
      baseFresh.soundEnabled = cur.soundEnabled;

      let next: PersistedState;

      if (existingLocal) {
        const hydrated = hydrateDailyAndStreak(existingLocal, baseFresh);
        next = {
          ...hydrated,
          hasOnboarded: true,
          isObserverMode: false,
          studentId: hydrated.studentId || generateStudentId(trimmedName),
          studentName: trimmedName,
          avatarEmoji: chosenAvatar,
          roomCode: room,
          theme: cur.theme,
          soundEnabled: cur.soundEnabled,
        };
      } else {
        // Check if server/local room leaderboard already has a student with the same name
        const roomCandidates =
          normalizeRoomCode(cur.roomCode) === room
            ? rawLeaderboard
            : readLocalRoomRecords(room);
        const matchingRemote = roomCandidates.find(
          (s) => normalizeNameKey(s.name) === normalizeNameKey(trimmedName)
        );

        if (matchingRemote) {
          next = hydrateFromServerRecord(
            matchingRemote,
            baseFresh,
            trimmedName,
            chosenAvatar,
            room
          );
        } else {
          next = {
            ...baseFresh,
            hasOnboarded: true,
            isObserverMode: false,
            studentId: generateStudentId(trimmedName),
            studentName: trimmedName,
            avatarEmoji: chosenAvatar,
            roomCode: room,
            joinedAt: new Date().toISOString(),
          };
        }
      }

      lastInteractionRef.current = Date.now();
      stateRef.current = next;
      setState(next);
      persistStateNow(next);
      syncRoomCodeToUrl(room);
      playSuccessFanfare(next.soundEnabled);

      void (async () => {
        if (
          prevRecord &&
          makeProfileKey(cur.roomCode, cur.studentName) !== profileKey
        ) {
          await syncStudentRecord(prevRecord);
        }
        await syncNow(next);
      })();
    },
    [rawLeaderboard, persistStateNow, syncNow]
  );

  // Join as Observer (older sibling / parent mode — does NOT add student to leaderboard)
  const joinAsObserver = useCallback(
    (roomCodeInput: string) => {
      const room = normalizeRoomCode(roomCodeInput);
      const cur = stateRef.current;

      // Capture previous student to flush before observer reads leaderboard
      const prevRecord = buildStudentRecord(cur);

      const next: PersistedState = {
        ...createInitialState(room),
        hasOnboarded: true,
        isObserverMode: true,
        studentId: null,
        roomCode: room,
        theme: cur.theme,
        soundEnabled: cur.soundEnabled,
        currentActivity: 'Takip Modu',
      };

      stateRef.current = next;
      setState(next);
      persistStateNow(next);
      syncRoomCodeToUrl(room);
      playClickSound(next.soundEnabled);

      void (async () => {
        if (prevRecord) {
          await syncStudentRecord(prevRecord);
        }
        await refreshLeaderboard(room);
      })();
    },
    [persistStateNow, refreshLeaderboard]
  );

  // Change room code directly (from LeaderboardPanel)
  const setRoomCode = useCallback(
    (code: string) => {
      const room = normalizeRoomCode(code);
      const cur = stateRef.current;
      if (normalizeRoomCode(cur.roomCode) === room) {
        void refreshLeaderboard(room);
        return;
      }

      const next: PersistedState = {
        ...cur,
        roomCode: room,
      };
      stateRef.current = next;
      setState(next);
      persistStateNow(next);
      syncRoomCodeToUrl(room);

      if (next.hasOnboarded && !next.isObserverMode && next.studentId) {
        void syncNow(next);
      } else {
        void refreshLeaderboard(room);
      }
    },
    [persistStateNow, refreshLeaderboard, syncNow]
  );

  const setActiveStudyContext = useCallback(
    (subjectId: SubjectId | 'all', label: string) => {
      activeSubjectRef.current = subjectId;
      lastInteractionRef.current = Date.now();
      const cur = stateRef.current;
      if (cur.currentActivity === label) return;
      const next: PersistedState = {
        ...cur,
        currentActivity: label,
      };
      stateRef.current = next;
      setState(next);
      if (next.hasOnboarded && !next.isObserverMode && next.studentId) {
        scheduleSync(1200);
      }
    },
    [scheduleSync]
  );

  const setStudentProfile = useCallback(
    (name: string, avatarEmoji: string) => {
      const trimmed = name.trim().slice(0, 24) || 'Şampiyon';
      const cur = stateRef.current;
      if (cur.isObserverMode) {
        joinAsStudent(trimmed, avatarEmoji, cur.roomCode);
        return;
      }
      const next: PersistedState = {
        ...cur,
        studentName: trimmed,
        avatarEmoji,
      };
      stateRef.current = next;
      setState(next);
      persistStateNow(next);
      playClickSound(next.soundEnabled);
      if (next.hasOnboarded && next.studentId) {
        void syncNow(next);
      }
    },
    [joinAsStudent, persistStateNow, syncNow]
  );

  const toggleTheme = useCallback(() => {
    updateProgress(
      (prev) => ({
        ...prev,
        theme: prev.theme === 'light' ? 'dark' : 'light',
      }),
      'click',
      false
    );
  }, [updateProgress]);

  const toggleSound = useCallback(() => {
    const nextEnabled = !stateRef.current.soundEnabled;
    const next = { ...stateRef.current, soundEnabled: nextEnabled };
    stateRef.current = next;
    setState(next);
    if (nextEnabled) playClickSound(true);
  }, []);

  const toggleTopicCompleted = useCallback(
    (topicId: string) => {
      const found = findTopicContext(topicId);
      if (found?.topic.locked) return;
      const alreadyDone = stateRef.current.completedTopics.includes(topicId);
      updateProgress(
        (prev) => {
          if (prev.completedTopics.includes(topicId)) {
            return {
              ...prev,
              completedTopics: prev.completedTopics.filter((id) => id !== topicId),
            };
          }
          const recentActivities = found
            ? appendActivity(prev.recentActivities, {
                subjectId: found.subject.id,
                type: 'topic',
                summary: `${found.subject.shortName}: "${found.topic.title}" konusunu bitirdi`,
                detail: '+25 XP',
              })
            : prev.recentActivities;
          return {
            ...prev,
            xp: prev.xp + 25,
            completedTopics: [...prev.completedTopics, topicId],
            recentActivities,
            dailyStats: {
              ...prev.dailyStats,
              topicsCompleted: prev.dailyStats.topicsCompleted + 1,
            },
          };
        },
        alreadyDone ? 'click' : 'correct'
      );
    },
    [updateProgress]
  );

  const markFlashcard = useCallback(
    (cardId: string, status: 'mastered' | 'review') => {
      const found = findFlashcardContext(cardId);
      updateProgress(
        (prev) => {
          if (status === 'mastered') {
            const isNew = !prev.masteredFlashcards.includes(cardId);
            const recentActivities =
              isNew && found
                ? appendActivity(prev.recentActivities, {
                    subjectId: found.subject.id,
                    type: 'flashcard',
                    summary: `${found.subject.shortName}: Akıl kartını öğrendi`,
                    detail: found.card.tag || found.topic.title,
                  })
                : prev.recentActivities;
            return {
              ...prev,
              xp: prev.xp + (isNew ? 8 : 2),
              masteredFlashcards: isNew
                ? [...prev.masteredFlashcards, cardId]
                : prev.masteredFlashcards,
              reviewFlashcards: prev.reviewFlashcards.filter((id) => id !== cardId),
              recentActivities,
              dailyStats: {
                ...prev.dailyStats,
                flashcardsMastered:
                  prev.dailyStats.flashcardsMastered + (isNew ? 1 : 0),
              },
            };
          }
          return {
            ...prev,
            masteredFlashcards: prev.masteredFlashcards.filter((id) => id !== cardId),
            reviewFlashcards: prev.reviewFlashcards.includes(cardId)
              ? prev.reviewFlashcards
              : [...prev.reviewFlashcards, cardId],
          };
        },
        status === 'mastered' ? 'correct' : 'click'
      );
    },
    [updateProgress]
  );

  const recordPracticeAnswer = useCallback(
    (subjectId: SubjectId, questionId: string, isCorrect: boolean, xpEarned: number) => {
      const subject = findSubjectById(subjectId);
      const question = subject?.practiceQuestions.find((q) => q.id === questionId);
      const topic = question
        ? subject?.topics.find((t) => t.id === question.topicId)
        : undefined;

      updateProgress(
        (prev) => {
          const existing = prev.answeredQuestions[questionId];
          const nextStreak = isCorrect ? prev.currentAnswerStreak + 1 : 0;
          const bestStreak = Math.max(prev.bestAnswerStreak, nextStreak);
          const nextSubjectCorrect = isCorrect
            ? {
                ...prev.subjectCorrect,
                [subjectId]: (prev.subjectCorrect[subjectId] ?? 0) + 1,
              }
            : prev.subjectCorrect;
          const nextSubjectWrong = !isCorrect
            ? {
                ...prev.subjectWrong,
                [subjectId]: (prev.subjectWrong[subjectId] ?? 0) + 1,
              }
            : prev.subjectWrong;

          const recentActivities = appendActivity(prev.recentActivities, {
            subjectId,
            type: 'practice',
            summary: `${subject?.shortName ?? subjectId}: ${
              topic?.title ?? 'Alıştırma Sorusu'
            }`,
            detail: isCorrect ? 'Doğru ✓' : 'Yanlış ✗',
            isCorrect,
          });

          return {
            ...prev,
            xp: prev.xp + Math.max(0, xpEarned),
            currentAnswerStreak: nextStreak,
            bestAnswerStreak: bestStreak,
            subjectCorrect: nextSubjectCorrect,
            subjectWrong: nextSubjectWrong,
            recentActivities,
            answeredQuestions: {
              ...prev.answeredQuestions,
              [questionId]: {
                correct: existing?.correct || isCorrect,
                attempts: (existing?.attempts ?? 0) + 1,
                subjectId,
              },
            },
            dailyStats: {
              ...prev.dailyStats,
              questionsSolved: prev.dailyStats.questionsSolved + 1,
            },
          };
        },
        isCorrect ? 'correct' : 'wrong'
      );
    },
    [updateProgress]
  );

  const recordExamCompleted = useCallback(
    (subjectId: SubjectId, scenarioId: string, score: number, xpEarned: number) => {
      const subject = findSubjectById(subjectId);
      const scenario = subject?.examScenarios.find((s) => s.id === scenarioId);
      const clamped = Math.max(0, Math.min(100, Math.round(score)));

      updateProgress(
        (prev) => {
          const bestPrev = prev.examBestScores[scenarioId] ?? -1;
          const recentActivities = appendActivity(prev.recentActivities, {
            subjectId,
            type: 'exam',
            summary: `${subject?.shortName ?? subjectId}: ${
              scenario?.title ?? 'Yazılı Simülasyonu'
            }`,
            detail: `${clamped}/100 puan`,
            score: clamped,
          });

          return {
            ...prev,
            xp: prev.xp + Math.max(10, xpEarned),
            examBestScores: {
              ...prev.examBestScores,
              [scenarioId]: Math.max(bestPrev, clamped),
            },
            examHistory: [
              {
                scenarioId,
                subjectId,
                score: clamped,
                date: new Date().toISOString(),
              },
              ...prev.examHistory.slice(0, 29),
            ],
            recentActivities,
            dailyStats: {
              ...prev.dailyStats,
              examsCompleted: prev.dailyStats.examsCompleted + 1,
            },
          };
        },
        'fanfare'
      );
    },
    [updateProgress]
  );

  const recordBlitzAnswer = useCallback(
    (subjectId: SubjectId, isCorrect: boolean) => {
      updateProgress(
        (prev) => ({
          ...prev,
          subjectCorrect: isCorrect
            ? {
                ...prev.subjectCorrect,
                [subjectId]: (prev.subjectCorrect[subjectId] ?? 0) + 1,
              }
            : prev.subjectCorrect,
          subjectWrong: !isCorrect
            ? {
                ...prev.subjectWrong,
                [subjectId]: (prev.subjectWrong[subjectId] ?? 0) + 1,
              }
            : prev.subjectWrong,
        }),
        isCorrect ? 'correct' : 'wrong'
      );
    },
    [updateProgress]
  );

  const recordBlitzCompleted = useCallback(
    (score: number, xpEarned: number, subjectId: SubjectId | 'all' = 'all') => {
      const subjectName =
        subjectId === 'all'
          ? 'Tüm Dersler'
          : findSubjectById(subjectId)?.shortName ?? subjectId;

      updateProgress(
        (prev) => ({
          ...prev,
          xp: prev.xp + Math.max(5, xpEarned),
          blitzBestScore: Math.max(prev.blitzBestScore, score),
          blitzGamesPlayed: prev.blitzGamesPlayed + 1,
          recentActivities: appendActivity(prev.recentActivities, {
            subjectId,
            type: 'blitz',
            summary: `60sn Hızlı Bilgi Avı (${subjectName})`,
            detail: `${score} puan`,
            score,
          }),
          dailyStats: {
            ...prev.dailyStats,
            blitzPlayed: prev.dailyStats.blitzPlayed + 1,
          },
        }),
        'fanfare'
      );
    },
    [updateProgress]
  );

  const recordPomodoroCompleted = useCallback(() => {
    updateProgress(
      (prev) => ({
        ...prev,
        xp: prev.xp + 30,
        pomodorosCompleted: prev.pomodorosCompleted + 1,
      }),
      'fanfare'
    );
    pushToast({
      title: 'Pomodoro Tamamlandı!',
      subtitle: 'Harika odaklandın! +30 XP kazandın.',
      emoji: '🍅',
      variant: 'xp',
    });
  }, [updateProgress, pushToast]);

  const getSubjectStats = useCallback(
    (subject: SubjectData) => {
      const unlockedTopics = subject.topics.filter((t) => !t.locked);
      const unlockedTopicIds = new Set(unlockedTopics.map((t) => t.id));
      const topicsTotal = unlockedTopics.length;
      const topicsDone = unlockedTopics.filter((t) =>
        state.completedTopics.includes(t.id)
      ).length;

      const activeQuestions = subject.practiceQuestions.filter((q) =>
        unlockedTopicIds.has(q.topicId)
      );
      const questionIds = new Set(activeQuestions.map((q) => q.id));
      let practiceSolved = 0;
      let practiceCorrect = 0;
      for (const qId of questionIds) {
        const rec = state.answeredQuestions[qId];
        if (rec) {
          practiceSolved += 1;
          if (rec.correct) practiceCorrect += 1;
        }
      }
      const practiceAccuracy =
        practiceSolved > 0 ? Math.round((practiceCorrect / practiceSolved) * 100) : 0;

      const scores = subject.examScenarios
        .map((sc) => state.examBestScores[sc.id])
        .filter((s): s is number => typeof s === 'number');
      const bestExamScore = scores.length > 0 ? Math.max(...scores) : null;

      // Readiness formula: 40% topics + 35% practice mastery + 25% best exam score
      const topicRatio = topicsTotal > 0 ? topicsDone / topicsTotal : 0;
      const practiceRatio =
        activeQuestions.length > 0
          ? Math.min(1, practiceCorrect / Math.min(activeQuestions.length, 10))
          : 0;
      const examRatio = bestExamScore !== null ? bestExamScore / 100 : 0;
      const readinessPercent = Math.round(
        (topicRatio * 0.4 + practiceRatio * 0.35 + examRatio * 0.25) * 100
      );

      return {
        topicsDone,
        topicsTotal,
        practiceSolved,
        practiceCorrect,
        practiceAccuracy,
        bestExamScore,
        readinessPercent,
      };
    },
    [state.completedTopics, state.answeredQuestions, state.examBestScores]
  );

  const getOverallReadiness = useCallback(
    (subjects: SubjectData[]) => {
      if (subjects.length === 0) return 0;
      const total = subjects.reduce(
        (acc, subj) => acc + getSubjectStats(subj).readinessPercent,
        0
      );
      return Math.round(total / subjects.length);
    },
    [getSubjectStats]
  );

  const resetAllProgress = useCallback(() => {
    const cur = stateRef.current;
    const fresh = createInitialState(cur.roomCode);
    const next: PersistedState = {
      ...fresh,
      hasOnboarded: cur.hasOnboarded,
      isObserverMode: cur.isObserverMode,
      studentId: cur.studentId,
      studentName: cur.studentName,
      avatarEmoji: cur.avatarEmoji,
      theme: cur.theme,
      soundEnabled: cur.soundEnabled,
    };
    stateRef.current = next;
    setState(next);
    persistStateNow(next);
    if (next.hasOnboarded && !next.isObserverMode && next.studentId) {
      void syncNow(next);
    }
  }, [persistStateNow, syncNow]);

  // Merge current active student's real-time state into the room leaderboard so
  // study timer, XP, and right/wrong counts tick immediately!
  const leaderboard = useMemo<StudentRecord[]>(() => {
    const selfRecord = buildStudentRecord(state);
    if (!selfRecord) return rawLeaderboard;

    const exists = rawLeaderboard.some((s) => s.studentId === selfRecord.studentId);
    if (exists) {
      return rawLeaderboard.map((s) =>
        s.studentId === selfRecord.studentId ? selfRecord : s
      );
    }
    return [selfRecord, ...rawLeaderboard];
  }, [rawLeaderboard, state]);

  const rank = useMemo(() => getRankInfo(state.xp), [state.xp]);
  const dailyMissions = useMemo(
    () => computeDailyMissions(state.dailyStats),
    [state.dailyStats]
  );

  const value = useMemo<ProgressContextValue>(
    () => ({
      state,
      rank,
      dailyMissions,
      toasts,
      hasOnboarded: state.hasOnboarded,
      isObserverMode: state.isObserverMode,
      studentId: state.studentId,
      roomCode: state.roomCode,
      leaderboard,
      syncMode,
      isRefreshingLeaderboard,
      dismissToast,
      joinAsStudent,
      joinAsObserver,
      setRoomCode,
      refreshLeaderboard,
      setActiveStudyContext,
      setStudentProfile,
      toggleTheme,
      toggleSound,
      toggleTopicCompleted,
      markFlashcard,
      recordPracticeAnswer,
      recordExamCompleted,
      recordBlitzAnswer,
      recordBlitzCompleted,
      recordPomodoroCompleted,
      getSubjectStats,
      getOverallReadiness,
      resetAllProgress,
    }),
    [
      state,
      rank,
      dailyMissions,
      toasts,
      leaderboard,
      syncMode,
      isRefreshingLeaderboard,
      dismissToast,
      joinAsStudent,
      joinAsObserver,
      setRoomCode,
      refreshLeaderboard,
      setActiveStudyContext,
      setStudentProfile,
      toggleTheme,
      toggleSound,
      toggleTopicCompleted,
      markFlashcard,
      recordPracticeAnswer,
      recordExamCompleted,
      recordBlitzAnswer,
      recordBlitzCompleted,
      recordPomodoroCompleted,
      getSubjectStats,
      getOverallReadiness,
      resetAllProgress,
    ]
  );

  return (
    <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>
  );
};

export function useProgress(): ProgressContextValue {
  const ctx = useContext(ProgressContext);
  if (!ctx) {
    throw new Error('useProgress must be used inside ProgressProvider');
  }
  return ctx;
}
