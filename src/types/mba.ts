export type ModuleId =
  | 'nivelamento'
  | 'fundamentacao'
  | 'avancado'
  | 'solucoes';

export interface ModuleInfo {
  id: ModuleId;
  code: string;
  title: string;
  subtitle: string;
  hoursLabel: string;
  description: string;
  badgeColor: string;
}

export interface Professor {
  id: string;
  courseId: string;
  name: string;
  academicTitle: string;
  role: string;
  institutionBackground: string;
  specialties: string[];
  teachingStyle: string;
  bio: string;
  welcomeMessage: string;
  avatarUrl: string;
  initials: string;
  accentColor: string;
  systemPrompt: string;
  suggestedQuestions: {
    question: string;
    answer: string;
  }[];
}

export interface Lesson {
  id: string;
  number: number;
  title: string;
  durationMinutes: number;
  summary: string;
  content: string[];
  keyTakeaways: string[];
  practicalExample: {
    title: string;
    language: 'python' | 'sql' | 'yaml' | 'framework' | 'text';
    code: string;
    explanation: string;
  };
  caseStudy: {
    company: string;
    title: string;
    scenario: string;
    impact: string;
  };
  professorNote: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface Course {
  id: string;
  code: string;
  order: number;
  moduleId: ModuleId;
  title: string;
  shortTitle: string;
  hours: number;
  isElective?: boolean;
  professorId: string;
  level: 'Nivelamento' | 'Essencial' | 'Especialização' | 'Capstone';
  summary: string;
  syllabus: string[];
  objectives: string[];
  competencies: string[];
  bibliography: string[];
  lessons: Lesson[];
  quiz: QuizQuestion[];
}

export interface QuizResult {
  score: number;
  total: number;
  percentage: number;
  passed: boolean;
  attempts: number;
  lastAttemptAt: string;
}

export interface AppSettings {
  studentName: string;
  institutionName: string;
  theme: 'dark' | 'light';
  geminiApiKey: string;
  dailyMinutesGoal: number;
}

export type LessonExpansionMode = 'masterclass' | 'iniciante' | 'exercicio';

export interface StudentProgress {
  completedLessons: Record<string, boolean>; // key: `${courseId}:${lessonId}`
  quizResults: Record<string, QuizResult>; // key: courseId
  notes: Record<string, string>; // key: courseId
  expandedLessons?: Record<string, string>; // key: `${courseId}:${lessonId}:${mode}`
  tccChecklist: Record<string, boolean>;
  tccTopic: string;
  selectedElectives: string[];
  lastVisitedCourseId: string | null;
  enrolledAt: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'professor';
  text: string;
  timestamp: string;
  mode: 'gemini' | 'offline';
}
