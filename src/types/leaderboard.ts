import { SubjectId } from './curriculum';

export type ActivityEventType = 'topic' | 'practice' | 'exam' | 'flashcard' | 'blitz';

export interface StudyActivityEvent {
  id: string;
  timestamp: string;
  subjectId: SubjectId | 'all';
  type: ActivityEventType;
  summary: string;
  detail?: string;
  isCorrect?: boolean;
  score?: number;
}

export interface SubjectProgressSummary {
  studySeconds: number;
  correctCount: number;
  wrongCount: number;
  completedTopicIds: string[];
  examScores: Record<string, number>;
  flashcardsMastered: number;
}

export interface StudentRecord {
  studentId: string;
  name: string;
  avatar: string;
  roomCode: string;
  xp: number;
  level: number;
  rankTitle: string;
  streakDays: number;
  totalStudySeconds: number;
  totalCorrect: number;
  totalWrong: number;
  completedTopicsCount: number;
  examsCompletedCount: number;
  averageExamScore: number | null;
  bySubject: Record<SubjectId, SubjectProgressSummary>;
  recentActivities: StudyActivityEvent[];
  currentActivity: string;
  lastSeenAt: string;
  joinedAt: string;
}

export type LeaderboardSortBy = 'studyTime' | 'xp' | 'correct';
