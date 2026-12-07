import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, XCircle, RotateCcw, Clock, ArrowLeft, AlertCircle } from 'lucide-react';
import { DIAGNOSTIC_QUESTIONS } from '../data/diagnosticTest';
import { UNITS_META } from '../data/curriculumMeta';
import { getLessonById } from '../data/units';
import { useProgress } from '../context/ProgressContext';
import { ChemText } from '../components/common/ChemText';
import { UNIT_COLORS } from '../components/common/SemanticBadge';

export const DiagnosticPage: React.FC = () => {
  const {
    progress,
    setDiagnosticAnswer,
    submitDiagnostic,
    resetDiagnostic,
    addMistake,
  } = useProgress();
  const [seconds, setSeconds] = useState(1800); // 30 minutes suggested
  const [timerActive, setTimerActive] = useState(false);

  useEffect(() => {
    if (!timerActive || progress.diagnosticSubmitted) return;
    const t = setInterval(() => setSeconds((s) => (s > 0 ? s - 1 : 0)), 1000);
    return () => clearInterval(t);
  }, [timerActive, progress.diagnosticSubmitted]);

  const answeredCount = Object.keys(progress.diagnosticAnswers).length;
  const totalScore = DIAGNOSTIC_QUESTIONS.filter(
    (q) => progress.diagnosticAnswers[q.id] === q.correctIndex
  ).length;

  const handleSubmit = () => {
    submitDiagnostic();
    setTimerActive(false);
    // Log any wrong or skipped diagnostic answers into mistakes
    for (const q of DIAGNOSTIC_QUESTIONS) {
      const chosen = progress.diagnosticAnswers[q.id];
      if (chosen !== q.correctIndex) {
        addMistake({
          id: `diag-${q.id}`,
          sourceType: 'diagnostic',
          sourceLabel: `الاختبار التشخيصي — س${q.id}`,
          unitId: q.unitId,
          lessonId: q.lessonId,
          question: q.question,
          userAnswer: chosen !== undefined ? q.options[chosen] : 'لم تُجب',
          correctAnswer: q.options[q.correctIndex],
          explanation: q.explanation,
          timestamp: new Date().toISOString(),
        });
      }
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const formatTime = (s: number) => {
    const m = Math.floor(s / 60);
    const rem = s % 60;
    return `${String(m).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
  };

  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-teal-200 bg-gradient-to-l from-teal-700 to-cyan-700 p-6 text-white shadow-lg dark:border-teal-900">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-bold">
              ابدأ من هنا • 25 سؤالًا (سؤال لكل درس)
            </span>
            <h1 className="mt-2 text-2xl font-black">الاختبار التشخيصي وخريطة نتيجتي</h1>
            <p className="mt-1 text-xs text-teal-100">
              الزمن المقترح: 30 دقيقة. أجب عن الأسئلة لتتلوّن خريطة الدروس تلقائيًا بالأخضر (متقن) والأحمر (يحتاج مراجعة).
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {!progress.diagnosticSubmitted && (
              <button
                type="button"
                onClick={() => setTimerActive((v) => !v)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-white/15 px-3 py-2 font-mono-chem text-xs font-bold backdrop-blur-xs hover:bg-white/25"
              >
                <Clock className="h-4 w-4" />
                <span>{formatTime(seconds)}</span>
                <span className="font-sans text-[11px]">
                  ({timerActive ? 'إيقاف' : 'تشغيل المؤقّت'})
                </span>
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                resetDiagnostic();
                setSeconds(1800);
                setTimerActive(false);
              }}
              className="inline-flex items-center gap-1.5 rounded-xl bg-white px-3 py-2 text-xs font-bold text-teal-800 hover:bg-slate-100"
            >
              <RotateCcw className="h-4 w-4" />
              <span>إعادة التشخيص</span>
            </button>
          </div>
        </div>
      </div>

      {/* Automatic Green / Red Result Map once submitted */}
      {progress.diagnosticSubmitted && (
        <section className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4 dark:border-slate-800">
            <div>
              <h2 className="text-lg font-black text-slate-900 dark:text-white">
                خريطة نتيجتي التفاعلية: {totalScore} من 25
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                الدروس باللون الأحمر هي نقطة انطلاقك الأهم للمراجعة!
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {UNITS_META.map((u) => {
                const uQs = DIAGNOSTIC_QUESTIONS.filter((q) => q.unitId === u.id);
                const uOk = uQs.filter(
                  (q) => progress.diagnosticAnswers[q.id] === q.correctIndex
                ).length;
                const uc = UNIT_COLORS[u.id];
                return (
                  <div
                    key={u.id}
                    className={`rounded-xl border px-3 py-1.5 text-xs font-bold ${uc.border} ${uc.soft} ${uc.text}`}
                  >
                    وحدة {u.number}: {uOk} / {uQs.length}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {DIAGNOSTIC_QUESTIONS.map((q) => {
              const ok = progress.diagnosticAnswers[q.id] === q.correctIndex;
              const lesson = getLessonById(q.lessonId);
              return (
                <Link
                  key={q.id}
                  to={`/lesson/${q.lessonId}`}
                  className={`flex items-center justify-between gap-2 rounded-xl border p-3 text-xs transition hover:shadow-sm ${
                    ok
                      ? 'border-emerald-300 bg-emerald-50/70 text-emerald-950 dark:border-emerald-800 dark:bg-emerald-950/35 dark:text-emerald-100'
                      : 'border-rose-300 bg-rose-50/80 text-rose-950 dark:border-rose-800 dark:bg-rose-950/40 dark:text-rose-100'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 font-extrabold">
                      <span
                        className={`inline-block h-2.5 w-2.5 rounded-full ${
                          ok ? 'bg-emerald-500' : 'bg-rose-600'
                        }`}
                      />
                      <span>
                        س{q.id} • {q.lessonId} {lesson?.title}
                      </span>
                    </div>
                    <div className="mt-0.5 truncate text-[11px] opacity-85">
                      الإجابة: <ChemText text={q.options[q.correctIndex]} /> —{' '}
                      <ChemText text={q.explanation} />
                    </div>
                  </div>
                  <ArrowLeft className="h-4 w-4 shrink-0" />
                </Link>
              );
            })}
          </div>
        </section>
      )}

      {/* Questions List */}
      <div className="space-y-4">
        {DIAGNOSTIC_QUESTIONS.map((q) => {
          const chosen = progress.diagnosticAnswers[q.id];
          const submitted = progress.diagnosticSubmitted;
          const uc = UNIT_COLORS[q.unitId];

          return (
            <div
              key={q.id}
              className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className={`rounded-lg px-2.5 py-0.5 text-xs font-extrabold ${uc.badge}`}>
                    سؤال {q.id}
                  </span>
                  <Link
                    to={`/lesson/${q.lessonId}`}
                    className="text-xs font-bold text-slate-500 hover:underline dark:text-slate-400"
                  >
                    درس {q.lessonId}
                  </Link>
                </div>
                {submitted && (
                  <span
                    className={`inline-flex items-center gap-1 text-xs font-bold ${
                      chosen === q.correctIndex ? 'text-emerald-600' : 'text-rose-600'
                    }`}
                  >
                    {chosen === q.correctIndex ? (
                      <>
                        <CheckCircle2 className="h-4 w-4" /> إجابة صحيحة
                      </>
                    ) : (
                      <>
                        <XCircle className="h-4 w-4" /> راجع الدرس {q.lessonId}
                      </>
                    )}
                  </span>
                )}
              </div>

              <p className="mb-3 text-sm font-bold text-slate-900 dark:text-slate-100">
                <ChemText text={q.question} />
              </p>

              <div className="grid gap-2 sm:grid-cols-2">
                {q.options.map((opt, idx) => {
                  const selected = chosen === idx;
                  const isCorrect = idx === q.correctIndex;
                  const labels = ['أ', 'ب', 'ج', 'د'];
                  let cls =
                    'border-slate-200 bg-slate-50 hover:bg-teal-50 dark:border-slate-700 dark:bg-slate-800/60 dark:hover:bg-slate-800';
                  if (!submitted && selected) {
                    cls =
                      'border-teal-600 bg-teal-50 ring-1 ring-teal-500 dark:border-teal-500 dark:bg-teal-950/50';
                  } else if (submitted) {
                    if (isCorrect) {
                      cls =
                        'border-emerald-500 bg-emerald-50 text-emerald-900 dark:border-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-100';
                    } else if (selected && !isCorrect) {
                      cls =
                        'border-rose-500 bg-rose-50 text-rose-900 dark:border-rose-600 dark:bg-rose-950/50 dark:text-rose-100';
                    }
                  }

                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={submitted}
                      onClick={() => setDiagnosticAnswer(q.id, idx)}
                      className={`flex items-center justify-between rounded-xl border px-3 py-2.5 text-right text-xs font-semibold transition ${cls}`}
                    >
                      <span>
                        <span className="ml-1.5 font-extrabold text-slate-500">
                          {labels[idx]})
                        </span>
                        <ChemText text={opt} />
                      </span>
                      {submitted && isCorrect && (
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                      )}
                      {submitted && selected && !isCorrect && (
                        <XCircle className="h-4 w-4 shrink-0 text-rose-600" />
                      )}
                    </button>
                  );
                })}
              </div>

              {submitted && (
                <div className="mt-3 rounded-xl bg-slate-50 p-2.5 text-xs text-slate-700 dark:bg-slate-800/70 dark:text-slate-300">
                  <span className="font-bold text-slate-900 dark:text-white">لماذا؟ </span>
                  <ChemText text={q.explanation} />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Submit Bar */}
      {!progress.diagnosticSubmitted && (
        <div className="sticky bottom-4 z-30 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white/95 p-4 shadow-xl backdrop-blur-md dark:border-slate-700 dark:bg-slate-900/95">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-700 dark:text-slate-200">
            <AlertCircle className="h-4 w-4 text-teal-600" />
            <span>أجبت عن {answeredCount} من أصل 25 سؤالًا</span>
          </div>
          <button
            type="button"
            onClick={handleSubmit}
            className="rounded-xl bg-teal-600 px-6 py-2.5 text-sm font-black text-white shadow-sm transition hover:bg-teal-700"
          >
            اعتماد النتيجة وتلوين خريطة الدروس
          </button>
        </div>
      )}
    </div>
  );
};
