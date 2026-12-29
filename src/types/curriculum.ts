export type SubjectId =
  | 'turkce'
  | 'matematik'
  | 'fen'
  | 'sosyal'
  | 'ingilizce'
  | 'din';

export interface Flashcard {
  id: string;
  front: string;
  back: string;
  tag?: string;
}

export interface WorkedExample {
  question: string;
  solution: string;
  tip?: string;
}

export interface TopicVideoLink {
  title: string;
  channel?: string;
  url: string;
  kind?: 'lesson' | 'exam';
}

export interface TopicSection {
  id: string;
  unitNumber: number;
  unitTitle: string;
  title: string;
  emoji: string;
  examWeight: 'Çok Yüksek' | 'Yüksek' | 'Orta';
  mebKazanimi: string;
  summaryPoints: string[];
  keyTerms: { term: string; definition: string }[];
  examTips: string[];
  workedExamples: WorkedExample[];
  flashcards: Flashcard[];
  videoLinks?: TopicVideoLink[];
  locked?: boolean;
  lockedReason?: string;
}

export type PracticeQuestionType = 'mcq' | 'true_false' | 'fill_blank' | 'matching';

export interface PracticeQuestion {
  id: string;
  topicId: string;
  type: PracticeQuestionType;
  difficulty: 'kolay' | 'orta' | 'zor';
  prompt: string;
  options?: string[];
  correctIndex?: number;
  correctBool?: boolean;
  acceptedAnswers?: string[];
  blankPlaceholder?: string;
  pairs?: { left: string; right: string }[];
  hint: string;
  explanation: string;
}

export type ExamQuestionFormat =
  | 'open_ended'
  | 'short_answer'
  | 'fill_blank'
  | 'mcq'
  | 'true_false';

export interface ExamQuestion {
  id: string;
  number: number;
  points: number;
  kazanim: string;
  format: ExamQuestionFormat;
  prompt: string;
  options?: string[];
  correctIndex?: number;
  correctBool?: boolean;
  acceptedAnswers?: string[];
  modelAnswer: string;
  rubricItems?: { label: string; points: number }[];
  hint?: string;
}

export interface ExamScenario {
  id: string;
  title: string;
  subtitle: string;
  durationMinutes: number;
  difficulty: 'Standart MEB' | 'Zorlayıcı Prova';
  scenarioNote: string;
  questions: ExamQuestion[];
}

export interface SubjectData {
  id: SubjectId;
  name: string;
  shortName: string;
  emoji: string;
  tagline: string;
  accentColor: string;
  gradient: string;
  examScopeNote: string;
  topics: TopicSection[];
  practiceQuestions: PracticeQuestion[];
  examScenarios: ExamScenario[];
}
