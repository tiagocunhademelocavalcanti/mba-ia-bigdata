import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { COURSES, TOTAL_LESSONS, TOTAL_PROGRAM_HOURS } from '../data/courses';
import { AppSettings, Course, LessonExpansionMode, QuizResult, StudentProgress } from '../types/mba';

const SETTINGS_KEY = 'mba_tiag_settings_v1';
const PROGRESS_KEY = 'mba_tiag_progress_v1';

const DEFAULT_SETTINGS: AppSettings = {
  studentName: 'Aluno(a) Executivo(a)',
  institutionName: 'Instituto TIAG · MBA em IA & Big Data',
  theme: 'dark',
  geminiApiKey: '',
  dailyMinutesGoal: 45,
};

const DEFAULT_PROGRESS: StudentProgress = {
  completedLessons: {},
  quizResults: {},
  notes: {},
  expandedLessons: {},
  tccChecklist: {},
  tccTopic: '',
  selectedElectives: [
    'pln-llms-ia-generativa',
    'inteligencia-analitica-mineracao-textos',
    'analise-dados-multimidia-visao',
    'visualizacao-dados-storytelling',
    'series-temporais-otimizacao',
  ],
  lastVisitedCourseId: 'intro-computacao-python',
  enrolledAt: new Date().toISOString().slice(0, 10),
};

interface MbaContextValue {
  settings: AppSettings;
  progress: StudentProgress;
  updateSettings: (partial: Partial<AppSettings>) => void;
  toggleTheme: () => void;
  toggleLessonComplete: (courseId: string, lessonId: string) => void;
  isLessonCompleted: (courseId: string, lessonId: string) => boolean;
  getCourseCompletion: (course: Course) => {
    completedLessons: number;
    totalLessons: number;
    percent: number;
    quizPassed: boolean;
    isFullyCompleted: boolean;
  };
  saveQuizResult: (courseId: string, score: number, total: number) => QuizResult;
  saveNote: (courseId: string, text: string) => void;
  saveLessonExpansion: (
    courseId: string,
    lessonId: string,
    mode: LessonExpansionMode,
    content: string
  ) => void;
  getLessonExpansion: (
    courseId: string,
    lessonId: string,
    mode: LessonExpansionMode
  ) => string | undefined;
  toggleTccItem: (itemId: string) => void;
  setTccTopic: (topic: string) => void;
  toggleElective: (courseId: string) => void;
  markVisitedCourse: (courseId: string) => void;
  exportBackup: () => string;
  importBackup: (json: string) => boolean;
  resetProgress: () => void;
  stats: {
    completedLessonCount: number;
    totalLessonCount: number;
    overallPercent: number;
    completedCoursesCount: number;
    accumulatedHours: number;
    averageQuizScore: number | null;
    quizzesPassedCount: number;
  };
}

const MbaContext = createContext<MbaContextValue | null>(null);

export const MbaProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [settings, setSettings] = useState<AppSettings>(() => {
    try {
      const saved = localStorage.getItem(SETTINGS_KEY);
      return saved ? { ...DEFAULT_SETTINGS, ...JSON.parse(saved) } : DEFAULT_SETTINGS;
    } catch {
      return DEFAULT_SETTINGS;
    }
  });

  const [progress, setProgress] = useState<StudentProgress>(() => {
    try {
      const saved = localStorage.getItem(PROGRESS_KEY);
      return saved ? { ...DEFAULT_PROGRESS, ...JSON.parse(saved) } : DEFAULT_PROGRESS;
    } catch {
      return DEFAULT_PROGRESS;
    }
  });

  useEffect(() => {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
    const root = document.documentElement;
    if (settings.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [settings]);

  useEffect(() => {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
  }, [progress]);

  const updateSettings = (partial: Partial<AppSettings>) => {
    setSettings((prev) => ({ ...prev, ...partial }));
  };

  const toggleTheme = () => {
    setSettings((prev) => ({ ...prev, theme: prev.theme === 'dark' ? 'light' : 'dark' }));
  };

  const toggleLessonComplete = (courseId: string, lessonId: string) => {
    const key = `${courseId}:${lessonId}`;
    setProgress((prev) => ({
      ...prev,
      completedLessons: {
        ...prev.completedLessons,
        [key]: !prev.completedLessons[key],
      },
    }));
  };

  const isLessonCompleted = (courseId: string, lessonId: string) =>
    Boolean(progress.completedLessons[`${courseId}:${lessonId}`]);

  const getCourseCompletion = (course: Course) => {
    const totalLessons = course.lessons.length;
    const completedLessons = course.lessons.filter(
      (l) => progress.completedLessons[`${course.id}:${l.id}`]
    ).length;
    const quizResult = progress.quizResults[course.id];
    const quizPassed = Boolean(quizResult?.passed);
    const percent = Math.round(
      ((completedLessons + (quizPassed ? 1 : 0)) / (totalLessons + 1)) * 100
    );
    return {
      completedLessons,
      totalLessons,
      percent,
      quizPassed,
      isFullyCompleted: completedLessons === totalLessons && quizPassed,
    };
  };

  const saveQuizResult = (courseId: string, score: number, total: number): QuizResult => {
    const percentage = Math.round((score / total) * 100);
    const passed = percentage >= 70;
    const prevResult = progress.quizResults[courseId];
    const nextResult: QuizResult = {
      score: prevResult ? Math.max(prevResult.score, score) : score,
      total,
      percentage: prevResult ? Math.max(prevResult.percentage, percentage) : percentage,
      passed: prevResult ? prevResult.passed || passed : passed,
      attempts: (prevResult?.attempts ?? 0) + 1,
      lastAttemptAt: new Date().toISOString(),
    };
    setProgress((prev) => ({
      ...prev,
      quizResults: {
        ...prev.quizResults,
        [courseId]: nextResult,
      },
    }));
    return nextResult;
  };

  const saveNote = (courseId: string, text: string) => {
    setProgress((prev) => ({
      ...prev,
      notes: { ...prev.notes, [courseId]: text },
    }));
  };

  const saveLessonExpansion = (
    courseId: string,
    lessonId: string,
    mode: LessonExpansionMode,
    content: string
  ) => {
    const key = `${courseId}:${lessonId}:${mode}`;
    setProgress((prev) => ({
      ...prev,
      expandedLessons: {
        ...(prev.expandedLessons ?? {}),
        [key]: content,
      },
    }));
  };

  const getLessonExpansion = (
    courseId: string,
    lessonId: string,
    mode: LessonExpansionMode
  ) => progress.expandedLessons?.[`${courseId}:${lessonId}:${mode}`];

  const toggleTccItem = (itemId: string) => {
    setProgress((prev) => ({
      ...prev,
      tccChecklist: {
        ...prev.tccChecklist,
        [itemId]: !prev.tccChecklist[itemId],
      },
    }));
  };

  const setTccTopic = (topic: string) => {
    setProgress((prev) => ({ ...prev, tccTopic: topic }));
  };

  const toggleElective = (courseId: string) => {
    setProgress((prev) => {
      const exists = prev.selectedElectives.includes(courseId);
      const next = exists
        ? prev.selectedElectives.filter((id) => id !== courseId)
        : [...prev.selectedElectives, courseId];
      return { ...prev, selectedElectives: next };
    });
  };

  const markVisitedCourse = (courseId: string) => {
    setProgress((prev) =>
      prev.lastVisitedCourseId === courseId
        ? prev
        : { ...prev, lastVisitedCourseId: courseId }
    );
  };

  const exportBackup = () =>
    JSON.stringify({ settings: { ...settings, geminiApiKey: '' }, progress }, null, 2);

  const importBackup = (json: string): boolean => {
    try {
      const parsed = JSON.parse(json);
      if (parsed.progress) {
        setProgress({ ...DEFAULT_PROGRESS, ...parsed.progress });
      }
      if (parsed.settings) {
        setSettings((prev) => ({ ...prev, ...parsed.settings, geminiApiKey: prev.geminiApiKey }));
      }
      return true;
    } catch {
      return false;
    }
  };

  const resetProgress = () => {
    setProgress(DEFAULT_PROGRESS);
  };

  const stats = useMemo(() => {
    const completedLessonCount = Object.values(progress.completedLessons).filter(Boolean).length;
    const quizList = Object.values(progress.quizResults);
    const quizzesPassedCount = quizList.filter((q) => q.passed).length;
    const averageQuizScore =
      quizList.length > 0
        ? Math.round(quizList.reduce((acc, q) => acc + q.percentage, 0) / quizList.length)
        : null;

    let completedCoursesCount = 0;
    let rawHours = 0;
    for (const course of COURSES) {
      const doneLessons = course.lessons.filter(
        (l) => progress.completedLessons[`${course.id}:${l.id}`]
      ).length;
      const quizOk = Boolean(progress.quizResults[course.id]?.passed);
      const frac = (doneLessons + (quizOk ? 1 : 0)) / (course.lessons.length + 1);
      rawHours += course.hours * frac;
      if (doneLessons === course.lessons.length && quizOk) {
        completedCoursesCount += 1;
      }
    }

    const accumulatedHours = Math.min(TOTAL_PROGRAM_HOURS, Math.round(rawHours));
    const overallPercent = Math.round(
      ((completedLessonCount + quizzesPassedCount) / (TOTAL_LESSONS + COURSES.length)) * 100
    );

    return {
      completedLessonCount,
      totalLessonCount: TOTAL_LESSONS,
      overallPercent,
      completedCoursesCount,
      accumulatedHours,
      averageQuizScore,
      quizzesPassedCount,
    };
  }, [progress]);

  return (
    <MbaContext.Provider
      value={{
        settings,
        progress,
        updateSettings,
        toggleTheme,
        toggleLessonComplete,
        isLessonCompleted,
        getCourseCompletion,
        saveQuizResult,
        saveNote,
        saveLessonExpansion,
        getLessonExpansion,
        toggleTccItem,
        setTccTopic,
        toggleElective,
        markVisitedCourse,
        exportBackup,
        importBackup,
        resetProgress,
        stats,
      }}
    >
      {children}
    </MbaContext.Provider>
  );
};

export const useMba = () => {
  const ctx = useContext(MbaContext);
  if (!ctx) throw new Error('useMba deve ser usado dentro de MbaProvider');
  return ctx;
};
