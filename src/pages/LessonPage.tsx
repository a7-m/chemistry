import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Eye,
  GitBranch,
  HelpCircle,
  Scale,
  Sparkles,
  Target,
  AlertTriangle,
  PenTool,
} from 'lucide-react';
import { ALL_LESSONS, getLessonById, getUnitById } from '../data/units';
import { SEMANTIC_META, UNIT_COLORS } from '../components/common/SemanticBadge';
import { ChemText, ChemBlock } from '../components/common/ChemText';
import { VisualRenderer } from '../components/visuals/VisualRenderer';
import { BankQuestionCard } from '../components/common/QuizWidgets';
import { useProgress } from '../context/ProgressContext';

export const LessonPage: React.FC = () => {
  const { lessonId = '1-1' } = useParams();
  const lesson = getLessonById(lessonId);
  const { progress, toggleLessonComplete } = useProgress();
  const [showEnObjectives, setShowEnObjectives] = useState(false);
  const [revealedTry, setRevealedTry] = useState<Record<string, boolean>>({});
  const [tryInputs, setTryInputs] = useState<Record<string, string>>({});

  if (!lesson) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center dark:border-slate-800 dark:bg-slate-900">
        <p className="font-bold">لم يتم العثور على هذا الدرس.</p>
        <Link to="/" className="mt-3 inline-block text-sm font-bold text-teal-600 underline">
          العودة إلى الرئيسية
        </Link>
      </div>
    );
  }

  const unit = getUnitById(lesson.unitId);
  const uc = UNIT_COLORS[lesson.unitId];
  const isCompleted = progress.completedLessons.includes(lesson.id);

  const idx = ALL_LESSONS.findIndex((l) => l.id === lesson.id);
  const prevLesson = idx > 0 ? ALL_LESSONS[idx - 1] : null;
  const nextLesson = idx < ALL_LESSONS.length - 1 ? ALL_LESSONS[idx + 1] : null;

  const lessonBankQs =
    unit?.bankQuestions.filter((q) => q.lessonId === lesson.id) ?? [];

  return (
    <div className="space-y-6">
      {/* Lesson Header Banner */}
      <section className={`rounded-3xl bg-gradient-to-l ${uc.gradient} p-6 text-white shadow-lg`}>
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
              <Link to={`/unit/${lesson.unitId}`} className="rounded-full bg-white/20 px-3 py-1 hover:bg-white/30">
                {unit?.title}
              </Link>
              <span className="rounded-full bg-slate-950/25 px-3 py-1 font-mono-chem">
                الدرس {lesson.number}
              </span>
              {lesson.textbookPage && (
                <span className="rounded-full bg-white/15 px-2.5 py-1">
                  كتاب الطالب: {lesson.textbookPage}
                </span>
              )}
              {lesson.haqibaPage && (
                <span className="rounded-full bg-white/15 px-2.5 py-1">
                  الحقيبة: {lesson.haqibaPage}
                </span>
              )}
            </div>
            <h1 className="text-2xl font-black sm:text-3xl">{lesson.title}</h1>
            {lesson.subtitle && (
              <p className="font-mono-chem text-xs text-white/85">{lesson.subtitle}</p>
            )}
          </div>

          <button
            type="button"
            onClick={() => toggleLessonComplete(lesson.id)}
            className={`inline-flex items-center gap-2 rounded-2xl px-4 py-2.5 text-xs font-black shadow-sm transition ${
              isCompleted
                ? 'bg-emerald-500 text-white hover:bg-emerald-600'
                : 'bg-white text-slate-900 hover:bg-slate-100'
            }`}
          >
            <CheckCircle2 className="h-4 w-4" />
            <span>{isCompleted ? 'تم إكمال الدرس ✓' : 'تحديد الدرس كمكتمل'}</span>
          </button>
        </div>

        {lesson.isSupplemental && lesson.supplementalNote && (
          <div className="mt-4 rounded-xl border border-amber-300/50 bg-amber-950/35 px-3 py-2 text-xs text-amber-100">
            <ChemText text={lesson.supplementalNote} />
          </div>
        )}
      </section>

      {/* 1. Objectives & Success Criteria (Semantic Indigo) */}
      <section className={`rounded-2xl border p-5 ${SEMANTIC_META.objectives.border} ${SEMANTIC_META.objectives.bg}`}>
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <h2 className="flex items-center gap-2 text-base font-black text-indigo-950 dark:text-indigo-100">
            <Target className={`h-5 w-5 ${SEMANTIC_META.objectives.iconColor}`} />
            <span>أهداف ومعايير نجاح الدرس (من ملف الأهداف المعتمد نصًّا)</span>
          </h2>
          <button
            type="button"
            onClick={() => setShowEnObjectives((v) => !v)}
            className="rounded-lg border border-indigo-300 bg-white px-2.5 py-1 text-[11px] font-bold text-indigo-700 dark:border-indigo-700 dark:bg-slate-900 dark:text-indigo-200"
          >
            {showEnObjectives ? 'إخفاء النص الإنجليزي' : 'عرض النص الإنجليزي الموافق'}
          </button>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          <div className="space-y-2">
            <h3 className="text-xs font-extrabold text-indigo-800 dark:text-indigo-300">
              الأهداف التعليمية:
            </h3>
            {lesson.objectives.map((o) => (
              <div
                key={o.code}
                className="rounded-xl border border-indigo-200/80 bg-white/85 p-3 text-xs leading-relaxed dark:border-indigo-900 dark:bg-slate-900/80"
              >
                <span className="ml-2 inline-block rounded bg-indigo-100 px-1.5 py-0.5 font-mono-chem text-[11px] font-extrabold text-indigo-800 dark:bg-indigo-900 dark:text-indigo-200">
                  {o.code}
                </span>
                <ChemText text={o.ar} />
                {showEnObjectives && o.en && (
                  <p dir="ltr" className="mt-1.5 border-t border-indigo-100 pt-1 text-[11px] text-slate-500 dark:border-indigo-900/50 dark:text-slate-400">
                    {o.en}
                  </p>
                )}
              </div>
            ))}
          </div>

          <div className="space-y-2">
            <h3 className="text-xs font-extrabold text-indigo-800 dark:text-indigo-300">
              معايير النجاح:
            </h3>
            {lesson.successCriteria.map((s, i) => (
              <div
                key={`${s.code}-${i}`}
                className="rounded-xl border border-indigo-200/80 bg-white/85 p-3 text-xs leading-relaxed dark:border-indigo-900 dark:bg-slate-900/80"
              >
                <span className="ml-2 inline-block rounded bg-indigo-100 px-1.5 py-0.5 font-mono-chem text-[11px] font-extrabold text-indigo-800 dark:bg-indigo-900 dark:text-indigo-200">
                  {s.code}
                </span>
                <ChemText text={s.ar} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Visual Mind Map */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <h2 className="mb-4 flex items-center gap-2 text-base font-black text-slate-900 dark:text-white">
          <GitBranch className="h-5 w-5 text-teal-600" />
          <span>الخريطة الذهنية للدرس</span>
        </h2>
        <div className="flex flex-col items-center">
          <div className={`rounded-2xl bg-gradient-to-l ${uc.gradient} px-5 py-2.5 text-sm font-black text-white shadow-sm`}>
            <ChemText text={lesson.mindMap.center} />
          </div>
          <div className="my-2 h-4 w-0.5 bg-slate-300 dark:bg-slate-700" />
          <div className="grid w-full gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {lesson.mindMap.branches.map((br) => {
              const sm = SEMANTIC_META[br.color ?? 'definitions'];
              return (
                <div key={br.title} className={`rounded-2xl border p-3.5 ${sm.border} ${sm.bg}`}>
                  <div className="mb-2 text-xs font-black text-slate-900 dark:text-white">
                    <ChemText text={br.title} />
                  </div>
                  <ul className="space-y-1 text-xs text-slate-700 dark:text-slate-200">
                    {br.children.map((ch, i) => (
                      <li key={i} className="flex items-start gap-1.5">
                        <span className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${sm.dot}`} />
                        <span>
                          <ChemText text={ch} />
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Interactive Visual Diagrams & Charts */}
      {lesson.visualIds && lesson.visualIds.length > 0 && (
        <section className="space-y-4">
          <h2 className="flex items-center gap-2 text-base font-black text-slate-900 dark:text-white">
            <Sparkles className="h-5 w-5 text-amber-500" />
            <span>الرسومات والمخطّطات التفاعلية</span>
          </h2>
          {lesson.visualIds.map((vid) => (
            <VisualRenderer key={vid} visualId={vid} />
          ))}
        </section>
      )}

      {/* 4. Organized Summary Sections */}
      {lesson.summarySections.length > 0 && (
        <section className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-base font-black text-slate-900 dark:text-white">
            الشرح والملخّص المنظّم للمحتوى العلمي
          </h2>
          <div className="grid gap-4">
            {lesson.summarySections.map((sec, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-slate-100 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/40"
              >
                <h3 className="mb-2 text-sm font-extrabold text-slate-900 dark:text-slate-100">
                  <ChemText text={sec.title} />
                </h3>
                {sec.bullets && (
                  <ul className="space-y-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-200">
                    {sec.bullets.map((b, bi) => (
                      <li key={bi} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-500" />
                        <span>
                          <ChemText text={b} />
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 5. Definitions (Semantic Cyan) & Laws (Semantic Violet) */}
      {(lesson.definitions.length > 0 || lesson.laws.length > 0) && (
        <div className="grid gap-4 lg:grid-cols-2">
          {lesson.definitions.length > 0 && (
            <section className={`rounded-2xl border p-5 ${SEMANTIC_META.definitions.border} ${SEMANTIC_META.definitions.bg}`}>
              <h2 className="mb-3 flex items-center gap-2 text-base font-black text-cyan-950 dark:text-cyan-100">
                <BookOpen className={`h-5 w-5 ${SEMANTIC_META.definitions.iconColor}`} />
                <span>التعريفات والمصطلحات</span>
              </h2>
              <div className="space-y-2.5">
                {lesson.definitions.map((d) => (
                  <div
                    key={d.term}
                    className="rounded-xl border border-cyan-200 bg-white/90 p-3 text-xs dark:border-cyan-900 dark:bg-slate-900/85"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-black text-cyan-900 dark:text-cyan-200">
                        <ChemText text={d.term} />
                      </span>
                      {d.source && (
                        <span className="text-[10px] text-slate-400">{d.source}</span>
                      )}
                    </div>
                    <p className="mt-1 leading-relaxed text-slate-700 dark:text-slate-200">
                      <ChemText text={d.definition} />
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {lesson.laws.length > 0 && (
            <section className={`rounded-2xl border p-5 ${SEMANTIC_META.laws.border} ${SEMANTIC_META.laws.bg}`}>
              <h2 className="mb-3 flex items-center gap-2 text-base font-black text-violet-950 dark:text-violet-100">
                <Scale className={`h-5 w-5 ${SEMANTIC_META.laws.iconColor}`} />
                <span>القوانين والقواعد والمعادلات</span>
              </h2>
              <div className="space-y-2.5">
                {lesson.laws.map((law, i) => (
                  <div
                    key={i}
                    className="rounded-xl border border-violet-200 bg-white/90 p-3 text-xs dark:border-violet-900 dark:bg-slate-900/85"
                  >
                    <div className="font-black text-violet-900 dark:text-violet-200">
                      <ChemText text={law.title} />
                    </div>
                    {law.formula && <ChemBlock equation={law.formula} />}
                    {law.description && (
                      <p className="mt-1 text-slate-700 dark:text-slate-200">
                        <ChemText text={law.description} />
                      </p>
                    )}
                    {law.units && (
                      <div className="mt-1 text-[11px] font-semibold text-violet-700 dark:text-violet-300">
                        الوحدات: <ChemText text={law.units} />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      )}

      {/* 6. Comparison Tables */}
      {lesson.tables.length > 0 && (
        <section className="space-y-4">
          {lesson.tables.map((t, ti) => (
            <div
              key={ti}
              className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="border-b border-slate-200 bg-slate-50 px-4 py-3 text-sm font-black text-slate-900 dark:border-slate-800 dark:bg-slate-800/70 dark:text-white">
                <ChemText text={t.title} />
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-right text-xs">
                  <thead className="bg-slate-100/80 font-bold text-slate-800 dark:bg-slate-800 dark:text-slate-200">
                    <tr>
                      {t.headers.map((h, hi) => (
                        <th key={hi} className="px-4 py-2.5">
                          <ChemText text={h} />
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {t.rows.map((row, ri) => (
                      <tr key={ri} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                        {row.map((cell, ci) => (
                          <td key={ci} className="px-4 py-2.5 leading-relaxed">
                            <ChemText text={cell} />
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {t.note && (
                <div className="border-t border-slate-100 bg-amber-50/60 px-4 py-2 text-[11px] font-semibold text-amber-800 dark:border-slate-800 dark:bg-amber-950/30 dark:text-amber-200">
                  <ChemText text={t.note} />
                </div>
              )}
            </div>
          ))}
        </section>
      )}

      {/* 7. Why Q&A + Solved Examples + Haqiba Card (Remember / Ministry Solved / Common Mistakes) */}
      {(lesson.whyQuestions.length > 0 ||
        lesson.solvedExamples.length > 0 ||
        lesson.haqibaCard) && (
        <div className="space-y-4">
          {lesson.whyQuestions.length > 0 && (
            <section className={`rounded-2xl border p-5 ${SEMANTIC_META.notes.border} ${SEMANTIC_META.notes.bg}`}>
              <h2 className="mb-3 flex items-center gap-2 text-base font-black text-amber-950 dark:text-amber-100">
                <HelpCircle className="h-5 w-5 text-amber-600" />
                <span>أسئلة علّل والتفسيرات العلمية الهامة</span>
              </h2>
              <div className="space-y-2.5">
                {lesson.whyQuestions.map((w, i) => (
                  <div
                    key={i}
                    className="rounded-xl border border-amber-200 bg-white/90 p-3 text-xs dark:border-amber-900 dark:bg-slate-900/85"
                  >
                    <div className="font-black text-amber-900 dark:text-amber-200">
                      <ChemText text={w.question} />
                    </div>
                    <p className="mt-1 leading-relaxed text-slate-700 dark:text-slate-200">
                      <ChemText text={w.answer} />
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {lesson.solvedExamples.length > 0 && (
            <section className={`rounded-2xl border p-5 ${SEMANTIC_META.examples.border} ${SEMANTIC_META.examples.bg}`}>
              <h2 className="mb-3 flex items-center gap-2 text-base font-black text-emerald-950 dark:text-emerald-100">
                <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                <span>أمثلة محلولة خطوة بخطوة</span>
              </h2>
              <div className="space-y-3">
                {lesson.solvedExamples.map((ex, i) => (
                  <div
                    key={i}
                    className="rounded-xl border border-emerald-200 bg-white/90 p-4 text-xs dark:border-emerald-900 dark:bg-slate-900/85"
                  >
                    <div className="font-black text-emerald-900 dark:text-emerald-200">
                      {ex.title}
                    </div>
                    <p className="mt-1 font-semibold text-slate-800 dark:text-slate-100">
                      <ChemText text={ex.question} />
                    </p>
                    <ol className="mt-2 list-decimal space-y-1 pr-5 text-slate-700 dark:text-slate-300">
                      {ex.steps.map((st, si) => (
                        <li key={si}>
                          <ChemText text={st} />
                        </li>
                      ))}
                    </ol>
                    <div className="mt-2.5 rounded-lg bg-emerald-100/80 px-3 py-1.5 font-extrabold text-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-200">
                      الناتج النهائي: <ChemText text={ex.finalAnswer} />
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {lesson.haqibaCard && (
            <section className="grid gap-4 lg:grid-cols-2">
              <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-5 dark:border-emerald-900 dark:bg-emerald-950/25">
                <h3 className="mb-2 text-sm font-black text-emerald-900 dark:text-emerald-200">
                  سؤال محلول بأسلوب الوزارة (من الحقيبة)
                </h3>
                <p className="text-xs font-bold leading-relaxed text-slate-900 dark:text-slate-100">
                  <ChemText text={lesson.haqibaCard.solvedQuestion.question} />
                </p>
                <div className="mt-2.5 space-y-1 rounded-xl border border-emerald-200 bg-white p-3 text-xs leading-relaxed dark:border-emerald-800 dark:bg-slate-900">
                  {lesson.haqibaCard.solvedQuestion.answer.split('\n').map((line, li) => (
                    <div key={li}>
                      <ChemText text={line} />
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-rose-200 bg-rose-50/70 p-5 dark:border-rose-900 dark:bg-rose-950/25">
                <h3 className="mb-2 flex items-center gap-1.5 text-sm font-black text-rose-900 dark:text-rose-200">
                  <AlertTriangle className="h-4 w-4 text-rose-600" />
                  <span>أخطاء شائعة... انتبه!</span>
                </h3>
                <ul className="space-y-2 text-xs leading-relaxed text-slate-800 dark:text-slate-200">
                  {lesson.haqibaCard.commonMistakes.map((cm, ci) => (
                    <li
                      key={ci}
                      className="rounded-xl border border-rose-200 bg-white/90 p-2.5 dark:border-rose-900 dark:bg-slate-900"
                    >
                      <ChemText text={cm} />
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          )}
        </div>
      )}

      {/* 8. Practice: Try It Yourself + Lesson-Linked Bank Questions */}
      {(lesson.tryYourself.length > 0 || lessonBankQs.length > 0) && (
        <section className="space-y-4">
          <div className={`rounded-2xl border p-5 ${SEMANTIC_META.practice.border} ${SEMANTIC_META.practice.bg}`}>
            <h2 className="mb-3 flex items-center gap-2 text-base font-black text-orange-950 dark:text-orange-100">
              <PenTool className="h-5 w-5 text-orange-600" />
              <span>جرّب بنفسك (تطبيق مباشر مع الحلول المفصّلة)</span>
            </h2>
            {lesson.tryYourself.length > 0 && (
              <div className="grid gap-3 md:grid-cols-2">
                {lesson.tryYourself.map((t) => {
                  const shown = Boolean(revealedTry[t.id]);
                  return (
                    <div
                      key={t.id}
                      className="rounded-xl border border-orange-200 bg-white p-4 text-xs dark:border-orange-900 dark:bg-slate-900"
                    >
                      <div className="mb-1.5 flex items-center justify-between">
                        <span className="rounded bg-orange-100 px-2 py-0.5 font-bold text-orange-800 dark:bg-orange-950 dark:text-orange-200">
                          {t.label}
                        </span>
                        <span className="font-mono-chem text-[11px] font-bold text-indigo-700 dark:text-indigo-300">
                          {t.ao}
                        </span>
                      </div>
                      <p className="mb-2 font-bold leading-relaxed text-slate-900 dark:text-slate-100">
                        <ChemText text={t.question} />
                      </p>
                      <input
                        type="text"
                        value={tryInputs[t.id] ?? ''}
                        onChange={(e) =>
                          setTryInputs((p) => ({ ...p, [t.id]: e.target.value }))
                        }
                        placeholder="اكتب إجابتك هنا ثم تحقّق..."
                        className="mb-2 w-full rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs focus:border-orange-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setRevealedTry((p) => ({ ...p, [t.id]: !p[t.id] }))
                        }
                        className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-emerald-700"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        <span>{shown ? 'إخفاء الحل' : 'اعرض الحل النموذجي'}</span>
                      </button>
                      {shown && (
                        <div className="mt-2 rounded-lg bg-emerald-50 p-2.5 font-semibold text-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-200">
                          <ChemText text={t.answer} />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {lessonBankQs.length > 0 && (
            <div className="space-y-3">
              <h3 className="text-sm font-black text-slate-800 dark:text-slate-100">
                أسئلة بنك الوحدة المرتبطة بهذا الدرس ({lessonBankQs.length}):
              </h3>
              <div className="space-y-3">
                {lessonBankQs.map((q) => (
                  <BankQuestionCard
                    key={q.id}
                    q={q}
                    quizKey={`bank-unit-${lesson.unitId}`}
                  />
                ))}
              </div>
            </div>
          )}
        </section>
      )}

      {/* Prev / Next Navigation Footer */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4 dark:border-slate-800">
        {prevLesson ? (
          <Link
            to={`/lesson/${prevLesson.id}`}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
          >
            <ArrowRight className="h-4 w-4" />
            <span>
              السابق: {prevLesson.number} {prevLesson.title}
            </span>
          </Link>
        ) : (
          <span />
        )}

        {nextLesson && (
          <Link
            to={`/lesson/${nextLesson.id}`}
            className="inline-flex items-center gap-2 rounded-xl bg-teal-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-teal-700"
          >
            <span>
              التالي: {nextLesson.number} {nextLesson.title}
            </span>
            <ArrowLeft className="h-4 w-4" />
          </Link>
        )}
      </div>
    </div>
  );
};
