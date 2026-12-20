import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Award,
  BookOpen,
  FileText,
  GraduationCap,
  LayoutDashboard,
  Menu,
  Moon,
  Sun,
  Users,
  X,
} from 'lucide-react';
import { useMba } from '../context/MbaContext';
import { TOTAL_PROGRAM_HOURS } from '../data/courses';

const NAV_ITEMS = [
  { to: '/', label: 'Visão Geral', icon: LayoutDashboard },
  { to: '/grade', label: 'Grade & Ementa', icon: BookOpen },
  { to: '/professores', label: 'Corpo Docente', icon: Users },
  { to: '/tcc', label: 'Central do TCC', icon: FileText },
  { to: '/certificado', label: 'Certificado & Config', icon: Award },
];

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { pathname } = useLocation();
  const { settings, toggleTheme, stats } = useMba();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (to: string) =>
    to === '/' ? pathname === '/' : pathname.startsWith(to);

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between">
      <div>
        {/* Brand */}
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="flex items-center gap-3 px-4 py-5 border-b border-slate-200 dark:border-slate-800/80"
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 text-navy-950 shadow-lg shadow-amber-500/20">
            <GraduationCap className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <div className="truncate font-editorial text-sm font-bold tracking-tight text-slate-900 dark:text-amber-50">
              {settings.institutionName.split('·')[0].trim()}
            </div>
            <div className="truncate text-[11px] font-medium uppercase tracking-wider text-amber-700 dark:text-amber-400/90">
              MBA IA &amp; Big Data
            </div>
          </div>
        </Link>

        {/* Nav */}
        <nav className="mt-4 space-y-1 px-3">
          {NAV_ITEMS.map(({ to, label, icon: Icon }) => {
            const active = isActive(to);
            return (
              <Link
                key={to}
                to={to}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all ${
                  active
                    ? 'bg-amber-500/15 text-amber-800 dark:bg-amber-500/15 dark:text-amber-300 ring-1 ring-amber-500/30'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-navy-800/80 dark:hover:text-slate-100'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span>{label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Bottom progress & theme */}
      <div className="p-4 space-y-3 border-t border-slate-200 dark:border-slate-800/80">
        <div className="rounded-xl bg-slate-100/90 dark:bg-navy-800/80 p-3.5 border border-slate-200/80 dark:border-slate-700/50">
          <div className="flex items-center justify-between text-xs font-medium mb-1.5">
            <span className="text-slate-600 dark:text-slate-400">Progresso do MBA</span>
            <span className="font-semibold text-amber-700 dark:text-amber-400">
              {stats.overallPercent}%
            </span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-navy-950">
            <div
              className="h-full rounded-full bg-gradient-to-r from-amber-500 to-amber-300 transition-all duration-500"
              style={{ width: `${stats.overallPercent}%` }}
            />
          </div>
          <div className="mt-2 flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
            <span>
              {stats.accumulatedHours}h / {TOTAL_PROGRAM_HOURS}h
            </span>
            <span>{stats.completedCoursesCount}/18 cadeiras</span>
          </div>
        </div>

        <button
          type="button"
          onClick={toggleTheme}
          className="flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-xs font-medium text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-navy-800 transition-colors border border-slate-200/80 dark:border-slate-800"
        >
          <span className="flex items-center gap-2">
            {settings.theme === 'dark' ? (
              <>
                <Sun className="h-4 w-4 text-amber-400" />
                Modo Claro Editorial
              </>
            ) : (
              <>
                <Moon className="h-4 w-4 text-navy-800" />
                Modo Escuro Executivo
              </>
            )}
          </span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-ivory-50 dark:bg-navy-950 text-slate-900 dark:text-slate-100">
      {/* Desktop Sidebar */}
      <aside className="no-print hidden lg:fixed lg:inset-y-0 lg:flex lg:w-68 lg:flex-col bg-white/95 dark:bg-navy-900/95 border-r border-slate-200 dark:border-slate-800/80 backdrop-blur">
        {sidebarContent}
      </aside>

      {/* Mobile Header */}
      <div className="no-print fixed inset-x-0 top-0 z-30 flex h-14 items-center justify-between border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-navy-900/95 px-4 backdrop-blur lg:hidden">
        <Link to="/" className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-amber-400 to-amber-600 text-navy-950">
            <GraduationCap className="h-4 w-4" />
          </div>
          <span className="font-editorial text-sm font-bold">MBA IA &amp; Big Data</span>
        </Link>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Alternar tema"
            className="rounded-lg p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-navy-800"
          >
            {settings.theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Abrir menu"
            className="rounded-lg p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-navy-800"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="no-print fixed inset-0 z-40 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative z-10 w-72 max-w-[82vw] bg-white dark:bg-navy-900 shadow-2xl">
            {sidebarContent}
          </div>
        </div>
      )}

      {/* Main content */}
      <main className="flex-1 lg:pl-68 pt-14 lg:pt-0">
        <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          {children}
        </div>
      </main>
    </div>
  );
};
