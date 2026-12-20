import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  Compass,
  GraduationCap,
  Sparkles,
  TrendingUp,
  Users,
} from 'lucide-react';
import { useMba } from '../context/MbaContext';
import { COURSE_MAP, COURSES, TOTAL_PROGRAM_HOURS } from '../data/courses';
import { MODULES } from '../data/modules';
import { PROFESSOR_MAP } from '../data/professors';
import { ProfessorAvatar } from '../components/ProfessorAvatar';

export const DashboardPage: React.FC = () => {
  const { settings, progress, stats, getCourseCompletion, isLessonCompleted, updateSettings } =
    useMba();

  const continueCourse =
    (progress.lastVisitedCourseId && COURSE_MAP[progress.lastVisitedCourseId]) ||
    COURSES[0];
  const continueProf = PROFESSOR_MAP[continueCourse.professorId];
  const continueProgress = getCourseCompletion(continueCourse);

  // Compute the exact next daily mission across the entire MBA
  const dailyMission = (() => {
    for (const course of COURSES) {
      for (const lesson of course.lessons) {
        if (!isLessonCompleted(course.id, lesson.id)) {
          return {
            type: 'lesson' as const,
            course,
            lesson,
            professor: PROFESSOR_MAP[course.professorId],
            url: `/cadeira/${course.id}?aula=${lesson.number}&tab=aulas`,
            estimatedMinutes: lesson.durationMinutes,
          };
        }
      }
      if (!progress.quizResults[course.id]?.passed) {
        return {
          type: 'quiz' as const,
          course,
          lesson: null,
          professor: PROFESSOR_MAP[course.professorId],
          url: `/cadeira/${course.id}?tab=quiz`,
          estimatedMinutes: 20,
        };
      }
    }
    return null;
  })();

  const remainingLessons = stats.totalLessonCount - stats.completedLessonCount;
  const remainingMinutes = remainingLessons * 50 + (COURSES.length - stats.quizzesPassedCount) * 20;
  const daysToFinish = Math.max(
    1,
    Math.ceil(remainingMinutes / Math.max(15, settings.dailyMinutesGoal || 45))
  );

  return (
    <div className="space-y-8">
      {/* Executive Hero Banner */}
      <section className="relative overflow-hidden rounded-3xl border border-amber-500/25 bg-gradient-to-br from-navy-900 via-navy-800 to-navy-950 p-6 sm:p-8 text-white shadow-xl">
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-amber-500/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 left-1/3 h-64 w-64 rounded-full bg-sky-500/10 blur-3xl" />

        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-500/10 px-3.5 py-1 text-xs font-medium text-amber-300">
              <Sparkles className="h-3.5 w-3.5" />
              Grade Curricular Espelhada no ICMC-USP · 450h · 18 Cadeiras
            </div>
            <h1 className="font-editorial text-2xl sm:text-4xl font-bold tracking-tight text-white">
              Bem-vindo(a), {settings.studentName}
            </h1>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              {settings.institutionName} — Programa completo de pós-graduação digital em{' '}
              <span className="text-amber-300 font-medium">
                Inteligência Artificial e Big Data
              </span>
              , estruturado em 4 módulos progressivos com corpo docente exclusivo, 72 aulas
              práticas, quizzes avaliativos e tutores de IA.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                to={`/cadeira/${continueCourse.id}`}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 px-5 py-2.5 text-sm font-semibold text-navy-950 shadow-lg shadow-amber-500/20 hover:brightness-105 transition"
              >
                Continuar Estudos
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/grade"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-medium text-white hover:bg-white/10 transition"
              >
                <BookOpen className="h-4 w-4 text-amber-300" />
                Explorar Ementa Completa
              </Link>
            </div>
          </div>

          {/* Resume Card */}
          <div className="w-full lg:w-80 rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-md">
            <div className="flex items-center justify-between text-xs uppercase tracking-wider text-amber-300/90 font-semibold mb-3">
              <span>Retomar Cadeira</span>
              <span>{continueCourse.code}</span>
            </div>
            <h3 className="font-editorial text-lg font-semibold text-white leading-snug">
              {continueCourse.title}
            </h3>
            <div className="mt-3 flex items-center gap-3">
              <ProfessorAvatar professor={continueProf} size="sm" />
              <div className="min-w-0">
                <div className="truncate text-xs font-medium text-slate-200">
                  {continueProf.name}
                </div>
                <div className="truncate text-[11px] text-slate-400">
                  {continueCourse.hours}h · {continueProgress.completedLessons}/
                  {continueProgress.totalLessons} aulas
                </div>
              </div>
            </div>
            <div className="mt-4">
              <div className="flex justify-between text-[11px] text-slate-300 mb-1">
                <span>Andamento</span>
                <span className="font-semibold text-amber-300">{continueProgress.percent}%</span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-navy-950/80">
                <div
                  className="h-full rounded-full bg-amber-400 transition-all"
                  style={{ width: `${continueProgress.percent}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Daily Guided Study Mission */}
      {dailyMission && (
        <section className="rounded-3xl border border-amber-500/35 bg-white dark:bg-navy-900 p-6 sm:p-7 shadow-sm space-y-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-700 dark:text-amber-400">
                <Compass className="h-4 w-4" />
                Guia Diário · Sua Missão de Hoje
              </div>
              <h2 className="font-editorial text-2xl font-bold text-slate-900 dark:text-white">
                {dailyMission.type === 'lesson' && dailyMission.lesson
                  ? `${dailyMission.course.code} · Aula ${dailyMission.lesson.number}: ${dailyMission.lesson.title}`
                  : `${dailyMission.course.code} · Quiz Avaliativo: ${dailyMission.course.shortTitle}`}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                Cadeira: <strong>{dailyMission.course.title}</strong> · com{' '}
                {dailyMission.professor.name} · tempo estimado:{' '}
                <strong>{dailyMission.estimatedMinutes} min</strong>
              </p>
            </div>

            <Link
              to={dailyMission.url}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-amber-500 px-5 py-3 text-sm font-semibold text-navy-950 shadow-md hover:brightness-105 transition shrink-0"
            >
              Começar Sessão de Hoje
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Pace selector + 4-step daily routine */}
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 pt-4 border-t border-slate-100 dark:border-slate-800">
            <div className="lg:col-span-5 rounded-2xl bg-slate-50 dark:bg-navy-950/70 p-4 border border-slate-200/70 dark:border-slate-800 space-y-3">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
                <span className="flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5 text-amber-500" />
                  Seu ritmo diário de estudo
                </span>
                <span className="font-mono text-amber-700 dark:text-amber-400">
                  ~{daysToFinish} dias p/ concluir
                </span>
              </div>
              <div className="grid grid-cols-4 gap-2">
                {[30, 45, 60, 90].map((min) => (
                  <button
                    key={min}
                    type="button"
                    onClick={() => updateSettings({ dailyMinutesGoal: min })}
                    className={`rounded-xl py-2 text-xs font-semibold transition ${
                      (settings.dailyMinutesGoal || 45) === min
                        ? 'bg-amber-500 text-navy-950 shadow-xs'
                        : 'bg-white dark:bg-navy-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-amber-500/40'
                    }`}
                  >
                    {min} min
                  </button>
                ))}
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Meta recomendada: <strong>45 min/dia</strong> (segunda a sexta = 1 aula por dia +
                quiz no fim da semana).
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
              {[
                {
                  step: '1. Leitura Ativa (20 min)',
                  desc: 'Abra a aula de hoje, leia os conceitos e os Pontos-Chave.',
                },
                {
                  step: '2. Prática & Caso (10 min)',
                  desc: 'Analise o bloco de código/framework e o Estudo de Caso real.',
                },
                {
                  step: '3. Plantão Tutor IA (10 min)',
                  desc: 'Vá na aba "Tutor IA" e tire 1 dúvida aplicando ao seu trabalho.',
                },
                {
                  step: '4. Consolidar (5 min)',
                  desc: 'Escreva 3 linhas em "Minhas Anotações" e clique em Marcar como Concluída.',
                },
              ].map((item) => (
                <div
                  key={item.step}
                  className="rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/70 dark:bg-navy-800/40 p-3"
                >
                  <div className="font-semibold text-amber-700 dark:text-amber-400">
                    {item.step}
                  </div>
                  <div className="mt-0.5 text-slate-600 dark:text-slate-300 leading-relaxed">
                    {item.desc}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* KPIs */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          {
            label: 'Progresso Global',
            value: `${stats.overallPercent}%`,
            sub: `${stats.completedLessonCount} de ${stats.totalLessonCount} aulas concluídas`,
            icon: TrendingUp,
          },
          {
            label: 'Carga Horária Cumprida',
            value: `${stats.accumulatedHours}h`,
            sub: `Meta oficial: ${TOTAL_PROGRAM_HOURS}h (15 meses)`,
            icon: Clock,
          },
          {
            label: 'Cadeiras Concluídas',
            value: `${stats.completedCoursesCount} / 18`,
            sub: `${stats.quizzesPassedCount} quizzes aprovados (>= 70%)`,
            icon: CheckCircle2,
          },
          {
            label: 'Média dos Quizzes',
            value: stats.averageQuizScore !== null ? `${stats.averageQuizScore}%` : '—',
            sub: stats.averageQuizScore !== null ? 'Desempenho avaliativo' : 'Faça seu 1º quiz',
            icon: Award,
          },
        ].map(({ label, value, sub, icon: Icon }) => (
          <div
            key={label}
            className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-navy-900 p-5 shadow-xs"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {label}
              </span>
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400">
                <Icon className="h-4 w-4" />
              </div>
            </div>
            <div className="mt-3 font-editorial text-3xl font-bold text-slate-900 dark:text-white">
              {value}
            </div>
            <div className="mt-1 text-xs text-slate-500 dark:text-slate-400">{sub}</div>
          </div>
        ))}
      </section>

      {/* Modules Overview */}
      <section className="space-y-4">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="font-editorial text-2xl font-bold text-slate-900 dark:text-white">
              Arquitetura Curricular do MBA
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Estrutura progressiva baseada no MBA em Inteligência Artificial e Big Data (ICMC-USP)
            </p>
          </div>
          <Link
            to="/grade"
            className="hidden sm:inline-flex items-center gap-1.5 text-sm font-semibold text-amber-700 dark:text-amber-400 hover:underline"
          >
            Ver todas as 18 cadeiras
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {MODULES.map((mod) => {
            const modCourses = COURSES.filter((c) => c.moduleId === mod.id);
            const avgModPercent = Math.round(
              modCourses.reduce((acc, c) => acc + getCourseCompletion(c).percent, 0) /
                modCourses.length
            );

            return (
              <Link
                key={mod.id}
                to={`/grade?modulo=${mod.id}`}
                className="group rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-navy-900 p-6 hover:border-amber-500/50 transition-all shadow-xs"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="rounded-md bg-amber-500/15 px-2 py-0.5 font-mono text-xs font-semibold text-amber-700 dark:text-amber-400">
                        {mod.code}
                      </span>
                      <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        {mod.hoursLabel}
                      </span>
                    </div>
                    <h3 className="mt-2 font-editorial text-xl font-bold text-slate-900 dark:text-white group-hover:text-amber-600 dark:group-hover:text-amber-300 transition-colors">
                      {mod.title}
                    </h3>
                    <p className="text-xs font-medium text-amber-700 dark:text-amber-400/90 mt-0.5">
                      {mod.subtitle}
                    </p>
                  </div>
                  <span className="font-mono text-sm font-semibold text-slate-700 dark:text-slate-300">
                    {avgModPercent}%
                  </span>
                </div>

                <p className="mt-3 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {mod.description}
                </p>

                <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-navy-950">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-amber-500 to-amber-300 transition-all"
                    style={{ width: `${avgModPercent}%` }}
                  />
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {modCourses.slice(0, 4).map((c) => (
                    <span
                      key={c.id}
                      className="rounded-lg bg-slate-100 dark:bg-navy-800 px-2.5 py-1 text-[11px] font-medium text-slate-700 dark:text-slate-300"
                    >
                      {c.shortTitle}
                    </span>
                  ))}
                  {modCourses.length > 4 && (
                    <span className="rounded-lg bg-amber-500/10 px-2.5 py-1 text-[11px] font-semibold text-amber-700 dark:text-amber-300">
                      +{modCourses.length - 4} cadeiras
                    </span>
                  )}
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Faculty Highlight & Academic Reference */}
      <section className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-navy-900 p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2.5">
              <Users className="h-5 w-5 text-amber-500" />
              <h3 className="font-editorial text-lg font-bold text-slate-900 dark:text-white">
                Corpo Docente Titular (18 Especialistas)
              </h3>
            </div>
            <Link
              to="/professores"
              className="text-xs font-semibold text-amber-700 dark:text-amber-400 hover:underline"
            >
              Conhecer todos →
            </Link>
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
            Cada cadeira conta com um professor especialista próprio, com estilo didático
            dedicado, notas práticas nas aulas e modo Tutor IA interativo.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {COURSES.slice(0, 6).map((c) => {
              const prof = PROFESSOR_MAP[c.professorId];
              return (
                <Link
                  key={prof.id}
                  to={`/cadeira/${c.id}`}
                  className="flex items-center gap-2.5 rounded-xl border border-slate-200/80 dark:border-slate-800 p-2.5 hover:border-amber-500/40 transition"
                >
                  <ProfessorAvatar professor={prof} size="sm" />
                  <div className="min-w-0">
                    <div className="truncate text-xs font-semibold text-slate-900 dark:text-slate-100">
                      {prof.name.replace(/^(Profa?\. (Dra?\.|Me\.|Ma\.) )/, '')}
                    </div>
                    <div className="truncate text-[11px] text-slate-500 dark:text-slate-400">
                      {c.shortTitle}
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        <div className="rounded-2xl border border-amber-500/25 bg-amber-50/70 dark:bg-amber-500/5 p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-amber-800 dark:text-amber-300 font-semibold text-xs uppercase tracking-wider mb-2">
              <GraduationCap className="h-4 w-4" />
              Referência Acadêmica
            </div>
            <h3 className="font-editorial text-lg font-bold text-slate-900 dark:text-white">
              Espelhamento ICMC-USP
            </h3>
            <p className="mt-2 text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
              A arquitetura modular (Nivelamento, Fundamentação, Avançado com 8 eletivas e
              Soluções/TCC) e os eixos programáticos deste MBA digital foram estruturados com
              referência no <strong>MBA em Inteligência Artificial e Big Data do ICMC-USP</strong>{' '}
              (São Carlos), acompanhados de corpo docente fictício autoral e material didático
              original para fins de estudo pessoal e organização educacional.
            </p>
          </div>
          <Link
            to="/certificado"
            className="mt-4 inline-flex items-center justify-center gap-2 rounded-xl bg-navy-900 dark:bg-amber-500 px-4 py-2.5 text-xs font-semibold text-white dark:text-navy-950 hover:opacity-90 transition"
          >
            <Award className="h-4 w-4" />
            Personalizar Portal &amp; Certificado
          </Link>
        </div>
      </section>
    </div>
  );
};
