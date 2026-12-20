import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Check,
  Copy,
  GraduationCap,
  Search,
  Sparkles,
} from 'lucide-react';
import { PROFESSORS } from '../data/professors';
import { COURSE_MAP } from '../data/courses';
import { ProfessorAvatar } from '../components/ProfessorAvatar';

export const FacultyPage: React.FC = () => {
  const [query, setQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PROFESSORS;
    return PROFESSORS.filter((p) => {
      const course = COURSE_MAP[p.courseId];
      return (
        p.name.toLowerCase().includes(q) ||
        p.role.toLowerCase().includes(q) ||
        p.specialties.some((s) => s.toLowerCase().includes(q)) ||
        course.title.toLowerCase().includes(q)
      );
    });
  }, [query]);

  const handleCopyPrompt = async (id: string, prompt: string) => {
    try {
      await navigator.clipboard.writeText(prompt);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // ignore clipboard restrictions
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-amber-600 dark:text-amber-400">
            18 Especialistas · 1 Professor Titular por Cadeira
          </span>
          <h1 className="mt-1 font-editorial text-3xl font-bold text-slate-900 dark:text-white">
            Corpo Docente do MBA
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Cada docente possui trajetória própria, estilo pedagógico e um System Prompt exclusivo
            para atuar como seu Tutor de IA particular.
          </p>
        </div>

        <div className="relative w-full sm:w-80">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar professor ou especialidade..."
            className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-navy-900 py-2.5 pl-10 pr-4 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:border-amber-500 focus:outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {filtered.map((prof) => {
          const course = COURSE_MAP[prof.courseId];
          return (
            <article
              key={prof.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-navy-900 p-6 shadow-xs hover:border-amber-500/40 transition"
            >
              <div>
                <div className="flex items-start gap-4">
                  <ProfessorAvatar professor={prof} size="lg" />
                  <div className="min-w-0 flex-1">
                    <span className="inline-flex items-center gap-1 rounded-md bg-amber-500/15 px-2 py-0.5 text-[11px] font-semibold text-amber-700 dark:text-amber-400">
                      <GraduationCap className="h-3 w-3" />
                      {prof.academicTitle}
                    </span>
                    <h2 className="mt-1.5 font-editorial text-xl font-bold text-slate-900 dark:text-white leading-tight">
                      {prof.name}
                    </h2>
                    <p className="mt-0.5 text-xs font-medium text-slate-600 dark:text-slate-300">
                      {prof.role}
                    </p>
                    <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                      {prof.institutionBackground}
                    </p>
                  </div>
                </div>

                <p className="mt-4 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {prof.bio}
                </p>

                <div className="mt-3 rounded-xl bg-slate-50 dark:bg-navy-800/70 p-3 border border-slate-200/70 dark:border-slate-700/50">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-amber-700 dark:text-amber-400 mb-1">
                    Estilo Didático
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {prof.teachingStyle}
                  </p>
                </div>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {prof.specialties.map((spec) => (
                    <span
                      key={spec}
                      className="rounded-lg bg-slate-100 dark:bg-navy-800 px-2.5 py-1 text-[11px] font-medium text-slate-700 dark:text-slate-300"
                    >
                      {spec}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 space-y-3">
                <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
                  <BookOpen className="h-4 w-4 text-amber-500 shrink-0" />
                  <span className="truncate font-medium">
                    {course.code} · {course.title}
                  </span>
                </div>

                <div className="flex flex-wrap gap-2">
                  <Link
                    to={`/cadeira/${course.id}`}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-navy-900 dark:bg-amber-500 px-3.5 py-2 text-xs font-semibold text-white dark:text-navy-950 hover:opacity-90 transition"
                  >
                    Ir para a Cadeira
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => handleCopyPrompt(prof.id, prof.systemPrompt)}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 px-3.5 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 hover:border-amber-500/50 transition"
                  >
                    {copiedId === prof.id ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-500" />
                        Prompt Copiado!
                      </>
                    ) : (
                      <>
                        <Sparkles className="h-3.5 w-3.5 text-amber-500" />
                        <Copy className="h-3 w-3" />
                        Prompt Tutor IA
                      </>
                    )}
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};
