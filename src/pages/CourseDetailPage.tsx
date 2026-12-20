import React, { useEffect, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  BookMarked,
  BookOpen,
  Briefcase,
  Check,
  CheckCircle2,
  ChevronRight,
  Circle,
  Clock,
  Code2,
  Copy,
  FileText,
  GraduationCap,
  HelpCircle,
  Lightbulb,
  Loader2,
  MessageSquare,
  NotebookPen,
  RefreshCw,
  Send,
  Sparkles,
  Wrench,
  X,
} from 'lucide-react';
import { COURSE_MAP, COURSES } from '../data/courses';
import { MODULE_MAP } from '../data/modules';
import { PROFESSOR_MAP } from '../data/professors';
import { useMba } from '../context/MbaContext';
import { ProfessorAvatar } from '../components/ProfessorAvatar';
import { RichTextRenderer } from '../components/RichTextRenderer';
import { askProfessor, generateLessonExpansion } from '../services/professorAi';
import { ChatMessage, LessonExpansionMode } from '../types/mba';

type TabId = 'aulas' | 'ementa' | 'quiz' | 'notas' | 'tutor';

export const CourseDetailPage: React.FC = () => {
  const { courseId } = useParams<{ courseId: string }>();
  const [searchParams] = useSearchParams();
  const course = courseId ? COURSE_MAP[courseId] : undefined;

  const {
    settings,
    progress,
    toggleLessonComplete,
    isLessonCompleted,
    getCourseCompletion,
    saveQuizResult,
    saveNote,
    saveLessonExpansion,
    getLessonExpansion,
    markVisitedCourse,
  } = useMba();

  const [activeTab, setActiveTab] = useState<TabId>('aulas');
  const [activeLessonIndex, setActiveLessonIndex] = useState(0);
  const [copiedCode, setCopiedCode] = useState(false);
  const [copiedPrompt, setCopiedPrompt] = useState(false);

  // On-demand AI Masterclass / Beginner / Exercise state
  const [activeExpansionMode, setActiveExpansionMode] = useState<LessonExpansionMode | null>(null);
  const [expansionLoading, setExpansionLoading] = useState(false);
  const [expansionError, setExpansionError] = useState<string | null>(null);

  // Quiz local state
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  // AI Tutor local state
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [chatInput, setChatInput] = useState('');
  const [chatLoading, setChatLoading] = useState(false);

  useEffect(() => {
    if (!course) return;
    markVisitedCourse(course.id);
    const paramLesson = Number(searchParams.get('aula'));
    const paramTab = searchParams.get('tab') as TabId | null;
    if (paramLesson >= 1 && paramLesson <= course.lessons.length) {
      setActiveLessonIndex(paramLesson - 1);
    } else {
      setActiveLessonIndex(0);
    }
    if (paramTab && ['aulas', 'ementa', 'quiz', 'notas', 'tutor'].includes(paramTab)) {
      setActiveTab(paramTab);
    } else {
      setActiveTab('aulas');
    }
    setAnswers({});
    setQuizSubmitted(false);
    setActiveExpansionMode(null);
    setExpansionError(null);
    const prof = PROFESSOR_MAP[course.professorId];
    setMessages([
      {
        id: 'welcome',
        role: 'professor',
        text: prof.welcomeMessage,
        timestamp: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
        mode: 'offline',
      },
    ]);
  }, [course?.id, searchParams]);

  if (!course) {
    return (
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-navy-900 p-10 text-center space-y-4">
        <h1 className="font-editorial text-2xl font-bold">Cadeira não encontrada</h1>
        <Link
          to="/grade"
          className="inline-flex items-center gap-2 rounded-xl bg-amber-500 px-4 py-2 text-sm font-semibold text-navy-950"
        >
          <ArrowLeft className="h-4 w-4" />
          Voltar para a Grade Curricular
        </Link>
      </div>
    );
  }

  const prof = PROFESSOR_MAP[course.professorId];
  const mod = MODULE_MAP[course.moduleId];
  const comp = getCourseCompletion(course);
  const activeLesson = course.lessons[activeLessonIndex] ?? course.lessons[0];
  const lessonDone = isLessonCompleted(course.id, activeLesson.id);
  const prevQuizResult = progress.quizResults[course.id];

  const currentOrderIdx = COURSES.findIndex((c) => c.id === course.id);
  const nextCourse = currentOrderIdx >= 0 ? COURSES[currentOrderIdx + 1] : undefined;

  const handleCopy = async (text: string, setter: (v: boolean) => void) => {
    try {
      await navigator.clipboard.writeText(text);
      setter(true);
      setTimeout(() => setter(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  const handleOpenExpansion = async (mode: LessonExpansionMode, forceRegenerate = false) => {
    setActiveExpansionMode(mode);
    setExpansionError(null);
    const cached = getLessonExpansion(course.id, activeLesson.id, mode);
    if (cached && !forceRegenerate) return;

    setExpansionLoading(true);
    const res = await generateLessonExpansion({
      professor: prof,
      course,
      lesson: activeLesson,
      mode,
      apiKey: settings.geminiApiKey,
    });
    if (res.ok) {
      saveLessonExpansion(course.id, activeLesson.id, mode, res.content);
    } else {
      setExpansionError(res.content);
    }
    setExpansionLoading(false);
  };

  const activeExpansionContent = activeExpansionMode
    ? getLessonExpansion(course.id, activeLesson.id, activeExpansionMode)
    : undefined;

  const EXPANSION_MODES: {
    id: LessonExpansionMode;
    label: string;
    subtitle: string;
    icon: typeof BookMarked;
  }[] = [
    {
      id: 'masterclass',
      label: 'Aprofundar Aula (Masterclass)',
      subtitle: 'Aula completa (~25 min) com exemplos e armadilhas',
      icon: BookMarked,
    },
    {
      id: 'iniciante',
      label: 'Explicar do Zero (Didático)',
      subtitle: 'Analogias simples + glossário de todos os termos',
      icon: GraduationCap,
    },
    {
      id: 'exercicio',
      label: 'Exercício Prático Guiado',
      subtitle: 'Desafio real + dicas progressivas + gabarito',
      icon: Wrench,
    },
  ];

  const handleSubmitQuiz = () => {
    const score = course.quiz.reduce(
      (acc, q) => acc + (answers[q.id] === q.correctIndex ? 1 : 0),
      0
    );
    saveQuizResult(course.id, score, course.quiz.length);
    setQuizSubmitted(true);
  };

  const handleSendChat = async (questionText?: string) => {
    const q = (questionText ?? chatInput).trim();
    if (!q || chatLoading) return;

    const now = new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, role: 'user', text: q, timestamp: now, mode: 'offline' },
    ]);
    if (!questionText) setChatInput('');
    setChatLoading(true);

    const res = await askProfessor({
      professor: prof,
      course,
      activeLesson,
      question: q,
      apiKey: settings.geminiApiKey,
    });

    setMessages((prev) => [
      ...prev,
      {
        id: `p-${Date.now()}`,
        role: 'professor',
        text: res.text,
        timestamp: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
        mode: res.mode,
      },
    ]);
    setChatLoading(false);
  };

  const quizScoreNow = course.quiz.reduce(
    (acc, q) => acc + (answers[q.id] === q.correctIndex ? 1 : 0),
    0
  );
  const quizPctNow = Math.round((quizScoreNow / course.quiz.length) * 100);

  return (
    <div className="space-y-6">
      {/* Breadcrumb */}
      <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
        <Link
          to="/grade"
          className="inline-flex items-center gap-1.5 font-medium hover:text-amber-600 dark:hover:text-amber-400 transition"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Voltar para Grade Curricular
        </Link>
        <span className="font-mono">
          {course.code} · {mod.title}
        </span>
      </div>

      {/* Course Header */}
      <section className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-navy-900 p-6 sm:p-7 shadow-xs">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div className="space-y-3 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-md bg-amber-500/15 px-2.5 py-0.5 font-mono text-xs font-semibold text-amber-700 dark:text-amber-400">
                {course.code}
              </span>
              <span className="inline-flex items-center gap-1 rounded-md bg-slate-100 dark:bg-navy-800 px-2.5 py-0.5 text-xs font-medium text-slate-700 dark:text-slate-300">
                <Clock className="h-3.5 w-3.5" />
                {course.hours} horas
              </span>
              <span className="rounded-md bg-slate-100 dark:bg-navy-800 px-2.5 py-0.5 text-xs font-medium text-slate-700 dark:text-slate-300">
                {course.level}
              </span>
              {comp.isFullyCompleted && (
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Cadeira Concluída
                </span>
              )}
            </div>

            <h1 className="font-editorial text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white leading-tight">
              {course.title}
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {course.summary}
            </p>
          </div>

          {/* Professor mini card */}
          <div className="w-full lg:w-76 shrink-0 rounded-2xl border border-amber-500/20 bg-slate-50 dark:bg-navy-800/70 p-4">
            <div className="flex items-center gap-3">
              <ProfessorAvatar professor={prof} size="md" />
              <div className="min-w-0">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-amber-700 dark:text-amber-400">
                  Professor Titular
                </div>
                <div className="truncate font-editorial text-sm font-bold text-slate-900 dark:text-white">
                  {prof.name}
                </div>
                <div className="truncate text-[11px] text-slate-500 dark:text-slate-400">
                  {prof.academicTitle}
                </div>
              </div>
            </div>
            <div className="mt-3 pt-3 border-t border-slate-200/80 dark:border-slate-700/60 flex items-center justify-between text-xs">
              <span className="text-slate-500 dark:text-slate-400">Progresso</span>
              <span className="font-mono font-semibold text-amber-700 dark:text-amber-400">
                {comp.percent}%
              </span>
            </div>
            <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-navy-950">
              <div
                className="h-full rounded-full bg-amber-500 transition-all"
                style={{ width: `${comp.percent}%` }}
              />
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="mt-6 flex flex-wrap gap-2 border-t border-slate-100 dark:border-slate-800 pt-5">
          {[
            { id: 'aulas' as TabId, label: `Aulas (${course.lessons.length})`, icon: BookOpen },
            { id: 'ementa' as TabId, label: 'Ementa & Bibliografia', icon: FileText },
            {
              id: 'quiz' as TabId,
              label: prevQuizResult?.passed
                ? `Quiz (${prevQuizResult.percentage}%)`
                : 'Quiz Avaliativo',
              icon: HelpCircle,
            },
            { id: 'notas' as TabId, label: 'Minhas Anotações', icon: NotebookPen },
            { id: 'tutor' as TabId, label: 'Tutor IA (Professor)', icon: MessageSquare },
          ].map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => setActiveTab(id)}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition ${
                activeTab === id
                  ? 'bg-amber-500 text-navy-950 shadow-sm'
                  : 'bg-slate-100 dark:bg-navy-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200/80 dark:hover:bg-navy-700'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              {label}
            </button>
          ))}
        </div>
      </section>

      {/* TAB 1: AULAS */}
      {activeTab === 'aulas' && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Lesson selector */}
          <aside className="lg:col-span-4 space-y-2.5">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 px-1">
              Roteiro de Aulas
            </h2>
            {course.lessons.map((lesson, idx) => {
              const done = isLessonCompleted(course.id, lesson.id);
              const selected = idx === activeLessonIndex;
              return (
                <button
                  key={lesson.id}
                  type="button"
                  onClick={() => {
                    setActiveLessonIndex(idx);
                    setActiveExpansionMode(null);
                    setExpansionError(null);
                  }}
                  className={`flex w-full items-start gap-3 rounded-2xl border p-4 text-left transition ${
                    selected
                      ? 'border-amber-500 bg-amber-500/10 dark:bg-amber-500/10 shadow-xs'
                      : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-navy-900 hover:border-amber-500/40'
                  }`}
                >
                  {done ? (
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-500" />
                  ) : (
                    <Circle
                      className={`mt-0.5 h-5 w-5 shrink-0 ${
                        selected ? 'text-amber-500' : 'text-slate-400'
                      }`}
                    />
                  )}
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between text-[11px] font-mono text-slate-500 dark:text-slate-400">
                      <span>Aula {lesson.number}</span>
                      <span>{lesson.durationMinutes} min</span>
                    </div>
                    <div className="mt-1 text-sm font-semibold text-slate-900 dark:text-white leading-snug">
                      {lesson.title}
                    </div>
                  </div>
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => setActiveTab('quiz')}
              className="flex w-full items-center justify-between rounded-2xl border border-amber-500/30 bg-gradient-to-r from-amber-500/10 to-transparent p-4 text-left hover:border-amber-500 transition"
            >
              <div>
                <div className="text-xs font-semibold text-amber-800 dark:text-amber-300">
                  Avaliação da Cadeira
                </div>
                <div className="text-[11px] text-slate-600 dark:text-slate-400">
                  {prevQuizResult?.passed
                    ? `Aprovado com ${prevQuizResult.percentage}%`
                    : `${course.quiz.length} questões · nota mínima 70%`}
                </div>
              </div>
              <ChevronRight className="h-4 w-4 text-amber-500" />
            </button>
          </aside>

          {/* Lesson editorial reader */}
          <article className="lg:col-span-8 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-navy-900 p-6 sm:p-8 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100 dark:border-slate-800">
              <div>
                <span className="font-mono text-xs font-semibold text-amber-600 dark:text-amber-400">
                  AULA {activeLesson.number} DE {course.lessons.length} ·{' '}
                  {activeLesson.durationMinutes} MIN
                </span>
                <h2 className="mt-1 font-editorial text-2xl font-bold text-slate-900 dark:text-white">
                  {activeLesson.title}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => toggleLessonComplete(course.id, activeLesson.id)}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition ${
                  lessonDone
                    ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 ring-1 ring-emerald-500/40'
                    : 'bg-amber-500 text-navy-950 hover:brightness-105'
                }`}
              >
                <CheckCircle2 className="h-4 w-4" />
                {lessonDone ? 'Aula Concluída' : 'Marcar como Concluída'}
              </button>
            </div>

            <p className="rounded-xl bg-slate-50 dark:bg-navy-800/60 p-4 text-sm font-medium text-slate-700 dark:text-slate-200 border-l-4 border-amber-500">
              {activeLesson.summary}
            </p>

            {/* Body paragraphs */}
            <div className="space-y-4 text-[15px] leading-relaxed text-slate-700 dark:text-slate-300">
              {activeLesson.content.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>

            {/* Key takeaways */}
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-navy-950/60 p-5 space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-700 dark:text-amber-400">
                <Lightbulb className="h-4 w-4" />
                Pontos-Chave para Levar à Prática
              </div>
              <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
                {activeLesson.keyTakeaways.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Practical Example / Code */}
            <div className="overflow-hidden rounded-2xl border border-slate-800 bg-[#0b1220] text-slate-100">
              <div className="flex items-center justify-between border-b border-slate-800 bg-navy-900/90 px-4 py-2.5">
                <div className="flex items-center gap-2 text-xs font-semibold text-amber-300">
                  <Code2 className="h-4 w-4" />
                  <span>{activeLesson.practicalExample.title}</span>
                  <span className="rounded bg-slate-800 px-1.5 py-0.5 font-mono text-[10px] uppercase text-slate-400">
                    {activeLesson.practicalExample.language}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(activeLesson.practicalExample.code, setCopiedCode)}
                  className="inline-flex items-center gap-1 rounded-lg bg-slate-800 px-2.5 py-1 text-[11px] font-medium text-slate-200 hover:bg-slate-700 transition"
                >
                  {copiedCode ? (
                    <>
                      <Check className="h-3 w-3 text-emerald-400" />
                      Copiado
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      Copiar
                    </>
                  )}
                </button>
              </div>
              <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-slate-200">
                <code>{activeLesson.practicalExample.code}</code>
              </pre>
              <div className="border-t border-slate-800 bg-navy-950/70 px-4 py-3 text-xs text-slate-400">
                <strong className="text-slate-200">Comentário técnico:</strong>{' '}
                {activeLesson.practicalExample.explanation}
              </div>
            </div>

            {/* Case Study */}
            <div className="rounded-2xl border border-sky-500/25 bg-sky-50/60 dark:bg-sky-500/10 p-5 space-y-2">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-sky-800 dark:text-sky-300">
                <Briefcase className="h-4 w-4" />
                Estudo de Caso · {activeLesson.caseStudy.company}
              </div>
              <h3 className="font-editorial text-base font-bold text-slate-900 dark:text-white">
                {activeLesson.caseStudy.title}
              </h3>
              <p className="text-xs text-slate-700 dark:text-slate-300">
                <strong>Cenário:</strong> {activeLesson.caseStudy.scenario}
              </p>
              <p className="text-xs text-slate-700 dark:text-slate-200">
                <strong>Impacto:</strong> {activeLesson.caseStudy.impact}
              </p>
            </div>

            {/* Professor Note */}
            <div className="flex items-start gap-3.5 rounded-2xl border border-amber-500/25 bg-amber-50/70 dark:bg-amber-500/10 p-4">
              <ProfessorAvatar professor={prof} size="sm" />
              <div className="text-xs leading-relaxed text-slate-700 dark:text-amber-100">
                <div className="font-semibold text-amber-900 dark:text-amber-300 mb-0.5">
                  Nota de {prof.name}
                </div>
                {activeLesson.professorNote}
              </div>
            </div>

            {/* AI Masterclass / Beginner / Guided Exercise Studio */}
            <div className="rounded-2xl border border-amber-500/35 bg-gradient-to-br from-amber-500/10 via-transparent to-sky-500/5 p-5 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                <div>
                  <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-amber-700 dark:text-amber-400">
                    <Sparkles className="h-3.5 w-3.5" />
                    Aprofundamento Sob Demanda com {prof.name}
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                    Expanda esta aula no nível que você precisa — o conteúdo gerado fica salvo
                    automaticamente no seu navegador.
                  </p>
                </div>
                {!settings.geminiApiKey && (
                  <Link
                    to="/certificado"
                    className="text-xs font-semibold text-amber-700 dark:text-amber-400 underline shrink-0"
                  >
                    Conectar Gemini API →
                  </Link>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {EXPANSION_MODES.map(({ id, label, subtitle, icon: Icon }) => {
                  const hasCached = Boolean(getLessonExpansion(course.id, activeLesson.id, id));
                  const isActiveMode = activeExpansionMode === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      disabled={expansionLoading}
                      onClick={() => handleOpenExpansion(id)}
                      className={`flex flex-col items-start rounded-xl border p-3.5 text-left transition ${
                        isActiveMode
                          ? 'border-amber-500 bg-amber-500/15 shadow-xs'
                          : 'border-slate-200 dark:border-slate-700/80 bg-white/80 dark:bg-navy-900/90 hover:border-amber-500/50'
                      }`}
                    >
                      <div className="flex w-full items-center justify-between gap-2">
                        <Icon className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                        {hasCached && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-semibold text-emerald-700 dark:text-emerald-300">
                            <Check className="h-2.5 w-2.5" />
                            Salvo
                          </span>
                        )}
                      </div>
                      <div className="mt-2 text-xs font-bold text-slate-900 dark:text-white">
                        {label}
                      </div>
                      <div className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400 leading-snug">
                        {subtitle}
                      </div>
                    </button>
                  );
                })}
              </div>

              {activeExpansionMode && (
                <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-navy-950/90 p-5 sm:p-6 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
                    <div className="flex items-center gap-2 text-xs font-semibold text-amber-700 dark:text-amber-300">
                      <Sparkles className="h-4 w-4" />
                      {EXPANSION_MODES.find((m) => m.id === activeExpansionMode)?.label} · Aula{' '}
                      {activeLesson.number}
                    </div>
                    <div className="flex items-center gap-2">
                      {activeExpansionContent && !expansionLoading && (
                        <button
                          type="button"
                          onClick={() => handleOpenExpansion(activeExpansionMode, true)}
                          className="inline-flex items-center gap-1 rounded-lg border border-slate-200 dark:border-slate-700 px-2.5 py-1 text-[11px] font-medium text-slate-600 dark:text-slate-300 hover:border-amber-500/50 transition"
                        >
                          <RefreshCw className="h-3 w-3" />
                          Gerar nova versão
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => {
                          setActiveExpansionMode(null);
                          setExpansionError(null);
                        }}
                        className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 dark:hover:bg-navy-800 hover:text-slate-600 dark:hover:text-slate-200"
                        aria-label="Fechar painel"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  {expansionLoading ? (
                    <div className="flex items-center gap-3 py-8 justify-center text-sm text-slate-500 dark:text-slate-400">
                      <Loader2 className="h-5 w-5 animate-spin text-amber-500" />
                      <span>
                        {prof.name} está preparando seu material completo para esta aula...
                      </span>
                    </div>
                  ) : expansionError ? (
                    <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-4 text-xs text-rose-700 dark:text-rose-300">
                      <RichTextRenderer content={expansionError} />
                    </div>
                  ) : activeExpansionContent ? (
                    <RichTextRenderer content={activeExpansionContent} />
                  ) : null}
                </div>
              )}
            </div>

            {/* Prev / Next lesson footer */}
            <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800">
              <button
                type="button"
                disabled={activeLessonIndex === 0}
                onClick={() => {
                  setActiveLessonIndex((i) => Math.max(0, i - 1));
                  setActiveExpansionMode(null);
                  setExpansionError(null);
                }}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 px-4 py-2 text-xs font-semibold disabled:opacity-40 hover:border-amber-500/50 transition"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Aula Anterior
              </button>

              {activeLessonIndex < course.lessons.length - 1 ? (
                <button
                  type="button"
                  onClick={() => {
                    setActiveLessonIndex((i) => i + 1);
                    setActiveExpansionMode(null);
                    setExpansionError(null);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-navy-900 dark:bg-amber-500 px-4 py-2 text-xs font-semibold text-white dark:text-navy-950 hover:opacity-90 transition"
                >
                  Próxima Aula
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setActiveTab('quiz')}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-amber-500 px-4 py-2 text-xs font-semibold text-navy-950 hover:brightness-105 transition"
                >
                  Ir para o Quiz Avaliativo
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </article>
        </div>
      )}

      {/* TAB 2: EMENTA & BIBLIOGRAFIA */}
      {activeTab === 'ementa' && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-navy-900 p-6 sm:p-8 space-y-6">
            <div>
              <h2 className="font-editorial text-xl font-bold text-slate-900 dark:text-white mb-3">
                Conteúdo Programático (Ementa)
              </h2>
              <ol className="space-y-2.5 text-sm text-slate-700 dark:text-slate-300">
                {course.syllabus.map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-amber-500/15 font-mono text-xs font-bold text-amber-700 dark:text-amber-400">
                      {i + 1}
                    </span>
                    <span className="pt-0.5">{item}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
              <h3 className="font-editorial text-lg font-bold text-slate-900 dark:text-white mb-3">
                Objetivos de Aprendizagem
              </h3>
              <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
                {course.objectives.map((obj, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
              <h3 className="font-editorial text-lg font-bold text-slate-900 dark:text-white mb-3">
                Bibliografia Recomendada
              </h3>
              <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                {course.bibliography.map((ref, i) => (
                  <li key={i} className="rounded-lg bg-slate-50 dark:bg-navy-950/60 p-3">
                    {ref}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="space-y-4">
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-navy-900 p-6 space-y-4">
              <div className="flex items-center gap-3">
                <ProfessorAvatar professor={prof} size="lg" />
                <div>
                  <div className="text-[11px] font-semibold uppercase text-amber-600 dark:text-amber-400">
                    Docente Responsável
                  </div>
                  <div className="font-editorial text-base font-bold text-slate-900 dark:text-white">
                    {prof.name}
                  </div>
                  <div className="text-xs text-slate-500">{prof.academicTitle}</div>
                </div>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                {prof.bio}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {course.competencies.map((c) => (
                  <span
                    key={c}
                    className="rounded-md bg-amber-500/10 px-2.5 py-1 text-[11px] font-medium text-amber-800 dark:text-amber-300"
                  >
                    {c}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: QUIZ AVALIATIVO */}
      {activeTab === 'quiz' && (
        <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-navy-900 p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-4 border-b border-slate-100 dark:border-slate-800">
            <div>
              <h2 className="font-editorial text-2xl font-bold text-slate-900 dark:text-white">
                Quiz Avaliativo · {course.shortTitle}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Responda às {course.quiz.length} questões conceituais e práticas. Nota mínima para
                aprovação na cadeira: 70%.
              </p>
            </div>
            {prevQuizResult && (
              <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-2 text-xs">
                Melhor nota registrada:{' '}
                <strong className="text-amber-700 dark:text-amber-300">
                  {prevQuizResult.percentage}%
                </strong>{' '}
                ({prevQuizResult.passed ? 'Aprovado' : 'Tente novamente'})
              </div>
            )}
          </div>

          <div className="space-y-6">
            {course.quiz.map((q, qIdx) => {
              const selected = answers[q.id];
              return (
                <div
                  key={q.id}
                  className="rounded-2xl border border-slate-200 dark:border-slate-800 p-5 space-y-3"
                >
                  <div className="text-sm font-semibold text-slate-900 dark:text-white">
                    <span className="font-mono text-amber-600 dark:text-amber-400 mr-2">
                      Q{qIdx + 1}.
                    </span>
                    {q.question}
                  </div>
                  <div className="space-y-2">
                    {q.options.map((opt, oIdx) => {
                      const isChosen = selected === oIdx;
                      const isCorrect = oIdx === q.correctIndex;
                      let stateStyle =
                        'border-slate-200 dark:border-slate-800 hover:border-amber-500/40';
                      if (quizSubmitted) {
                        if (isCorrect) {
                          stateStyle =
                            'border-emerald-500 bg-emerald-500/10 text-emerald-900 dark:text-emerald-200';
                        } else if (isChosen && !isCorrect) {
                          stateStyle =
                            'border-rose-500 bg-rose-500/10 text-rose-900 dark:text-rose-200';
                        }
                      } else if (isChosen) {
                        stateStyle =
                          'border-amber-500 bg-amber-500/10 text-amber-900 dark:text-amber-200';
                      }

                      return (
                        <button
                          key={oIdx}
                          type="button"
                          disabled={quizSubmitted}
                          onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: oIdx }))}
                          className={`flex w-full items-center gap-3 rounded-xl border px-4 py-3 text-left text-xs sm:text-sm transition ${stateStyle}`}
                        >
                          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-current font-mono text-[11px] font-bold">
                            {String.fromCharCode(65 + oIdx)}
                          </span>
                          <span>{opt}</span>
                        </button>
                      );
                    })}
                  </div>
                  {quizSubmitted && (
                    <div className="rounded-xl bg-slate-50 dark:bg-navy-950/70 p-3.5 text-xs text-slate-600 dark:text-slate-300">
                      <strong className="text-amber-700 dark:text-amber-400">Explicação:</strong>{' '}
                      {q.explanation}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-100 dark:border-slate-800">
            {!quizSubmitted ? (
              <button
                type="button"
                disabled={Object.keys(answers).length < course.quiz.length}
                onClick={handleSubmitQuiz}
                className="rounded-xl bg-amber-500 px-6 py-2.5 text-sm font-semibold text-navy-950 disabled:opacity-40 hover:brightness-105 transition"
              >
                Finalizar e Corrigir Quiz
              </button>
            ) : (
              <div className="flex flex-wrap items-center gap-4">
                <div
                  className={`rounded-xl px-4 py-2 text-sm font-semibold ${
                    quizPctNow >= 70
                      ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                      : 'bg-rose-500/15 text-rose-700 dark:text-rose-300'
                  }`}
                >
                  Resultado: {quizScoreNow}/{course.quiz.length} ({quizPctNow}%) —{' '}
                  {quizPctNow >= 70 ? 'Aprovado!' : 'Abaixo de 70%'}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setAnswers({});
                    setQuizSubmitted(false);
                  }}
                  className="rounded-xl border border-slate-200 dark:border-slate-700 px-4 py-2 text-xs font-semibold hover:border-amber-500/50"
                >
                  Refazer Quiz
                </button>
                {nextCourse && (
                  <Link
                    to={`/cadeira/${nextCourse.id}`}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-navy-900 dark:bg-amber-500 px-4 py-2 text-xs font-semibold text-white dark:text-navy-950"
                  >
                    Próxima Cadeira ({nextCourse.code})
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 4: ANOTAÇÕES PESSOAIS */}
      {activeTab === 'notas' && (
        <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-navy-900 p-6 sm:p-8 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-editorial text-2xl font-bold text-slate-900 dark:text-white">
                Caderno de Anotações · {course.shortTitle}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Suas anotações ficam salvas automaticamente no navegador e são incluídas no backup
                JSON.
              </p>
            </div>
            <span className="rounded-lg bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-400">
              Auto-save ativo
            </span>
          </div>

          <textarea
            rows={12}
            value={progress.notes[course.id] ?? ''}
            onChange={(e) => saveNote(course.id, e.target.value)}
            placeholder="Registre insights, fórmulas, ideias de aplicação na sua empresa ou dúvidas para levar ao Tutor IA..."
            className="w-full rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-navy-950 p-4 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:border-amber-500 focus:outline-none leading-relaxed"
          />
        </div>
      )}

      {/* TAB 5: TUTOR IA (PROFESSOR) */}
      {activeTab === 'tutor' && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-4 space-y-4">
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-navy-900 p-5 space-y-3">
              <div className="flex items-center gap-3">
                <ProfessorAvatar professor={prof} size="md" />
                <div>
                  <div className="font-editorial text-base font-bold text-slate-900 dark:text-white">
                    {prof.name}
                  </div>
                  <div className="text-xs text-amber-700 dark:text-amber-400">
                    {settings.geminiApiKey ? 'Modo Gemini API Ao Vivo' : 'Modo Estudo Guiado Offline'}
                  </div>
                </div>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                {prof.teachingStyle}
              </p>
              <button
                type="button"
                onClick={() => handleCopy(prof.systemPrompt, setCopiedPrompt)}
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-amber-500/40 bg-amber-500/10 py-2 text-xs font-semibold text-amber-800 dark:text-amber-300 hover:bg-amber-500/20 transition"
              >
                {copiedPrompt ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-500" />
                    System Prompt Copiado!
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    Copiar System Prompt do Professor
                  </>
                )}
              </button>
              {!settings.geminiApiKey && (
                <Link
                  to="/certificado"
                  className="block text-center text-[11px] font-medium text-slate-500 hover:text-amber-500 underline"
                >
                  Configurar chave Gemini API para chat livre →
                </Link>
              )}
            </div>

            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-navy-900 p-5 space-y-2.5">
              <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                <Sparkles className="h-3.5 w-3.5 text-amber-500" />
                Perguntas Sugeridas
              </div>
              {prof.suggestedQuestions.map((sq, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleSendChat(sq.question)}
                  className="w-full rounded-xl border border-slate-200 dark:border-slate-800 p-3 text-left text-xs text-slate-700 dark:text-slate-300 hover:border-amber-500/50 hover:bg-amber-500/5 transition"
                >
                  {sq.question}
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-8 flex flex-col rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-navy-900 overflow-hidden min-h-[480px]">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 px-5 py-3.5">
              <div className="flex items-center gap-2 text-sm font-semibold">
                <GraduationCap className="h-4 w-4 text-amber-500" />
                Plantão de Dúvidas — {course.shortTitle}
              </div>
              <span className="rounded-full bg-slate-100 dark:bg-navy-800 px-2.5 py-0.5 text-[11px] font-mono text-slate-600 dark:text-slate-300">
                Contexto: Aula {activeLesson.number}
              </span>
            </div>

            <div className="flex-1 space-y-4 overflow-y-auto p-5 max-h-[460px]">
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`flex gap-3 ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  {m.role === 'professor' && <ProfessorAvatar professor={prof} size="sm" />}
                  <div
                    className={`max-w-[82%] rounded-2xl px-4 py-3 text-xs sm:text-sm leading-relaxed whitespace-pre-line ${
                      m.role === 'user'
                        ? 'bg-amber-500 text-navy-950 font-medium'
                        : 'bg-slate-100 dark:bg-navy-800 text-slate-800 dark:text-slate-200'
                    }`}
                  >
                    {m.text}
                    <div
                      className={`mt-1.5 text-[10px] ${
                        m.role === 'user' ? 'text-navy-900/70' : 'text-slate-400'
                      }`}
                    >
                      {m.timestamp}
                      {m.role === 'professor' && m.mode === 'gemini' ? ' · Gemini Live' : ''}
                    </div>
                  </div>
                </div>
              ))}
              {chatLoading && (
                <div className="flex items-center gap-2 text-xs text-slate-400 pl-12">
                  {prof.name} está formulando a resposta...
                </div>
              )}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendChat();
              }}
              className="flex items-center gap-2 border-t border-slate-100 dark:border-slate-800 p-3.5 bg-slate-50/70 dark:bg-navy-950/60"
            >
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder={`Pergunte algo para ${prof.name}...`}
                className="flex-1 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-navy-900 px-4 py-2.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-amber-500 focus:outline-none"
              />
              <button
                type="submit"
                disabled={!chatInput.trim() || chatLoading}
                className="inline-flex items-center gap-1.5 rounded-xl bg-amber-500 px-4 py-2.5 text-sm font-semibold text-navy-950 disabled:opacity-40 hover:brightness-105 transition"
              >
                <Send className="h-4 w-4" />
                Enviar
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
