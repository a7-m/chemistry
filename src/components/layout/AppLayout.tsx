import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  Atom,
  BookOpen,
  CalendarDays,
  ChevronDown,
  ClipboardCheck,
  FileSpreadsheet,
  GraduationCap,
  Home,
  Menu,
  Moon,
  Search,
  Sparkles,
  Sun,
  Table2,
  AlertOctagon,
  X,
  CheckCircle2,
} from 'lucide-react';
import { ALL_UNITS } from '../../data/units';
import { UNIT_COLORS } from '../common/SemanticBadge';
import { useProgress } from '../../context/ProgressContext';
import { SearchModal } from '../common/SearchModal';
import { PeriodicTableView } from '../visuals/PeriodicTableView';

export const AppLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { progress, toggleTheme } = useProgress();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [periodicOpen, setPeriodicOpen] = useState(false);
  const [expandedUnit, setExpandedUnit] = useState<string>('1');
  const location = useLocation();

  useEffect(() => {
    setSidebarOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((o) => !o);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const topNavLinks = [
    { to: '/', label: 'الرئيسية', icon: Home },
    { to: '/diagnostic', label: 'التشخيص', icon: ClipboardCheck },
    { to: '/plan', label: 'خطة 12 يومًا', icon: CalendarDays },
    { to: '/definitions', label: 'التعاريف', icon: BookOpen },
    { to: '/pre-exam', label: 'ما قبل الامتحان', icon: Sparkles },
    { to: '/exams', label: 'الامتحانات المحاكية', icon: GraduationCap },
    { to: '/mistakes', label: 'سجل الأخطاء', icon: AlertOctagon },
  ];

  const unresolvedMistakes = progress.mistakes.filter((m) => !m.resolved).length;

  return (
    <div className="min-h-screen bg-[var(--bg-app)] text-[var(--text-primary)]">
      {/* Sticky Top Navbar */}
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/90">
        <div className="mx-auto flex min-h-16 max-w-7xl items-center justify-between gap-2 px-3 py-1.5 sm:gap-3 sm:px-6">
          <div className="flex min-w-0 items-center gap-2">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="فتح قائمة المنهج"
              className="shrink-0 rounded-xl border border-slate-200 p-2 text-slate-700 hover:bg-slate-100 lg:hidden dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <Menu className="h-5 w-5" />
            </button>
            <Link to="/" className="flex min-w-0 items-center gap-2">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-teal-600 to-indigo-600 text-white shadow-sm sm:h-10 sm:w-10">
                <Atom className="h-5 w-5 sm:h-6 sm:w-6" />
              </div>
              <div className="min-w-0 leading-tight">
                <div className="truncate text-sm font-black tracking-tight sm:text-base">
                  كيمياء الحادي عشر
                </div>
                <div className="truncate text-[10px] font-semibold text-slate-500 sm:text-[11px] dark:text-slate-400">
                  الفصل الأول • طريقك إلى <bdi dir="ltr">60/60</bdi>
                </div>
              </div>
            </Link>
          </div>

          {/* Desktop Quick Nav */}
          <nav className="hidden items-center gap-1 xl:flex">
            {topNavLinks.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `inline-flex items-center gap-1.5 rounded-xl px-2.5 py-2 text-xs font-bold transition ${
                      isActive
                        ? 'bg-teal-50 text-teal-700 dark:bg-teal-950/60 dark:text-teal-300'
                        : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
                    }`
                  }
                >
                  <Icon className="h-4 w-4" />
                  <span>{item.label}</span>
                  {item.to === '/mistakes' && unresolvedMistakes > 0 && (
                    <span className="rounded-full bg-rose-600 px-1.5 text-[10px] text-white">
                      {unresolvedMistakes}
                    </span>
                  )}
                </NavLink>
              );
            })}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-600 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <Search className="h-4 w-4" />
              <span className="hidden sm:inline">بحث</span>
              <kbd className="hidden rounded bg-white px-1.5 py-0.5 font-mono-chem text-[10px] text-slate-400 shadow-2xs md:inline dark:bg-slate-800">
                Ctrl+K
              </kbd>
            </button>

            <button
              type="button"
              onClick={() => setPeriodicOpen(true)}
              title="الجدول الدوري المعتمد"
              className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-200 bg-indigo-50 px-3 py-2 text-xs font-bold text-indigo-700 transition hover:bg-indigo-100 dark:border-indigo-800 dark:bg-indigo-950/50 dark:text-indigo-200"
            >
              <Table2 className="h-4 w-4" />
              <span className="hidden sm:inline">الجدول الدوري</span>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label="تبديل الوضع الليلي والنهاري"
              className="rounded-xl border border-slate-200 bg-white p-2 text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-amber-300 dark:hover:bg-slate-800"
            >
              {progress.theme === 'dark' ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        {/* Tablet secondary nav bar */}
        <div className="no-scrollbar flex gap-1 overflow-x-auto border-t border-slate-100 px-3 py-1.5 xl:hidden dark:border-slate-800/80">
          {topNavLinks.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `inline-flex shrink-0 items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-bold transition ${
                    isActive
                      ? 'bg-teal-600 text-white'
                      : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
                  }`
                }
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </div>
      </header>

      {/* Main Content Grid: Sidebar + Page */}
      <div className="mx-auto flex max-w-7xl gap-6 px-3 py-6 sm:px-6">
        {/* Desktop Curriculum Sidebar */}
        <aside className="hidden w-72 shrink-0 lg:block">
          <div className="sticky top-24 max-h-[calc(100vh-7rem)] space-y-3 overflow-y-auto rounded-2xl border border-slate-200 bg-white p-3.5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center justify-between px-1">
              <span className="text-xs font-extrabold text-slate-500 dark:text-slate-400">
                فهرس الوحدات والدروس
              </span>
              <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[11px] font-bold text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-200">
                {progress.completedLessons.length} / 27 مكتمل
              </span>
            </div>

            {ALL_UNITS.map((unit) => {
              const uc = UNIT_COLORS[unit.id];
              const isOpen = expandedUnit === unit.id;
              const completedInUnit = unit.lessons.filter((l) =>
                progress.completedLessons.includes(l.id)
              ).length;

              return (
                <div
                  key={unit.id}
                  className={`overflow-hidden rounded-xl border ${uc.border}`}
                >
                  <button
                    type="button"
                    onClick={() => setExpandedUnit(isOpen ? '' : unit.id)}
                    className={`flex w-full items-center justify-between gap-2 p-2.5 text-right transition ${uc.soft}`}
                  >
                    <div className="min-w-0">
                      <div className={`text-xs font-extrabold ${uc.text}`}>
                        الوحدة {unit.number} ({unit.examMarks} د)
                      </div>
                      <div className="truncate text-[11px] font-semibold text-slate-700 dark:text-slate-300">
                        {unit.title.replace(/^الوحدة [^:]+:\s*/, '')}
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <span className="text-[10px] font-bold text-slate-500">
                        {completedInUnit}/{unit.lessons.length}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </div>
                  </button>

                  {isOpen && (
                    <div className="divide-y divide-slate-100 bg-white dark:divide-slate-800/80 dark:bg-slate-950/50">
                      <Link
                        to={`/unit/${unit.id}`}
                        className="flex items-center justify-between px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-slate-800/60"
                      >
                        <span>نظرة عامة وبنك الوحدة</span>
                        <FileSpreadsheet className="h-3.5 w-3.5 text-slate-400" />
                      </Link>
                      {unit.lessons.map((lesson) => {
                        const done = progress.completedLessons.includes(lesson.id);
                        return (
                          <NavLink
                            key={lesson.id}
                            to={`/lesson/${lesson.id}`}
                            className={({ isActive }) =>
                              `flex items-center justify-between gap-2 px-3 py-2 text-xs transition ${
                                isActive
                                  ? 'bg-slate-100 font-extrabold text-teal-700 dark:bg-slate-800 dark:text-teal-300'
                                  : 'font-medium text-slate-600 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800/40'
                              }`
                            }
                          >
                            <span className="truncate">
                              <bdi dir="ltr" className="font-mono-chem ml-1 text-[11px]">
                                {lesson.number}
                              </bdi>
                              {lesson.title}
                            </span>
                            {done && (
                              <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
                            )}
                          </NavLink>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </aside>

        {/* Mobile Slide-out Sidebar Drawer */}
        {sidebarOpen && (
          <div className="fixed inset-0 z-50 flex lg:hidden">
            <div
              className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs"
              onClick={() => setSidebarOpen(false)}
            />
            <div className="relative z-10 h-full w-80 max-w-[85vw] overflow-y-auto bg-white p-4 shadow-2xl dark:bg-slate-900">
              <div className="mb-4 flex items-center justify-between border-b border-slate-200 pb-3 dark:border-slate-800">
                <span className="font-black text-slate-900 dark:text-white">
                  خريطة المنهج ({progress.completedLessons.length}/27)
                </span>
                <button
                  type="button"
                  onClick={() => setSidebarOpen(false)}
                  className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="space-y-3">
                {ALL_UNITS.map((unit) => {
                  const uc = UNIT_COLORS[unit.id];
                  return (
                    <div key={unit.id} className={`rounded-xl border p-2.5 ${uc.border}`}>
                      <Link
                        to={`/unit/${unit.id}`}
                        className={`mb-2 block text-xs font-extrabold ${uc.text}`}
                      >
                        {unit.title} ({unit.examMarks} د)
                      </Link>
                      <div className="space-y-1">
                        {unit.lessons.map((l) => (
                          <Link
                            key={l.id}
                            to={`/lesson/${l.id}`}
                            className="flex items-center justify-between rounded-lg px-2 py-1.5 text-xs text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
                          >
                            <span>
                              {l.number} {l.title}
                            </span>
                            {progress.completedLessons.includes(l.id) && (
                              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
                            )}
                          </Link>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Active Page Container */}
        <main className="min-w-0 flex-1">{children}</main>
      </div>

      {/* Footer */}
      <footer className="mt-12 border-t border-slate-200 bg-white/70 py-6 text-center text-xs text-slate-500 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-400">
        <div className="mx-auto max-w-7xl px-4">
          منصة المراجعة التفاعلية لمادة الكيمياء — الصف الحادي عشر (الفصل الدراسي الأول) • جميع المعلومات والأهداف والأسئلة والحلول مستخلصة حصريًا من ملفات المصادر المعتمدة داخل المجلد المرجعي دون أي إضافات خارجية • التقدّم محفوظ محليًا على جهازك.
        </div>
      </footer>

      {/* Global Search Modal */}
      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />

      {/* Global Periodic Table Modal */}
      {periodicOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="الجدول الدوري للعناصر الكيميائية"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-3 backdrop-blur-xs"
        >
          <div className="max-h-[90vh] w-full max-w-5xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-4 shadow-2xl sm:p-6 dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-3 flex items-center justify-between border-b border-slate-200 pb-3 dark:border-slate-800">
              <h3 className="text-base font-black text-slate-900 dark:text-white">
                الجدول الدوري للعناصر الكيميائية (المعتمد في الامتحانات المحاكية)
              </h3>
              <button
                type="button"
                onClick={() => setPeriodicOpen(false)}
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <PeriodicTableView compact />
          </div>
        </div>
      )}
    </div>
  );
};
