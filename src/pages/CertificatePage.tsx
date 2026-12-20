import React, { useState } from 'react';
import {
  Award,
  CheckCircle2,
  Download,
  GraduationCap,
  KeyRound,
  Loader2,
  Printer,
  RotateCcw,
  Settings,
  ShieldCheck,
  Upload,
  Wifi,
  XCircle,
} from 'lucide-react';
import { useMba } from '../context/MbaContext';
import { COURSES, TOTAL_PROGRAM_HOURS } from '../data/courses';
import { ConnectionTestResult, testGeminiConnection } from '../services/professorAi';

export const CertificatePage: React.FC = () => {
  const {
    settings,
    progress,
    stats,
    updateSettings,
    exportBackup,
    importBackup,
    resetProgress,
  } = useMba();

  const [importStatus, setImportStatus] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const [testingKey, setTestingKey] = useState(false);
  const [testResult, setTestResult] = useState<ConnectionTestResult | null>(null);

  const handleTestConnection = async () => {
    setTestingKey(true);
    setTestResult(null);
    const res = await testGeminiConnection(settings.geminiApiKey);
    setTestResult(res);
    setTestingKey(false);
  };

  const handleDownloadBackup = () => {
    const blob = new Blob([exportBackup()], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `mba-ia-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleFileImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    const ok = importBackup(text);
    setImportStatus(ok ? 'Backup restaurado com sucesso!' : 'Arquivo JSON inválido.');
    setTimeout(() => setImportStatus(null), 3500);
  };

  const validationCode = `MBA-IA-${progress.enrolledAt.replace(/-/g, '')}-${String(
    stats.accumulatedHours
  ).padStart(3, '0')}`;

  return (
    <div className="space-y-8">
      <div className="no-print flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-amber-600 dark:text-amber-400">
            Personalização, Backup &amp; Diplomação Digital
          </span>
          <h1 className="mt-1 font-editorial text-3xl font-bold text-slate-900 dark:text-white">
            Certificado &amp; Configurações
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Personalize seu nome, marca do portal, chave opcional da Gemini API e imprima ou salve
            seu certificado em PDF.
          </p>
        </div>

        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center gap-2 rounded-xl bg-amber-500 px-5 py-2.5 text-sm font-semibold text-navy-950 shadow-md hover:brightness-105 transition self-start sm:self-auto"
        >
          <Printer className="h-4 w-4" />
          Imprimir / Salvar Certificado PDF
        </button>
      </div>

      {/* Settings Form */}
      <section className="no-print grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-navy-900 p-6 space-y-4">
          <div className="flex items-center gap-2 font-editorial text-lg font-bold text-slate-900 dark:text-white">
            <Settings className="h-5 w-5 text-amber-500" />
            Identidade do Aluno e do Portal
          </div>

          <div className="space-y-3">
            <label className="block space-y-1">
              <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                Nome Completo do Aluno (exibido no Dashboard e Certificado)
              </span>
              <input
                type="text"
                value={settings.studentName}
                onChange={(e) => updateSettings({ studentName: e.target.value })}
                className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-navy-950 px-3.5 py-2.5 text-sm focus:border-amber-500 focus:outline-none"
              />
            </label>

            <label className="block space-y-1">
              <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                Nome da Instituição / Marca do MBA
              </span>
              <input
                type="text"
                value={settings.institutionName}
                onChange={(e) => updateSettings({ institutionName: e.target.value })}
                className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-navy-950 px-3.5 py-2.5 text-sm focus:border-amber-500 focus:outline-none"
              />
            </label>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-navy-900 p-6 space-y-4">
          <div className="flex items-center gap-2 font-editorial text-lg font-bold text-slate-900 dark:text-white">
            <KeyRound className="h-5 w-5 text-amber-500" />
            Tutor IA Ao Vivo (Gemini API — Opcional)
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            Insira opcionalmente sua chave da API Google Gemini para habilitar conversas ao vivo
            com os 18 professores. A chave fica salva <strong>apenas no seu navegador</strong>{' '}
            (nunca é exportada no backup).
          </p>
          <div className="flex flex-col sm:flex-row gap-2">
            <input
              type="password"
              value={settings.geminiApiKey}
              onChange={(e) => {
                updateSettings({ geminiApiKey: e.target.value });
                if (testResult) setTestResult(null);
              }}
              placeholder="AIza... (deixe em branco para usar Modo Offline Guiado)"
              className="flex-1 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-navy-950 px-3.5 py-2.5 font-mono text-xs focus:border-amber-500 focus:outline-none"
            />
            <button
              type="button"
              onClick={handleTestConnection}
              disabled={testingKey || !settings.geminiApiKey.trim()}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-amber-500 px-4 py-2.5 text-xs font-semibold text-navy-950 disabled:opacity-40 hover:brightness-105 transition shrink-0"
            >
              {testingKey ? (
                <>
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  Testando...
                </>
              ) : (
                <>
                  <Wifi className="h-3.5 w-3.5" />
                  Testar Conexão
                </>
              )}
            </button>
          </div>
          {testResult && (
            <div
              className={`flex items-start gap-2 rounded-xl border px-3.5 py-2.5 text-xs ${
                testResult.ok
                  ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                  : 'border-rose-500/40 bg-rose-500/10 text-rose-700 dark:text-rose-300'
              }`}
            >
              {testResult.ok ? (
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
              ) : (
                <XCircle className="mt-0.5 h-4 w-4 shrink-0" />
              )}
              <span>{testResult.message}</span>
            </div>
          )}

          <div className="pt-2 flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleDownloadBackup}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 px-3.5 py-2 text-xs font-semibold hover:border-amber-500/50 transition"
            >
              <Download className="h-3.5 w-3.5" />
              Exportar Progresso (JSON)
            </button>
            <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 px-3.5 py-2 text-xs font-semibold hover:border-amber-500/50 transition">
              <Upload className="h-3.5 w-3.5" />
              Importar Backup
              <input type="file" accept="application/json" onChange={handleFileImport} className="hidden" />
            </label>
            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-rose-500/30 px-3.5 py-2 text-xs font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-500/10 transition"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Zerar Progresso
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  resetProgress();
                  setConfirmReset(false);
                }}
                className="inline-flex items-center gap-1.5 rounded-xl bg-rose-600 px-3.5 py-2 text-xs font-semibold text-white"
              >
                Confirmar Reset
              </button>
            )}
          </div>
          {importStatus && (
            <div className="text-xs font-medium text-emerald-600 dark:text-emerald-400">
              {importStatus}
            </div>
          )}
        </div>
      </section>

      {/* Printable Academic Certificate */}
      <section className="print-only-certificate relative overflow-hidden rounded-3xl border-4 border-double border-amber-500/70 bg-gradient-to-br from-[#fffdf7] via-[#faf6ec] to-[#f3ead6] p-8 sm:p-12 text-navy-950 shadow-2xl">
        {/* Corner decorative accents */}
        <div className="pointer-events-none absolute inset-3 rounded-2xl border border-amber-600/30" />

        <div className="relative space-y-6 text-center">
          <div className="flex flex-col items-center gap-2">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-navy-900 text-amber-400 ring-4 ring-amber-500/30">
              <GraduationCap className="h-7 w-7" />
            </div>
            <div className="text-xs font-semibold uppercase tracking-[0.28em] text-amber-800">
              {settings.institutionName}
            </div>
            <h2 className="font-editorial text-3xl sm:text-4xl font-bold tracking-tight text-navy-950">
              Certificado de Conclusão de Programa
            </h2>
          </div>

          <p className="mx-auto max-w-2xl text-sm sm:text-base text-slate-700 leading-relaxed">
            Certificamos para os devidos fins educacionais que
          </p>

          <div className="font-editorial text-3xl sm:text-4xl font-bold italic text-navy-900 border-b-2 border-amber-500/50 pb-2 inline-block px-8">
            {settings.studentName}
          </div>

          <p className="mx-auto max-w-3xl text-sm sm:text-base text-slate-700 leading-relaxed">
            participou do programa digital{' '}
            <strong className="text-navy-950">
              MBA em Inteligência Artificial e Big Data
            </strong>
            , com estrutura curricular espelhada na referência acadêmica do ICMC-USP ({TOTAL_PROGRAM_HOURS}{' '}
            horas · 4 módulos · 18 cadeiras especializadas), registrando atualmente{' '}
            <strong>{stats.overallPercent}% de aproveitamento</strong> ({stats.accumulatedHours}h
            cursadas e {stats.completedCoursesCount} de {COURSES.length} cadeiras integralizadas
            {stats.averageQuizScore !== null ? `, média ${stats.averageQuizScore}%` : ''}).
          </p>

          {progress.tccTopic && (
            <div className="mx-auto max-w-2xl rounded-xl border border-amber-600/25 bg-white/70 px-5 py-3 text-xs text-slate-700">
              <span className="font-semibold uppercase tracking-wider text-amber-800">
                Projeto Aplicado (TCC):
              </span>{' '}
              {progress.tccTopic}
            </div>
          )}

          <div className="grid grid-cols-1 gap-6 pt-6 sm:grid-cols-3 text-xs text-slate-600">
            <div className="space-y-1">
              <div className="mx-auto w-44 border-b border-navy-900/40 pb-1 font-editorial text-sm font-semibold text-navy-900">
                Profa. Dra. Patrícia Moreira
              </div>
              <div>Coordenação Acadêmica · Módulo de Soluções</div>
            </div>
            <div className="flex flex-col items-center justify-center gap-1">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-navy-900 px-3.5 py-1 text-[11px] font-semibold text-amber-300">
                <Award className="h-3.5 w-3.5" />
                {stats.overallPercent === 100 ? 'PROGRAMA INTEGRALIZADO' : 'PRÉ-VISUALIZAÇÃO'}
              </div>
              <span className="font-mono text-[10px] text-slate-500">
                Código: {validationCode}
              </span>
            </div>
            <div className="space-y-1">
              <div className="mx-auto w-44 border-b border-navy-900/40 pb-1 font-editorial text-sm font-semibold text-navy-900">
                {new Date().toLocaleDateString('pt-BR', {
                  day: '2-digit',
                  month: 'long',
                  year: 'numeric',
                })}
              </div>
              <div className="inline-flex items-center gap-1">
                <ShieldCheck className="h-3.5 w-3.5 text-amber-700" />
                Emissão Digital Verificável
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
