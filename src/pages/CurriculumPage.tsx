import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  Search,
  Star,
} from 'lucide-react';
import { COURSES } from '../data/courses';
import { MODULES, MODULE_MAP } from '../data/modules';
import { PROFESSOR_MAP } from '../data/professors';
import { useMba } from '../context/MbaContext';
import { ModuleId } from '../types/mba';
import { ProfessorAvatar } from '../components/ProfessorAvatar';

export const CurriculumPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialMod = (searchParams.get('modulo') as ModuleId | 'todos') || 'todos';
  const [selectedModule, setSelectedModule] = useState<ModuleId | 'todos'>(initialMod);
  const [query, setQuery] = useState('');

  const { getCourseCompletion, progress, toggleElective } = useMba();

  const handleModuleSelect = (mod: ModuleId | 'todos') => {
    setSelectedModule(mod);
    if (mod === 'todos') {
      searchParams.delete('modulo');
    } else {
      searchParams.set('modulo', mod);
    }
    setSearchParams(searchParams, { replace: true });
  };

  const filteredCourses = useMemo(() => {
    const q = query.trim().toLowerCase();
    return COURSES.filter((course) => {
      if (selectedModule !== 'todos' && course.moduleId !== selectedModule) return false;
      if (!q) return true;
      const prof = PROFESSOR_MAP[course.professorId];
      return (
        course.title.toLowerCase().includes(q) ||
        course.summary.toLowerCase().includes(q) ||
        course.competencies.some((c) => c.toLowerCase().includes(q)) ||
        prof.name.toLowerCase().includes(q)
      );
    });
  }, [selectedModule, query]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-amber-600 dark:text-amber-400">
            Estrutura Oficial · Referência ICMC-USP
          </span>
          <h1 className="mt-1 font-editorial text-3xl font-bold text-slate-900 dark:text-white">
            Grade Curricular &amp; Ementa Completa
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            18 cadeiras · 72 aulas estruturadas · quizzes avaliativos · tutores de IA dedicados
          </p>
        </div>

        {/* Search */}
        <div className="relative w-full sm:w-80">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar cadeira, tema ou professor..."
            className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-navy-900 py-2.5 pl-10 pr-4 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:border-amber-500 focus:outline-none"
          />
        </div>
      </div>

      {/* Module filter pills */}
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => handleModuleSelect('todos')}
          className={`rounded-xl px-4 py-2 text-xs font-semibold transition ${
            selectedModule === 'todos'
              ? 'bg-amber-500 text-navy-950 shadow-sm'
              : 'bg-white dark:bg-navy-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-amber-500/40'
          }`}
        >
          Todos os Módulos (18)
        </button>
        {MODULES.map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => handleModuleSelect(m.id)}
            className={`rounded-xl px-4 py-2 text-xs font-semibold transition ${
              selectedModule === m.id
                ? 'bg-amber-500 text-navy-950 shadow-sm'
                : 'bg-white dark:bg-navy-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-amber-500/40'
            }`}
          >
            {m.code} · {m.title.replace('Módulo de ', '').replace('Módulo ', '')}
          </button>
        ))}
      </div>

      {/* Elective helper banner when viewing Advanced */}
      {(selectedModule === 'avancado' || selectedModule === 'todos') && (
        <div className="rounded-2xl border border-sky-500/25 bg-sky-50/70 dark:bg-sky-500/10 p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-slate-700 dark:text-sky-100">
          <div>
            <strong className="text-sky-900 dark:text-sky-300">
              Regra do Módulo Avançado (ICMC-USP):
            </strong>{' '}
            o aluno escolhe no mínimo <strong>5 das 8 eletivas</strong> (100h) para compor a carga
            de 450h — mas neste portal todas as 8 cadeiras estão liberadas. Marque suas favoritas
            com a estrela.
          </div>
          <span className="shrink-0 rounded-lg bg-sky-500/20 px-3 py-1 font-mono font-semibold text-sky-900 dark:text-sky-200">
            {progress.selectedElectives.length} / 5+ eletivas selecionadas
          </span>
        </div>
      )}

      {/* Courses grid */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {filteredCourses.map((course) => {
          const prof = PROFESSOR_MAP[course.professorId];
          const mod = MODULE_MAP[course.moduleId];
          const comp = getCourseCompletion(course);
          const isStarred = progress.selectedElectives.includes(course.id);

          return (
            <div
              key={course.id}
              className="group flex flex-col justify-between rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-navy-900 p-5 hover:border-amber-500/50 transition-all shadow-xs"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-md bg-amber-500/15 px-2 py-0.5 font-mono text-[11px] font-semibold text-amber-700 dark:text-amber-400">
                      {course.code}
                    </span>
                    <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      {mod.title}
                    </span>
                    {course.isElective && (
                      <button
                        type="button"
                        onClick={() => toggleElective(course.id)}
                        title="Marcar na minha trilha de eletivas"
                        className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-medium transition ${
                          isStarred
                            ? 'bg-amber-500/20 text-amber-700 dark:text-amber-300'
                            : 'bg-slate-100 dark:bg-navy-800 text-slate-500 dark:text-slate-400 hover:text-amber-400'
                        }`}
                      >
                        <Star className={`h-3 w-3 ${isStarred ? 'fill-current' : ''}`} />
                        Eletiva
                      </button>
                    )}
                  </div>
                  <div className="flex items-center gap-1 text-xs font-mono text-slate-500 dark:text-slate-400 shrink-0">
                    <Clock className="h-3.5 w-3.5" />
                    {course.hours}h
                  </div>
                </div>

                <Link to={`/cadeira/${course.id}`}>
                  <h2 className="mt-3 font-editorial text-xl font-bold text-slate-900 dark:text-white group-hover:text-amber-600 dark:group-hover:text-amber-300 transition-colors leading-snug">
                    {course.title}
                  </h2>
                </Link>

                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 line-clamp-2">
                  {course.summary}
                </p>

                {/* Competencies */}
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {course.competencies.slice(0, 4).map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-slate-100 dark:bg-navy-800/90 px-2 py-0.5 text-[11px] font-medium text-slate-600 dark:text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800/80 space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <ProfessorAvatar professor={prof} size="sm" />
                    <div className="min-w-0">
                      <div className="truncate text-xs font-semibold text-slate-800 dark:text-slate-200">
                        {prof.name}
                      </div>
                      <div className="truncate text-[11px] text-slate-500 dark:text-slate-400">
                        {prof.academicTitle}
                      </div>
                    </div>
                  </div>
                  {comp.isFullyCompleted ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-1 text-[11px] font-semibold text-emerald-700 dark:text-emerald-400 shrink-0">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Concluída
                    </span>
                  ) : (
                    <span className="font-mono text-xs font-semibold text-amber-700 dark:text-amber-400 shrink-0">
                      {comp.percent}%
                    </span>
                  )}
                </div>

                <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-navy-950">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-amber-500 to-amber-300 transition-all"
                    style={{ width: `${comp.percent}%` }}
                  />
                </div>

                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                    <BookOpen className="h-3.5 w-3.5" />
                    {comp.completedLessons}/{comp.totalLessons} aulas ·{' '}
                    {comp.quizPassed ? 'Quiz aprovado' : 'Quiz pendente'}
                  </span>
                  <Link
                    to={`/cadeira/${course.id}`}
                    className="inline-flex items-center gap-1 font-semibold text-amber-700 dark:text-amber-400 hover:underline"
                  >
                    Entrar na sala
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {filteredCourses.length === 0 && (
        <div className="rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 p-10 text-center text-sm text-slate-500">
          Nenhuma cadeira encontrada para &ldquo;{query}&rdquo;. Tente outro termo ou limpe o filtro.
        </div>
      )}
    </div>
  );
};
