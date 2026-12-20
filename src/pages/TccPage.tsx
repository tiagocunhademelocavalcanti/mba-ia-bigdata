import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Circle,
  FileText,
  Lightbulb,
  Target,
} from 'lucide-react';
import { TCC_CHECKLIST, TCC_IDEAS } from '../data/tcc';
import { useMba } from '../context/MbaContext';
import { PROFESSOR_MAP } from '../data/professors';
import { ProfessorAvatar } from '../components/ProfessorAvatar';

export const TccPage: React.FC = () => {
  const { progress, toggleTccItem, setTccTopic } = useMba();
  const coordinator = PROFESSOR_MAP['prof-18'];

  const completedCount = TCC_CHECKLIST.filter((i) => progress.tccChecklist[i.id]).length;
  const pct = Math.round((completedCount / TCC_CHECKLIST.length) * 100);

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-amber-600 dark:text-amber-400">
            Módulo 3 · Soluções e Projeto Aplicado (90h)
          </span>
          <h1 className="mt-1 font-editorial text-3xl font-bold text-slate-900 dark:text-white">
            Central do TCC &amp; Monografia
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Planeje, acompanhe e execute seu Trabalho de Conclusão de Curso com orientação
            metodológica estruturada.
          </p>
        </div>

        <Link
          to="/cadeira/metodologia-projeto-aplicado-tcc"
          className="inline-flex items-center gap-2 rounded-xl bg-amber-500 px-4 py-2.5 text-sm font-semibold text-navy-950 hover:brightness-105 transition self-start lg:self-auto"
        >
          Acessar Aulas de Metodologia
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      {/* Advisor + Topic Card */}
      <section className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <div className="lg:col-span-2 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-navy-900 p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white">
              <Target className="h-4 w-4 text-amber-500" />
              Tema / Título Provisório do seu Projeto Aplicado
            </div>
            <span className="text-xs font-mono text-amber-600 dark:text-amber-400">
              Salvo automaticamente
            </span>
          </div>
          <input
            type="text"
            value={progress.tccTopic}
            onChange={(e) => setTccTopic(e.target.value)}
            placeholder="Ex: Predição de Churn em SaaS B2B com LightGBM Calibrado e Explicabilidade SHAP"
            className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-navy-950 px-4 py-3 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-amber-500 focus:outline-none"
          />

          <div>
            <div className="flex justify-between text-xs font-medium mb-1.5">
              <span className="text-slate-600 dark:text-slate-400">
                Progresso das entregas do TCC
              </span>
              <span className="font-semibold text-amber-700 dark:text-amber-400">
                {completedCount}/{TCC_CHECKLIST.length} etapas ({pct}%)
              </span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-navy-950">
              <div
                className="h-full rounded-full bg-gradient-to-r from-amber-500 to-amber-300 transition-all"
                style={{ width: `${pct}%` }}
              />
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-amber-500/25 bg-white dark:bg-navy-900 p-6 flex flex-col justify-between">
          <div className="flex items-center gap-3">
            <ProfessorAvatar professor={coordinator} size="md" />
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                Orientadora-Chefe
              </div>
              <div className="font-editorial text-base font-bold text-slate-900 dark:text-white">
                {coordinator.name}
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400">
                {coordinator.academicTitle}
              </div>
            </div>
          </div>
          <p className="mt-3 text-xs italic text-slate-600 dark:text-slate-300 leading-relaxed">
            &ldquo;{coordinator.welcomeMessage}&rdquo;
          </p>
        </div>
      </section>

      {/* Interactive Checklist */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-navy-900 p-6 space-y-4">
        <div className="flex items-center gap-2">
          <FileText className="h-5 w-5 text-amber-500" />
          <h2 className="font-editorial text-xl font-bold text-slate-900 dark:text-white">
            Checklist Interativo de Entregas (Cronograma 15 Meses)
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {TCC_CHECKLIST.map((item) => {
            const done = Boolean(progress.tccChecklist[item.id]);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => toggleTccItem(item.id)}
                className={`flex items-start gap-3 rounded-xl border p-4 text-left transition ${
                  done
                    ? 'border-emerald-500/40 bg-emerald-500/5'
                    : 'border-slate-200 dark:border-slate-800 hover:border-amber-500/40'
                }`}
              >
                {done ? (
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-500" />
                ) : (
                  <Circle className="mt-0.5 h-5 w-5 shrink-0 text-slate-400" />
                )}
                <div>
                  <div className="flex items-center gap-1.5 text-[11px] font-mono text-amber-700 dark:text-amber-400">
                    <Calendar className="h-3 w-3" />
                    {item.phase}
                  </div>
                  <div
                    className={`mt-1 text-sm font-semibold ${
                      done
                        ? 'line-through text-slate-500 dark:text-slate-400'
                        : 'text-slate-900 dark:text-white'
                    }`}
                  >
                    {item.title}
                  </div>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    {item.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Ideas Bank */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <Lightbulb className="h-5 w-5 text-amber-500" />
          <h2 className="font-editorial text-xl font-bold text-slate-900 dark:text-white">
            Banco de Ideias de Projetos Aplicados (Clique para adotar como tema)
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {TCC_IDEAS.map((idea) => (
            <div
              key={idea.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-navy-900 p-5"
            >
              <div>
                <span className="rounded-md bg-amber-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-amber-700 dark:text-amber-400">
                  {idea.domain}
                </span>
                <h3 className="mt-2.5 font-editorial text-base font-bold text-slate-900 dark:text-white leading-snug">
                  {idea.title}
                </h3>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {idea.techniques.map((t) => (
                    <span
                      key={t}
                      className="rounded-md bg-slate-100 dark:bg-navy-800 px-2 py-0.5 text-[11px] text-slate-600 dark:text-slate-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <p className="mt-3 text-xs text-slate-600 dark:text-slate-400">
                  <strong>Dados:</strong> {idea.datasetHint}
                </p>
                <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-400">
                  <strong>Meta:</strong> {idea.businessMetric}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setTccTopic(idea.title)}
                className="mt-4 w-full rounded-xl border border-amber-500/40 bg-amber-500/10 py-2 text-xs font-semibold text-amber-800 dark:text-amber-300 hover:bg-amber-500/20 transition"
              >
                Usar como meu tema
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
