import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  CheckCircle2,
  RotateCcw,
  Target,
  PenTool,
  Filter,
} from 'lucide-react';
import { getUnitById } from '../data/units';
import { UNIT_COLORS, SEMANTIC_META } from '../components/common/SemanticBadge';
import { useProgress } from '../context/ProgressContext';
import { BankQuestionCard } from '../components/common/QuizWidgets';
import { ChemText } from '../components/common/ChemText';

export const UnitPage: React.FC = () => {
  const { unitId = '1' } = useParams();
  const unit = getUnitById(unitId);
  const { progress, resetQuiz } = useProgress();
  const [filterMode, setFilterMode] = useState<'all' | 'wrongOnly'>('all');

  if (!unit) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center dark:border-slate-800 dark:bg-slate-900">
        <p className="font-bold">لم يتم العثور على هذه الوحدة.</p>
        <Link to="/" className="mt-3 inline-block text-sm font-bold text-teal-600 underline">
          العودة إلى الرئيسية
        </Link>
      </div>
    );
  }

  const uc = UNIT_COLORS[unit.id];
  const quizKey = `bank-unit-${unit.id}`;
  const quizState = progress.quizStates[quizKey];
  const bankEarned = unit.bankQuestions.reduce(
    (sum, q) => sum + (quizState?.rubricScores[q.id] ?? 0),
    0
  );

  const displayedQuestions =
    filterMode === 'all'
      ? unit.bankQuestions
      : unit.bankQuestions.filter((q) => {
          const score = quizState?.rubricScores[q.id];
          return score !== undefined && score < q.marks;
        });

  return (
    <div className="space-y-6">
      {/* Unit Header */}
      <section className={`rounded-3xl bg-gradient-to-l ${uc.gradient} p-6 text-white shadow-lg`}>
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-bold">
              {unit.subtitle}
            </span>
            <h1 className="mt-2 text-2xl font-black sm:text-3xl">{unit.title}</h1>
            <p className="mt-1 text-xs text-white/90">
              عدد الدروس: {unit.lessons.length} • وزن الوحدة في الامتحان النهائي: {unit.examMarks} من 60 درجة
            </p>
          </div>
          <div className="rounded-2xl bg-slate-950/25 px-4 py-3 text-center backdrop-blur-xs">
            <div className="text-[11px] opacity-90">رصيدك في بنك الوحدة</div>
            <div className="font-mono-chem text-xl font-black">
              {bankEarned} / {unit.bankTotalMarks}
            </div>
          </div>
        </div>
      </section>

      {/* Lessons List */}
      <section className="space-y-3">
        <h2 className="flex items-center gap-2 text-lg font-black text-slate-900 dark:text-white">
          <Target className="h-5 w-5 text-indigo-600" />
          <span>دروس الوحدة (اضغط على أي درس لفتح صفحته الكاملة)</span>
        </h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {unit.lessons.map((lesson) => {
            const done = progress.completedLessons.includes(lesson.id);
            return (
              <Link
                key={lesson.id}
                to={`/lesson/${lesson.id}`}
                className={`group flex flex-col justify-between rounded-2xl border bg-white p-4 shadow-xs transition hover:-translate-y-0.5 hover:shadow-md dark:bg-slate-900 ${
                  done ? 'border-emerald-300 dark:border-emerald-800' : uc.border
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className={`rounded-lg px-2.5 py-0.5 text-xs font-extrabold ${uc.badge}`}>
                      الدرس {lesson.number}
                    </span>
                    {done ? (
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600">
                        <CheckCircle2 className="h-4 w-4" /> مكتمل
                      </span>
                    ) : (
                      <span className="text-[11px] text-slate-400">
                        {lesson.objectives.length} أهداف تعليمية
                      </span>
                    )}
                  </div>
                  <h3 className="mt-2 text-base font-black text-slate-900 dark:text-white">
                    {lesson.title}
                  </h3>
                  {lesson.subtitle && (
                    <div className="font-mono-chem text-xs text-slate-500">{lesson.subtitle}</div>
                  )}
                  {lesson.isSupplemental && (
                    <div className="mt-2 rounded-lg bg-amber-50 px-2.5 py-1 text-[11px] font-semibold text-amber-800 dark:bg-amber-950/40 dark:text-amber-200">
                      <ChemText text={lesson.supplementalNote ?? ''} />
                    </div>
                  )}
                </div>
                <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-2.5 text-xs dark:border-slate-800">
                  <span className="text-slate-500">
                    {[lesson.textbookPage, lesson.haqibaPage, lesson.chem11Page]
                      .filter(Boolean)
                      .join(' • ')}
                  </span>
                  <span className={`inline-flex items-center gap-1 font-extrabold ${uc.text}`}>
                    ادرس الآن <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Unit Question Bank */}
      <section className="space-y-4">
        <div
          className={`flex flex-wrap items-center justify-between gap-3 rounded-2xl border p-4 ${SEMANTIC_META.practice.border} ${SEMANTIC_META.practice.bg}`}
        >
          <div className="flex items-center gap-2.5">
            <PenTool className={`h-5 w-5 ${SEMANTIC_META.practice.iconColor}`} />
            <div>
              <h2 className="text-base font-black text-slate-900 dark:text-white">
                بنك أسئلة {unit.title} ({unit.bankTotalMarks} درجة)
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                أسئلة بصياغة امتحانات الوزارة (م = معرفة، ت = تطبيق وتحليل، س = سؤال تحدٍّ) مع الحلول المفصّلة وتوزيع الدرجات.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setFilterMode((m) => (m === 'all' ? 'wrongOnly' : 'all'))}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold transition ${
                filterMode === 'wrongOnly'
                  ? 'border-rose-500 bg-rose-600 text-white'
                  : 'border-slate-300 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
              }`}
            >
              <Filter className="h-3.5 w-3.5" />
              <span>{filterMode === 'wrongOnly' ? 'عرض جميع الأسئلة' : 'مراجعة الأخطاء فقط'}</span>
            </button>

            <button
              type="button"
              onClick={() => resetQuiz(quizKey)}
              className="inline-flex items-center gap-1 rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>إعادة البنك</span>
            </button>
          </div>
        </div>

        <div className="space-y-4">
          {displayedQuestions.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center text-sm text-slate-500 dark:border-slate-800 dark:bg-slate-900">
              لا توجد أسئلة خاطئة مسجّلة في هذا البنك حاليًا!
            </div>
          ) : (
            displayedQuestions.map((q) => (
              <BankQuestionCard key={q.id} q={q} quizKey={quizKey} showLessonLink />
            ))
          )}
        </div>
      </section>
    </div>
  );
};
