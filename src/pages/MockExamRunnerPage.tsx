import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  CheckCircle2,
  Clock,
  Pause,
  Play,
  RotateCcw,
  Table2,
  X,
  XCircle,
  AlertTriangle,
  Filter,
} from 'lucide-react';
import { getMockExamById } from '../data/exams';
import { ExamId, useProgress } from '../context/ProgressContext';
import { ChemText } from '../components/common/ChemText';
import { VisualRenderer } from '../components/visuals/VisualRenderer';
import { PeriodicTableView } from '../components/visuals/PeriodicTableView';
import { UNIT_COLORS } from '../components/common/SemanticBadge';
import { UnitId } from '../types/chemistry';

export const MockExamRunnerPage: React.FC = () => {
  const { examId = 'A' } = useParams();
  const exam = getMockExamById(examId);
  const { progress, updateMockExam, resetMockExam, addMistake } = useProgress();
  const [timerRunning, setTimerRunning] = useState(false);
  const [periodicModal, setPeriodicModal] = useState(false);
  const [wrongOnly, setWrongOnly] = useState(false);

  const id = (exam?.id ?? 'A') as ExamId;
  const st = progress.mockExams[id];

  useEffect(() => {
    if (!timerRunning || st.submitted) return;
    const iv = setInterval(() => {
      updateMockExam(id, (prev) => ({
        ...prev,
        elapsedSeconds: prev.elapsedSeconds + 1,
      }));
    }, 1000);
    return () => clearInterval(iv);
  }, [timerRunning, st.submitted, id, updateMockExam]);

  if (!exam) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center dark:border-slate-800 dark:bg-slate-900">
        <p className="font-bold">لم يتم العثور على هذا الامتحان.</p>
        <Link to="/exams" className="mt-3 inline-block text-sm font-bold text-indigo-600 underline">
          العودة إلى الامتحانات المحاكية
        </Link>
      </div>
    );
  }

  const remainingSeconds = Math.max(0, exam.durationMinutes * 60 - st.elapsedSeconds);
  const hrs = Math.floor(remainingSeconds / 3600);
  const mins = Math.floor((remainingSeconds % 3600) / 60);
  const secs = remainingSeconds % 60;
  const timeFormatted = `${hrs}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;

  const totalEarned = Object.values(st.rubricScores).reduce((a, b) => a + b, 0);

  // Unit scores breakdown
  const unitMax: Record<UnitId, number> = { '1': 14, '2': 8, '3': 19, '4': 6, '5': 13 };
  const unitEarned: Record<UnitId, number> = { '1': 0, '2': 0, '3': 0, '4': 0, '5': 0 };
  for (const q of exam.questions) {
    if (q.subparts) {
      for (const sp of q.subparts) {
        unitEarned[q.unitId] += st.rubricScores[sp.id] ?? 0;
      }
    } else {
      unitEarned[q.unitId] += st.rubricScores[q.id] ?? 0;
    }
  }

  const handleSubmitExam = () => {
    setTimerRunning(false);
    const nextScores: Record<string, number> = { ...st.rubricScores };

    for (const q of exam.questions) {
      if (q.type === 'mcq' && q.correctIndex !== undefined && q.options) {
        const chosen = st.mcqAnswers[q.id];
        const ok = chosen === q.correctIndex;
        nextScores[q.id] = ok ? q.marks : 0;
        if (!ok) {
          addMistake({
            id: `mock-${exam.id}-${q.id}`,
            sourceType: 'mock',
            sourceLabel: `${exam.title} — س${q.number}`,
            unitId: q.unitId,
            lessonId: q.lessonId,
            question: q.stem,
            userAnswer: chosen !== undefined ? q.options[chosen] : 'لم تُجب',
            correctAnswer: q.options[q.correctIndex],
            timestamp: new Date().toISOString(),
          });
        }
      }
    }

    updateMockExam(id, (prev) => ({
      ...prev,
      submitted: true,
      rubricScores: nextScores,
    }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelfScoreItem = (
    itemKey: string,
    marks: number,
    maxMarks: number,
    meta: {
      unitId: UnitId;
      lessonId: string;
      questionText: string;
      correctAnswer: string;
      markingGuidance?: string;
    }
  ) => {
    updateMockExam(id, (prev) => ({
      ...prev,
      rubricScores: { ...prev.rubricScores, [itemKey]: marks },
    }));
    if (marks < maxMarks) {
      addMistake({
        id: `mock-${exam.id}-${itemKey}`,
        sourceType: 'mock',
        sourceLabel: `${exam.title} — ${itemKey}`,
        unitId: meta.unitId,
        lessonId: meta.lessonId,
        question: meta.questionText,
        userAnswer: st.textAnswers[itemKey] || `حصلت على ${marks}/${maxMarks}`,
        correctAnswer: meta.correctAnswer,
        explanation: meta.markingGuidance,
        timestamp: new Date().toISOString(),
      });
    }
  };

  const visibleQuestions = wrongOnly
    ? exam.questions.filter((q) => {
        if (q.subparts) {
          return q.subparts.some((sp) => (st.rubricScores[sp.id] ?? 0) < sp.marks);
        }
        return (st.rubricScores[q.id] ?? 0) < q.marks;
      })
    : exam.questions;

  return (
    <div className="space-y-6">
      {/* Top Sticky Exam Bar */}
      <div className="sticky top-16 z-30 rounded-2xl border border-slate-200 bg-white/95 p-4 shadow-md backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/95">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="rounded-lg bg-indigo-100 px-2.5 py-0.5 text-xs font-black text-indigo-800 dark:bg-indigo-950 dark:text-indigo-200">
                {exam.badge}
              </span>
              <h1 className="text-base font-black sm:text-lg">{exam.title}</h1>
            </div>
            <p className="text-[11px] text-slate-500">
              34 مفردة • 60 درجة • {st.submitted ? `درجتك الحالية: ${totalEarned} / 60` : 'أجب ثم اعتمد الورقة للتصحيح'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {!st.submitted && (
              <button
                type="button"
                onClick={() => setTimerRunning((r) => !r)}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-2 font-mono-chem text-xs font-black transition ${
                  timerRunning
                    ? 'bg-amber-100 text-amber-900 dark:bg-amber-950/60 dark:text-amber-200'
                    : 'bg-indigo-50 text-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-200'
                }`}
              >
                <Clock className="h-4 w-4" />
                <span>{timeFormatted}</span>
                {timerRunning ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              </button>
            )}

            <button
              type="button"
              onClick={() => setPeriodicModal(true)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-200 bg-indigo-50 px-3 py-2 text-xs font-bold text-indigo-800 dark:border-indigo-800 dark:bg-indigo-950/50 dark:text-indigo-200"
            >
              <Table2 className="h-4 w-4" />
              <span>الجدول الدوري</span>
            </button>

            {st.submitted && (
              <button
                type="button"
                onClick={() => setWrongOnly((w) => !w)}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold ${
                  wrongOnly
                    ? 'border-rose-500 bg-rose-600 text-white'
                    : 'border-slate-300 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                }`}
              >
                <Filter className="h-3.5 w-3.5" />
                <span>{wrongOnly ? 'عرض كل الأسئلة' : 'مراجعة الأخطاء فقط'}</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => {
                resetMockExam(id);
                setTimerRunning(false);
                setWrongOnly(false);
              }}
              className="inline-flex items-center gap-1 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>إعادة</span>
            </button>
          </div>
        </div>
      </div>

      {/* Results Summary Card when Submitted */}
      {st.submitted && (
        <section className="rounded-2xl border border-indigo-200 bg-white p-5 shadow-sm dark:border-indigo-800 dark:bg-slate-900 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-black text-slate-900 dark:text-white">
                نتيجة {exam.title}: {totalEarned} من 60 درجة
              </h2>
              <p className="text-xs text-slate-500">
                الأسئلة المقالية تُصحَّح ذاتيًا من نموذج الإجابة المرفق أسفل كل سؤال لتحديث المجموع فورًا.
              </p>
            </div>
            {totalEarned < 42 && (
              <Link
                to="/plan"
                className="inline-flex items-center gap-1.5 rounded-xl bg-amber-100 px-3 py-2 text-xs font-bold text-amber-900 dark:bg-amber-950/60 dark:text-amber-200"
              >
                <AlertTriangle className="h-4 w-4 text-amber-600" />
                <span>أقل من 42؟ راجع خريطة التغطية والدروس الأضعف</span>
              </Link>
            )}
          </div>

          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-5">
            {(['1', '2', '3', '4', '5'] as UnitId[]).map((uId) => {
              const uc = UNIT_COLORS[uId];
              return (
                <div
                  key={uId}
                  className={`rounded-xl border p-2.5 text-center ${uc.border} ${uc.soft}`}
                >
                  <div className={`text-xs font-bold ${uc.text}`}>الوحدة {uId}</div>
                  <div className="mt-0.5 font-mono-chem text-base font-black text-slate-900 dark:text-white">
                    {unitEarned[uId]} / {unitMax[uId]}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Questions */}
      <div className="space-y-4">
        {visibleQuestions.map((q) => {
          const uc = UNIT_COLORS[q.unitId];
          return (
            <div
              key={q.id}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-lg bg-slate-900 px-2.5 py-0.5 font-mono-chem text-xs font-black text-white dark:bg-slate-700">
                    س {q.number}
                  </span>
                  <span className="rounded-lg bg-slate-100 px-2 py-0.5 text-xs font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                    [{q.marks} {q.marks === 1 ? 'درجة' : q.marks === 2 ? 'درجتان' : 'درجات'}]
                  </span>
                  <Link
                    to={`/lesson/${q.lessonId}`}
                    className={`rounded-lg px-2 py-0.5 text-[11px] font-bold ${uc.badge}`}
                  >
                    درس {q.lessonId} ↗
                  </Link>
                  {q.ao && (
                    <span className="rounded bg-indigo-50 px-2 py-0.5 font-mono-chem text-[11px] font-bold text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-200">
                      {q.ao}
                    </span>
                  )}
                </div>
              </div>

              <div className="mb-3 text-sm font-bold leading-relaxed text-slate-900 dark:text-slate-100">
                <ChemText text={q.stem} />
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

              {/* Case 1: MCQ */}
              {q.type === 'mcq' && q.options && (
                <div className="grid gap-2 sm:grid-cols-2">
                  {q.options.map((opt, idx) => {
                    const selected = st.mcqAnswers[q.id] === idx;
                    const isCorrect = idx === q.correctIndex;
                    let cls =
                      'border-slate-200 bg-slate-50 hover:bg-indigo-50 dark:border-slate-700 dark:bg-slate-800/60';
                    if (!st.submitted && selected) {
                      cls =
                        'border-indigo-600 bg-indigo-50 ring-1 ring-indigo-500 dark:border-indigo-500 dark:bg-indigo-950/50';
                    } else if (st.submitted) {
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
                        disabled={st.submitted}
                        onClick={() =>
                          updateMockExam(id, (prev) => ({
                            ...prev,
                            mcqAnswers: { ...prev.mcqAnswers, [q.id]: idx },
                          }))
                        }
                        className={`flex items-center justify-between rounded-xl border px-3 py-2.5 text-right text-xs font-semibold transition ${cls}`}
                      >
                        <ChemText text={opt} />
                        {st.submitted && isCorrect && (
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                        )}
                        {st.submitted && selected && !isCorrect && (
                          <XCircle className="h-4 w-4 shrink-0 text-rose-600" />
                        )}
                      </button>
                    );
                  })}
                </div>
              )}

              {/* Case 2: Subparts */}
              {q.subparts && (
                <div className="space-y-4">
                  {q.subparts.map((sp) => {
                    const awarded = st.rubricScores[sp.id];
                    return (
                      <div
                        key={sp.id}
                        className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-800/40"
                      >
                        <div className="mb-2 flex items-center justify-between text-xs font-bold">
                          <span>
                            <span className="ml-1.5 rounded bg-indigo-100 px-1.5 py-0.5 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-200">
                              {sp.label}
                            </span>
                            <ChemText text={sp.prompt} />
                          </span>
                          <span className="shrink-0 text-slate-500">[{sp.marks} د]</span>
                        </div>
                        <textarea
                          rows={2}
                          value={st.textAnswers[sp.id] ?? ''}
                          onChange={(e) =>
                            updateMockExam(id, (prev) => ({
                              ...prev,
                              textAnswers: { ...prev.textAnswers, [sp.id]: e.target.value },
                            }))
                          }
                          placeholder="اكتب إجابتك هنا..."
                          className="w-full rounded-lg border border-slate-200 bg-white p-2 text-xs focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900"
                        />

                        {st.submitted && (
                          <div className="mt-2.5 rounded-xl border border-emerald-200 bg-emerald-50/80 p-3 text-xs dark:border-emerald-800 dark:bg-emerald-950/35">
                            <div className="font-bold text-emerald-900 dark:text-emerald-200">
                              نموذج الإجابة:
                            </div>
                            <p className="mt-1 text-slate-800 dark:text-slate-100">
                              <ChemText text={sp.answer} />
                            </p>
                            {sp.markingGuidance && (
                              <div className="mt-1 text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
                                توزيع الدرجة: {sp.markingGuidance}
                              </div>
                            )}
                            <div className="mt-2 flex flex-wrap items-center gap-1.5 border-t border-emerald-200 pt-2 dark:border-emerald-800/50">
                              <span className="font-bold">درجتك:</span>
                              {Array.from({ length: sp.marks + 1 }, (_, m) => (
                                <button
                                  key={m}
                                  type="button"
                                  onClick={() =>
                                    handleSelfScoreItem(sp.id, m, sp.marks, {
                                      unitId: q.unitId,
                                      lessonId: sp.lessonId ?? q.lessonId,
                                      questionText: `${q.stem} — (${sp.label}) ${sp.prompt}`,
                                      correctAnswer: sp.answer,
                                      markingGuidance: sp.markingGuidance,
                                    })
                                  }
                                  className={`rounded-lg px-2.5 py-1 font-mono-chem text-xs font-bold ${
                                    awarded === m
                                      ? 'bg-emerald-600 text-white'
                                      : 'border border-slate-300 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
                                  }`}
                                >
                                  {m}
                                </button>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Case 3: Single Short/Long without subparts */}
              {q.type !== 'mcq' && !q.subparts && (
                <div>
                  <textarea
                    rows={3}
                    value={st.textAnswers[q.id] ?? ''}
                    onChange={(e) =>
                      updateMockExam(id, (prev) => ({
                        ...prev,
                        textAnswers: { ...prev.textAnswers, [q.id]: e.target.value },
                      }))
                    }
                    placeholder="اكتب خطوات الحلّ والإجابة هنا..."
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800/60"
                  />

                  {st.submitted && (
                    <div className="mt-3 rounded-xl border border-emerald-200 bg-emerald-50/80 p-3 text-xs dark:border-emerald-800 dark:bg-emerald-950/35">
                      <div className="font-bold text-emerald-900 dark:text-emerald-200">
                        نموذج الإجابة:
                      </div>
                      <p className="mt-1 text-slate-800 dark:text-slate-100">
                        <ChemText text={q.answer ?? ''} />
                      </p>
                      {q.markingGuidance && (
                        <div className="mt-1 text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
                          توزيع الدرجة: {q.markingGuidance}
                        </div>
                      )}
                      <div className="mt-2 flex flex-wrap items-center gap-1.5 border-t border-emerald-200 pt-2 dark:border-emerald-800/50">
                        <span className="font-bold">درجتك:</span>
                        {Array.from({ length: q.marks + 1 }, (_, m) => (
                          <button
                            key={m}
                            type="button"
                            onClick={() =>
                              handleSelfScoreItem(q.id, m, q.marks, {
                                unitId: q.unitId,
                                lessonId: q.lessonId,
                                questionText: q.stem,
                                correctAnswer: q.answer ?? '',
                                markingGuidance: q.markingGuidance,
                              })
                            }
                            className={`rounded-lg px-2.5 py-1 font-mono-chem text-xs font-bold ${
                              st.rubricScores[q.id] === m
                                ? 'bg-emerald-600 text-white'
                                : 'border border-slate-300 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
                            }`}
                          >
                            {m}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Submit Exam Footer */}
      {!st.submitted && (
        <div className="sticky bottom-4 z-30 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white/95 p-4 shadow-xl backdrop-blur-md dark:border-slate-700 dark:bg-slate-900/95">
          <span className="text-xs font-bold text-slate-600 dark:text-slate-300">
            عند الانتهاء اضغط «إنهاء وفتح نموذج الإجابة الوزاري» لتصحيح الاختيار من متعدد وتقييم إجاباتك.
          </span>
          <button
            type="button"
            onClick={handleSubmitExam}
            className="rounded-xl bg-indigo-600 px-6 py-2.5 text-sm font-black text-white shadow-sm hover:bg-indigo-700"
          >
            إنهاء وفتح نموذج الإجابة الوزاري
          </button>
        </div>
      )}

      {/* Periodic Table Modal */}
      {periodicModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="الجدول الدوري للامتحان المحاكي"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-3 backdrop-blur-xs"
        >
          <div className="max-h-[90vh] w-full max-w-5xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-4 shadow-2xl sm:p-6 dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-3 flex items-center justify-between border-b border-slate-200 pb-3 dark:border-slate-800">
              <h3 className="text-base font-black">الجدول الدوري للامتحان المحاكي</h3>
              <button
                type="button"
                onClick={() => setPeriodicModal(false)}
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
