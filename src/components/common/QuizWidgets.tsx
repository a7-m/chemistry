import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, XCircle, Eye, RotateCcw, BookmarkPlus } from 'lucide-react';
import { BankQuestion } from '../../types/chemistry';
import { ChemText } from './ChemText';
import { VisualRenderer } from '../visuals/VisualRenderer';
import { useProgress } from '../../context/ProgressContext';

export const BankQuestionCard: React.FC<{
  q: BankQuestion;
  quizKey: string;
  showLessonLink?: boolean;
}> = ({ q, quizKey, showLessonLink = false }) => {
  const { progress, saveQuizAnswer, markQuizChecked, setQuizScore, addMistake } =
    useProgress();
  const state = progress.quizStates[quizKey];
  const userAns = state?.answers[q.id];
  const isChecked = Boolean(state?.checkedIds[q.id]);
  const awardedScore = state?.rubricScores[q.id];
  const [showAnswer, setShowAnswer] = useState(isChecked);

  const handleMcqSelect = (optIdx: number) => {
    saveQuizAnswer(quizKey, q.id, optIdx);
    markQuizChecked(quizKey, q.id, true);
    const correct = optIdx === q.correctOptionIndex;
    setQuizScore(quizKey, q.id, correct ? q.marks : 0);
    setShowAnswer(true);

    if (!correct && q.options && q.correctOptionIndex !== undefined) {
      addMistake({
        id: `bank-${q.id}`,
        sourceType: 'bank',
        sourceLabel: `بنك الوحدة ${q.unitId} (${q.code})`,
        unitId: q.unitId,
        lessonId: q.lessonId,
        question: q.question,
        userAnswer: q.options[optIdx],
        correctAnswer: q.options[q.correctOptionIndex],
        timestamp: new Date().toISOString(),
      });
    }
  };

  const handleSelfGrade = (marks: number) => {
    setQuizScore(quizKey, q.id, marks);
    markQuizChecked(quizKey, q.id, true);
    if (marks < q.marks) {
      addMistake({
        id: `bank-${q.id}`,
        sourceType: 'bank',
        sourceLabel: `بنك الوحدة ${q.unitId} (${q.code})`,
        unitId: q.unitId,
        lessonId: q.lessonId,
        question: q.question,
        userAnswer: typeof userAns === 'string' && userAns ? userAns : `حصلت على ${marks}/${q.marks}`,
        correctAnswer: q.answer ?? '',
        explanation: q.markingSummary,
        timestamp: new Date().toISOString(),
      });
    }
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs transition dark:border-slate-800 dark:bg-slate-900">
      <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-lg bg-orange-100 px-2.5 py-0.5 text-xs font-extrabold text-orange-800 dark:bg-orange-950/60 dark:text-orange-200">
            {q.code}
          </span>
          <span className="rounded-lg bg-slate-100 px-2 py-0.5 text-xs font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
            [{q.marks} {q.marks === 1 ? 'درجة' : q.marks === 2 ? 'درجتان' : 'درجات'}]
          </span>
          <span className="rounded-lg bg-indigo-50 px-2 py-0.5 font-mono-chem text-[11px] font-bold text-indigo-700 dark:bg-indigo-950/50 dark:text-indigo-300">
            {q.ao}
          </span>
          {showLessonLink && (
            <Link
              to={`/lesson/${q.lessonId}`}
              className="text-xs font-semibold text-teal-700 hover:underline dark:text-teal-300"
            >
              درس {q.lessonId} ↗
            </Link>
          )}
        </div>
        {awardedScore !== undefined && (
          <span
            className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${
              awardedScore === q.marks
                ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-200'
                : 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-200'
            }`}
          >
            درجتك: {awardedScore} / {q.marks}
          </span>
        )}
      </div>

      <div className="mb-3 text-sm font-semibold leading-relaxed text-slate-900 dark:text-slate-100">
        <ChemText text={q.question} />
      </div>

      {q.visualId && (
        <div className="mb-3">
          <VisualRenderer visualId={q.visualId} />
        </div>
      )}

      {q.table && (
        <div className="mb-3 overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700">
          <table className="w-full text-center text-xs">
            <thead className="bg-slate-100 font-bold dark:bg-slate-800">
              <tr>
                {q.table.headers.map((h, i) => (
                  <th key={i} className="px-3 py-2">
                    <ChemText text={h} />
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {q.table.rows.map((row, ri) => (
                <tr key={ri}>
                  {row.map((cell, ci) => (
                    <td key={ci} className="px-3 py-2">
                      <ChemText text={cell} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {q.type === 'mcq' && q.options ? (
        <div className="grid gap-2 sm:grid-cols-2">
          {q.options.map((opt, idx) => {
            const selected = userAns === idx;
            const isCorrectOpt = idx === q.correctOptionIndex;
            let cls =
              'border-slate-200 bg-slate-50 hover:bg-orange-50 dark:border-slate-700 dark:bg-slate-800/60 dark:hover:bg-slate-800';
            if (isChecked) {
              if (isCorrectOpt) {
                cls =
                  'border-emerald-500 bg-emerald-50 text-emerald-900 dark:border-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-100';
              } else if (selected && !isCorrectOpt) {
                cls =
                  'border-rose-500 bg-rose-50 text-rose-900 dark:border-rose-600 dark:bg-rose-950/50 dark:text-rose-100';
              }
            }
            return (
              <button
                key={idx}
                type="button"
                onClick={() => handleMcqSelect(idx)}
                className={`flex items-center justify-between rounded-xl border px-3 py-2.5 text-right text-xs font-semibold transition ${cls}`}
              >
                <ChemText text={opt} />
                {isChecked && isCorrectOpt && (
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                )}
                {isChecked && selected && !isCorrectOpt && (
                  <XCircle className="h-4 w-4 shrink-0 text-rose-600" />
                )}
              </button>
            );
          })}
        </div>
      ) : (
        <div className="space-y-3">
          <textarea
            rows={2}
            value={typeof userAns === 'string' ? userAns : ''}
            onChange={(e) => saveQuizAnswer(quizKey, q.id, e.target.value)}
            placeholder="اكتب حلّك هنا ثم اعرض نموذج الإجابة للتصحيح الذاتي..."
            className="w-full rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-xs text-slate-900 placeholder:text-slate-400 focus:border-orange-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-100"
          />
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setShowAnswer((s) => !s)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-emerald-700 transition"
            >
              <Eye className="h-3.5 w-3.5" />
              {showAnswer ? 'إخفاء الحل النموذجي' : 'عرض الحل النموذجي وتوزيع الدرجات'}
            </button>
            {isChecked && (
              <button
                type="button"
                onClick={() => {
                  markQuizChecked(quizKey, q.id, false);
                  setShowAnswer(false);
                }}
                className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-2.5 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                إعادة
              </button>
            )}
          </div>
        </div>
      )}

      {showAnswer && (
        <div className="mt-3 rounded-xl border border-emerald-200 bg-emerald-50/70 p-3 text-xs dark:border-emerald-800/60 dark:bg-emerald-950/35">
          <div className="font-bold text-emerald-900 dark:text-emerald-200">
            الإجابة النموذجية (الحلول المفصّلة):
          </div>
          <p className="mt-1 leading-relaxed text-slate-800 dark:text-slate-100">
            <ChemText text={q.answer ?? ''} />
          </p>
          {q.markingSummary && (
            <div className="mt-1.5 text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
              توزيع الدرجة: {q.markingSummary}
            </div>
          )}

          {q.type !== 'mcq' && (
            <div className="mt-2.5 flex flex-wrap items-center gap-1.5 border-t border-emerald-200 pt-2 dark:border-emerald-800/50">
              <span className="font-bold text-slate-700 dark:text-slate-200">قيّم إجابتك:</span>
              {Array.from({ length: q.marks + 1 }, (_, m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => handleSelfGrade(m)}
                  className={`rounded-lg px-2.5 py-1 font-mono-chem text-xs font-bold transition ${
                    awardedScore === m
                      ? 'bg-emerald-600 text-white'
                      : 'border border-slate-300 bg-white text-slate-700 hover:bg-emerald-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
                  }`}
                >
                  {m}
                </button>
              ))}
              <button
                type="button"
                onClick={() => handleSelfGrade(0)}
                className="mr-auto inline-flex items-center gap-1 rounded-lg border border-rose-200 bg-rose-50 px-2 py-1 text-[11px] font-bold text-rose-700 hover:bg-rose-100 dark:border-rose-800 dark:bg-rose-950/40 dark:text-rose-300"
              >
                <BookmarkPlus className="h-3.5 w-3.5" />
                حفظ في سجل الأخطاء
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
