import React from 'react';
import { Link } from 'react-router-dom';
import { CalendarDays, CheckCircle2, Map, TrendingUp } from 'lucide-react';
import { COVERAGE_MAP, REVISION_PLAN_12_DAYS } from '../data/curriculumMeta';
import { ALL_UNITS } from '../data/units';
import { useProgress } from '../context/ProgressContext';
import { UNIT_COLORS } from '../components/common/SemanticBadge';

export const PlanAndCoveragePage: React.FC = () => {
  const { progress, togglePlanDay } = useProgress();

  const getBankScore = (unitId: string) => {
    const qs = ALL_UNITS.find((u) => u.id === unitId)?.bankQuestions ?? [];
    const st = progress.quizStates[`bank-unit-${unitId}`];
    return qs.reduce((sum, q) => sum + (st?.rubricScores[q.id] ?? 0), 0);
  };

  const getExamScore = (examId: 'A' | 'B' | 'C' | 'D') => {
    return Object.values(progress.mockExams[examId].rubricScores).reduce(
      (a, b) => a + b,
      0
    );
  };

  return (
    <div className="space-y-6">
      <div className="rounded-3xl bg-gradient-to-l from-blue-700 to-indigo-700 p-6 text-white shadow-lg">
        <h1 className="flex items-center gap-2 text-2xl font-black">
          <CalendarDays className="h-6 w-6" />
          <span>خطة المراجعة في 12 يومًا وسجل التقدّم وخريطة التغطية</span>
        </h1>
        <p className="mt-1 text-xs text-blue-100">
          الأيام موزّعة حسب وزن كل وحدة في الامتحان النهائي (60 درجة). علّم على كل يوم تنهيه!
        </p>
      </div>

      {/* 12-Day Revision Plan */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-base font-black">جدول خطة المراجعة (12 يومًا)</h2>
          <span className="rounded-full bg-emerald-100 px-3 py-1 font-mono-chem text-xs font-bold text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-200">
            {progress.planCompletedDays.length} / 12 يومًا
          </span>
        </div>
        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {REVISION_PLAN_12_DAYS.map((d) => {
            const done = progress.planCompletedDays.includes(d.day);
            return (
              <div
                key={d.day}
                className={`flex flex-col justify-between rounded-2xl border p-3.5 transition ${
                  done
                    ? 'border-emerald-300 bg-emerald-50/70 dark:border-emerald-800 dark:bg-emerald-950/30'
                    : 'border-slate-200 bg-slate-50/60 dark:border-slate-800 dark:bg-slate-800/40'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-lg bg-blue-100 px-2.5 py-0.5 text-xs font-black text-blue-800 dark:bg-blue-950 dark:text-blue-200">
                      اليوم {d.day}
                    </span>
                    <button
                      type="button"
                      onClick={() => togglePlanDay(d.day)}
                      className={`inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-bold ${
                        done
                          ? 'bg-emerald-600 text-white'
                          : 'border border-slate-300 bg-white text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
                      }`}
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      <span>{done ? 'أنهيته ✓' : 'تحديد كمنتهٍ'}</span>
                    </button>
                  </div>
                  <p className="mt-2 text-xs font-bold leading-relaxed text-slate-900 dark:text-slate-100">
                    {d.title}
                  </p>
                </div>
                <div className="mt-3 flex items-center justify-between text-[11px]">
                  <span className="text-slate-400">الحقيبة ص {d.haqibaPage}</span>
                  <Link
                    to={d.route}
                    className="font-extrabold text-blue-700 hover:underline dark:text-blue-300"
                  >
                    ابدأ المراجعة ↗
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Auto-Synced Progress Log */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <h2 className="mb-3 flex items-center gap-2 text-base font-black">
          <TrendingUp className="h-5 w-5 text-emerald-600" />
          <span>سجل تقدّمي التلقائي</span>
        </h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 text-xs">
          {[
            { label: 'بنك أسئلة الوحدة 1', score: getBankScore('1'), max: 50, to: '/unit/1' },
            { label: 'بنك أسئلة الوحدة 2', score: getBankScore('2'), max: 30, to: '/unit/2' },
            { label: 'بنك أسئلة الوحدة 3', score: getBankScore('3'), max: 74, to: '/unit/3' },
            { label: 'بنكا الوحدتين 4 و 5', score: getBankScore('4') + getBankScore('5'), max: 90, to: '/unit/4' },
            { label: 'الامتحان المحاكي (أ)', score: getExamScore('A'), max: 60, to: '/exam/A' },
            { label: 'الامتحان المحاكي (ب)', score: getExamScore('B'), max: 60, to: '/exam/B' },
            { label: 'الامتحان المحاكي (ج)', score: getExamScore('C'), max: 60, to: '/exam/C' },
            { label: 'امتحان التحدي (د)', score: getExamScore('D'), max: 60, to: '/exam/D' },
          ].map((row) => (
            <Link
              key={row.label}
              to={row.to}
              className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 transition hover:border-blue-400 dark:border-slate-800 dark:bg-slate-800/40"
            >
              <div className="font-bold text-slate-700 dark:text-slate-200">{row.label}</div>
              <div className="mt-1 font-mono-chem text-lg font-black text-blue-700 dark:text-blue-300">
                {row.score} / {row.max}
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Coverage Map */}
      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div className="border-b border-slate-200 bg-slate-50 px-5 py-4 dark:border-slate-800 dark:bg-slate-800/70">
          <h2 className="flex items-center gap-2 text-base font-black">
            <Map className="h-5 w-5 text-teal-600" />
            <span>خريطة التغطية: كلّ درس أين تجده (ص 131–132)</span>
          </h2>
          <p className="mt-0.5 text-xs text-slate-500">
            أخطأت في مفردة من امتحان محاكٍ؟ ابحث عن رقمها هنا وارجع إلى صفحة الدرس مباشرة.
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-right text-xs">
            <thead className="bg-slate-100 font-bold dark:bg-slate-800">
              <tr>
                <th className="px-3 py-2.5">الدرس</th>
                <th className="px-3 py-2.5">عنوان الدرس</th>
                <th className="px-3 py-2.5">كتاب الطالب</th>
                <th className="px-3 py-2.5">الحقيبة</th>
                <th className="px-3 py-2.5">نموذج (أ)</th>
                <th className="px-3 py-2.5">نموذج (ب)</th>
                <th className="px-3 py-2.5">نموذج (ج)</th>
                <th className="px-3 py-2.5">نموذج (د)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {COVERAGE_MAP.map((r) => {
                const uc = UNIT_COLORS[r.unitId];
                return (
                  <tr key={r.lessonId} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                    <td className="px-3 py-2">
                      <Link
                        to={`/lesson/${r.lessonId}`}
                        className={`rounded-md px-2 py-0.5 font-mono-chem font-bold ${uc.badge}`}
                      >
                        {r.lessonId}
                      </Link>
                    </td>
                    <td className="px-3 py-2 font-bold">
                      <Link to={`/lesson/${r.lessonId}`} className="hover:underline">
                        {r.title}
                      </Link>
                    </td>
                    <td className="px-3 py-2 text-slate-500">{r.bookPage}</td>
                    <td className="px-3 py-2 text-slate-500">ص {r.haqibaPage}</td>
                    <td className="px-3 py-2 font-semibold">{r.examA}</td>
                    <td className="px-3 py-2 font-semibold">{r.examB}</td>
                    <td className="px-3 py-2 font-semibold">{r.examC}</td>
                    <td className="px-3 py-2 font-semibold">{r.examD}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
