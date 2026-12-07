import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertOctagon, CheckCircle2, Trash2, ArrowLeft } from 'lucide-react';
import { useProgress } from '../context/ProgressContext';
import { ChemText } from '../components/common/ChemText';
import { UNIT_COLORS } from '../components/common/SemanticBadge';
import { UnitId } from '../types/chemistry';

export const MistakesPage: React.FC = () => {
  const { progress, toggleMistakeResolved, removeMistake } = useProgress();
  const [unitFilter, setUnitFilter] = useState<'all' | UnitId>('all');
  const [onlyUnresolved, setOnlyUnresolved] = useState(false);

  const filtered = progress.mistakes.filter((m) => {
    if (unitFilter !== 'all' && m.unitId !== unitFilter) return false;
    if (onlyUnresolved && m.resolved) return false;
    return true;
  });

  return (
    <div className="space-y-6">
      <div className="rounded-3xl bg-gradient-to-l from-rose-700 to-orange-700 p-6 text-white shadow-lg">
        <h1 className="flex items-center gap-2 text-2xl font-black">
          <AlertOctagon className="h-6 w-6" />
          <span>سجل أخطائي والمراجعة الموجّهة</span>
        </h1>
        <p className="mt-1 text-xs text-rose-100">
          تُجمع هنا تلقائيًا كلّ الأسئلة التي أخطأت فيها أو قيّمتها بأقلّ من الدرجة الكاملة في التشخيص وبنوك الأسئلة والامتحانات المحاكية لتراجعها قبل الاختبار النهائي.
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setUnitFilter('all')}
            className={`rounded-xl px-3 py-1.5 text-xs font-bold ${
              unitFilter === 'all'
                ? 'bg-rose-600 text-white'
                : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
            }`}
          >
            الكل ({progress.mistakes.length})
          </button>
          {(['1', '2', '3', '4', '5'] as UnitId[]).map((uId) => (
            <button
              key={uId}
              type="button"
              onClick={() => setUnitFilter(uId)}
              className={`rounded-xl px-3 py-1.5 text-xs font-bold ${
                unitFilter === uId
                  ? 'bg-rose-600 text-white'
                  : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              الوحدة {uId}
            </button>
          ))}
        </div>

        <label className="flex cursor-pointer items-center gap-2 text-xs font-bold">
          <input
            type="checkbox"
            checked={onlyUnresolved}
            onChange={(e) => setOnlyUnresolved(e.target.checked)}
            className="h-4 w-4 accent-rose-600"
          />
          <span>غير المُراجَعة فقط</span>
        </label>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500 dark:border-slate-800 dark:bg-slate-900">
          لا توجد أخطاء مسجّلة في هذا التصنيف حاليًا. أحسنت!
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((m) => {
            const uc = UNIT_COLORS[m.unitId];
            return (
              <div
                key={m.id}
                className={`rounded-2xl border p-4 transition ${
                  m.resolved
                    ? 'border-emerald-200 bg-emerald-50/40 opacity-80 dark:border-emerald-900 dark:bg-emerald-950/20'
                    : 'border-rose-200 bg-white dark:border-rose-900/60 dark:bg-slate-900'
                }`}
              >
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={`rounded-lg px-2.5 py-0.5 text-xs font-bold ${uc.badge}`}>
                      {m.sourceLabel}
                    </span>
                    <Link
                      to={`/lesson/${m.lessonId}`}
                      className="inline-flex items-center gap-1 text-xs font-extrabold text-teal-700 hover:underline dark:text-teal-300"
                    >
                      <span>راجع الدرس {m.lessonId}</span>
                      <ArrowLeft className="h-3.5 w-3.5" />
                    </Link>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => toggleMistakeResolved(m.id)}
                      className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-bold ${
                        m.resolved
                          ? 'bg-emerald-600 text-white'
                          : 'border border-slate-300 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                      }`}
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      <span>{m.resolved ? 'تمّت المراجعة ✓' : 'تحديد كمُراجَع'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => removeMistake(m.id)}
                      title="حذف من السجل"
                      className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-950/40"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <p className="text-xs font-bold leading-relaxed text-slate-900 dark:text-slate-100">
                  <ChemText text={m.question} />
                </p>

                <div className="mt-2.5 grid gap-2 text-xs sm:grid-cols-2">
                  {m.userAnswer && (
                    <div className="rounded-xl bg-rose-50 p-2.5 text-rose-900 dark:bg-rose-950/40 dark:text-rose-200">
                      <span className="font-black">إجابتك: </span>
                      <ChemText text={m.userAnswer} />
                    </div>
                  )}
                  <div className="rounded-xl bg-emerald-50 p-2.5 text-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200">
                    <span className="font-black">الإجابة الصحيحة: </span>
                    <ChemText text={m.correctAnswer} />
                  </div>
                </div>

                {m.explanation && (
                  <div className="mt-2 text-[11px] text-slate-600 dark:text-slate-400">
                    <span className="font-bold">توضيح: </span>
                    <ChemText text={m.explanation} />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
