import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  FileCheck2,
  Repeat,
  Moon,
  Clock,
  Calculator,
  Eye,
  BookOpen,
} from 'lucide-react';
import {
  COMMAND_VERBS,
  EXAM_SPECS,
  LAST_NIGHT_SHEET,
  QUESTION_PATTERNS,
  RECURRING_EXAM_QAS,
} from '../data/preExamData';
import { ChemText } from '../components/common/ChemText';
import { UNIT_COLORS } from '../components/common/SemanticBadge';

export const PreExamPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'specs' | 'patterns' | 'recurring' | 'lastNight'>('specs');
  const [revealedRecurring, setRevealedRecurring] = useState<Record<number, boolean>>({});

  return (
    <div className="space-y-6">
      <div className="rounded-3xl bg-gradient-to-l from-amber-600 via-orange-600 to-rose-600 p-6 text-white shadow-lg">
        <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-bold">
          قبل الامتحانات المحاكية — من حقيبة المراجعة النهائية (ص 3، 56، 57، 58، 119)
        </span>
        <h1 className="mt-2 text-2xl font-black sm:text-3xl">
          قسم ما قبل الامتحانات المحاكية
        </h1>
        <p className="mt-1 text-xs text-amber-100">
          تعرّف على مواصفات الورقة الامتحانية (60 درجة)، وأنماط الأسئلة الـ12 وكيف تجيب عنها، و21 سؤالًا تتكرر في الامتحانات، وورقة الليلة الأخيرة.
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {[
            { id: 'specs', label: 'اعرف امتحانك (المواصفات)', icon: FileCheck2 },
            { id: 'patterns', label: 'أنماط الأسئلة الـ12 وأفعال الأمر', icon: BookOpen },
            { id: 'recurring', label: '21 سؤالًا تتكرر وإجاباتها', icon: Repeat },
            { id: 'lastNight', label: 'ورقة الليلة الأخيرة (15 د)', icon: Moon },
          ].map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveTab(t.id as typeof activeTab)}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-black transition ${
                  activeTab === t.id
                    ? 'bg-white text-orange-700 shadow-sm'
                    : 'bg-white/15 text-white hover:bg-white/25'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* TAB 1: Know Your Exam */}
      {activeTab === 'specs' && (
        <div className="space-y-5">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              { label: 'الزمن', val: EXAM_SPECS.duration, icon: Clock },
              { label: 'الدرجة الكلّية', val: `${EXAM_SPECS.totalMarks} درجة`, icon: FileCheck2 },
              { label: 'عدد المفردات', val: EXAM_SPECS.itemCount, icon: BookOpen },
              { label: 'الأدوات', val: EXAM_SPECS.tools, icon: Calculator },
            ].map((b) => {
              const Icon = b.icon;
              return (
                <div
                  key={b.label}
                  className="rounded-2xl border border-slate-200 bg-white p-4 text-center shadow-xs dark:border-slate-800 dark:bg-slate-900"
                >
                  <Icon className="mx-auto mb-1.5 h-5 w-5 text-orange-600" />
                  <div className="text-[11px] font-semibold text-slate-500">{b.label}</div>
                  <div className="mt-0.5 text-sm font-black text-slate-900 dark:text-white">
                    {b.val}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Structure & Unit Weights */}
          <div className="grid gap-4 lg:grid-cols-2">
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
              <div className="border-b border-slate-200 bg-slate-50 px-4 py-3 text-sm font-black dark:border-slate-800 dark:bg-slate-800/70">
                ممّ يتكوّن الامتحان؟ ({EXAM_SPECS.sourceNote})
              </div>
              <table className="w-full text-right text-xs">
                <thead className="bg-slate-100/70 font-bold dark:bg-slate-800">
                  <tr>
                    <th className="px-3 py-2">نوع المفردة</th>
                    <th className="px-3 py-2">عدد المفردات</th>
                    <th className="px-3 py-2">درجة المفردة</th>
                    <th className="px-3 py-2">المجموع</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {EXAM_SPECS.structureRows.map((r) => (
                    <tr key={r.type}>
                      <td className="px-3 py-2.5 font-semibold">{r.type}</td>
                      <td className="px-3 py-2.5">{r.count}</td>
                      <td className="px-3 py-2.5">{r.markPerItem}</td>
                      <td className="px-3 py-2.5 font-bold">{r.total}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
              <div className="border-b border-slate-200 bg-slate-50 px-4 py-3 text-sm font-black dark:border-slate-800 dark:bg-slate-800/70">
                توزيع الدرجات على الوحدات (المجموع 60)
              </div>
              <div className="space-y-2.5 p-4">
                {EXAM_SPECS.unitWeights.map((u, idx) => {
                  const unitId = String(idx + 1) as '1' | '2' | '3' | '4' | '5';
                  const uc = UNIT_COLORS[unitId];
                  const pct = Math.round((u.marks / 60) * 100);
                  return (
                    <div key={u.unit} className="space-y-1 text-xs">
                      <div className="flex justify-between font-bold">
                        <span>{u.unit} ({u.lessons} دروس)</span>
                        <span className="font-mono-chem">{u.marks} درجة ({pct}%)</span>
                      </div>
                      <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                        <div
                          className={`h-full rounded-full ${uc.solid}`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Assessment Rules & Time Distribution */}
          <div className="grid gap-4 lg:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-4 space-y-2.5 dark:border-slate-800 dark:bg-slate-900">
              <h3 className="text-sm font-black text-slate-900 dark:text-white">
                أهداف التقويم والصعوبة وضوابط الورقة
              </h3>
              {EXAM_SPECS.assessmentRules.map((rule) => (
                <div key={rule.label} className="rounded-xl bg-slate-50 p-2.5 text-xs dark:bg-slate-800/60">
                  <span className="font-black text-indigo-700 dark:text-indigo-300">
                    {rule.label}:{' '}
                  </span>
                  <ChemText text={rule.text} />
                </div>
              ))}
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-4 space-y-4 dark:border-slate-800 dark:bg-slate-900">
              <div>
                <h3 className="mb-3 text-sm font-black text-slate-900 dark:text-white">
                  اقتراح لتوزيع الوقت (150 دقيقة)
                </h3>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {EXAM_SPECS.timePlan.map((tp) => (
                    <div
                      key={tp.label}
                      className="rounded-xl border border-teal-200 bg-teal-50/70 p-2.5 text-center dark:border-teal-800 dark:bg-teal-950/40"
                    >
                      <div className="font-mono-chem text-sm font-black text-teal-700 dark:text-teal-300">
                        {tp.duration}
                      </div>
                      <div className="mt-0.5 text-[11px] font-bold">{tp.label}</div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="rounded-xl border border-amber-200 bg-amber-50/80 p-3 text-xs leading-relaxed text-amber-950 dark:border-amber-800 dark:bg-amber-950/35 dark:text-amber-100">
                <span className="font-black">نصائح الأكاديمية: </span>
                {EXAM_SPECS.academyTips}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: 12 Question Patterns & Command Verbs */}
      {activeTab === 'patterns' && (
        <div className="space-y-5">
          <div className="grid gap-3 md:grid-cols-2">
            {QUESTION_PATTERNS.map((p, i) => (
              <div
                key={i}
                className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="mb-1.5 flex items-center justify-between gap-2">
                  <span className="text-sm font-black text-indigo-700 dark:text-indigo-300">
                    <ChemText text={p.pattern} />
                  </span>
                  <span className="shrink-0 rounded-lg bg-slate-100 px-2 py-0.5 font-mono-chem text-[11px] font-bold dark:bg-slate-800">
                    {p.marks} د
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-200">
                  <ChemText text={p.howToAnswer} />
                </p>
              </div>
            ))}
          </div>

          <div className="rounded-2xl border border-amber-300 bg-amber-50 p-4 dark:border-amber-800 dark:bg-amber-950/35">
            <h3 className="mb-2.5 text-sm font-black text-amber-950 dark:text-amber-100">
              أفعال الأمر في أسئلة الوزارة ومعنى كلّ منها:
            </h3>
            <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
              {COMMAND_VERBS.map((cv) => (
                <div
                  key={cv.verbs}
                  className="rounded-xl border border-amber-200 bg-white p-3 text-xs dark:border-amber-800 dark:bg-slate-900"
                >
                  <div className="font-black text-amber-800 dark:text-amber-300">{cv.verbs}</div>
                  <div className="mt-1 font-semibold text-slate-700 dark:text-slate-200">
                    {cv.meaning}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: 21 Recurring QAs */}
      {activeTab === 'recurring' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
            <div>
              <h2 className="text-sm font-black">
                أسئلة تتكرّر في الامتحان وإجاباتها النموذجية (21 سؤالًا)
              </h2>
              <p className="text-xs text-slate-500">
                احفظ الفكرة لا الكلمات؛ الأرقام والأسماء تتغيّر من امتحان لآخر. اختبر نفسك ثم اكشف الإجابة!
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                const allShown = Object.keys(revealedRecurring).length === RECURRING_EXAM_QAS.length;
                if (allShown) {
                  setRevealedRecurring({});
                } else {
                  const next: Record<number, boolean> = {};
                  RECURRING_EXAM_QAS.forEach((r) => (next[r.id] = true));
                  setRevealedRecurring(next);
                }
              }}
              className="rounded-xl bg-indigo-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-indigo-700"
            >
              إظهار / إخفاء جميع الإجابات
            </button>
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            {RECURRING_EXAM_QAS.map((item) => {
              const shown = Boolean(revealedRecurring[item.id]);
              return (
                <div
                  key={item.id}
                  className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900"
                >
                  <div className="mb-2 flex items-center justify-between">
                    <span className="rounded-lg bg-orange-100 px-2 py-0.5 font-mono-chem text-xs font-black text-orange-800 dark:bg-orange-950/60 dark:text-orange-200">
                      #{item.id}
                    </span>
                    {item.unitHint && (
                      <Link
                        to={`/lesson/${item.unitHint}`}
                        className="text-xs font-bold text-teal-600 hover:underline dark:text-teal-300"
                      >
                        راجع الدرس {item.unitHint} ↗
                      </Link>
                    )}
                  </div>
                  <div className="mb-3 text-xs font-bold leading-relaxed text-slate-900 dark:text-slate-100">
                    <ChemText text={item.question} />
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setRevealedRecurring((p) => ({ ...p, [item.id]: !p[item.id] }))
                    }
                    className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-emerald-700"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    <span>{shown ? 'إخفاء الإجابة' : 'عرض الإجابة النموذجية'}</span>
                  </button>
                  {shown && (
                    <div className="mt-2.5 rounded-xl bg-emerald-50 p-3 text-xs font-semibold leading-relaxed text-emerald-950 dark:bg-emerald-950/40 dark:text-emerald-100">
                      <ChemText text={item.answer} />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 4: Last Night Sheet */}
      {activeTab === 'lastNight' && (
        <div className="space-y-4">
          <div className="rounded-2xl border border-indigo-200 bg-indigo-50/70 p-4 dark:border-indigo-800 dark:bg-indigo-950/35">
            <h2 className="flex items-center gap-2 text-base font-black text-indigo-950 dark:text-indigo-100">
              <Sparkles className="h-5 w-5 text-indigo-600" />
              <span>{LAST_NIGHT_SHEET.title}</span>
            </h2>
            <p className="text-xs text-indigo-800 dark:text-indigo-200">
              {LAST_NIGHT_SHEET.subtitle}
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {LAST_NIGHT_SHEET.units.map((u) => {
              const uc = UNIT_COLORS[u.unitId];
              return (
                <div
                  key={u.unitId}
                  className={`rounded-2xl border bg-white p-4 shadow-xs dark:bg-slate-900 ${uc.border}`}
                >
                  <h3 className={`mb-2.5 text-sm font-black ${uc.text}`}>{u.title}</h3>
                  <ul className="space-y-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-200">
                    {u.points.map((pt, pi) => (
                      <li key={pi} className="flex items-start gap-2">
                        <span className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${uc.solid}`} />
                        <span>
                          <ChemText text={pt} />
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

          <div className="rounded-2xl border border-amber-300 bg-amber-50 p-4 text-xs font-bold leading-relaxed text-amber-950 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-100">
            <ChemText text={LAST_NIGHT_SHEET.finalExamReminder} />
          </div>
        </div>
      )}
    </div>
  );
};
