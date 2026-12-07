import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  Award,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  ClipboardCheck,
  GraduationCap,
  Sparkles,
  AlertOctagon,
  TrendingUp,
} from 'lucide-react';
import { ALL_UNITS } from '../data/units';
import { UNITS_META } from '../data/curriculumMeta';
import { DIAGNOSTIC_QUESTIONS } from '../data/diagnosticTest';
import { UNIT_COLORS, SemanticColorLegend } from '../components/common/SemanticBadge';
import { useProgress } from '../context/ProgressContext';
import { ChemText } from '../components/common/ChemText';

export const HomePage: React.FC = () => {
  const { progress } = useProgress();

  const completedCount = progress.completedLessons.length;
  const totalLessons = 27;
  const pctLessons = Math.round((completedCount / totalLessons) * 100);

  const diagCorrect = progress.diagnosticSubmitted
    ? DIAGNOSTIC_QUESTIONS.filter(
        (q) => progress.diagnosticAnswers[q.id] === q.correctIndex
      ).length
    : null;

  const examScores = (['A', 'B', 'C', 'D'] as const).map((id) => {
    const st = progress.mockExams[id];
    const total = Object.values(st.rubricScores).reduce((a, b) => a + b, 0);
    return { id, submitted: st.submitted, total };
  });

  const bestExam = examScores.reduce((max, e) => (e.total > max ? e.total : max), 0);

  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-l from-teal-700 via-indigo-700 to-purple-700 p-6 text-white shadow-xl sm:p-8">
        <div className="relative z-10 grid gap-6 lg:grid-cols-3 lg:items-center">
          <div className="lg:col-span-2 space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-bold backdrop-blur-xs">
              <Award className="h-4 w-4 text-amber-300" />
              <span>دليلك التفاعلي للدرجة الكاملة 60 / 60 — وثيقة 2026 / 2027</span>
            </div>
            <h1 className="text-2xl font-black leading-snug sm:text-3xl">
              منصّة الكيمياء التفاعلية — الصف الحادي عشر (الفصل الأوّل)
            </h1>
            <p className="max-w-2xl text-sm leading-relaxed text-slate-100">
              تجمع في مكانٍ واحد كلّ دروس المنهج، وأهدافه ومعايير نجاحه المعتمدة، والتعاريف والقوانين والرسومات التوضيحية، وبطاقات المراجعة، وبنوك الأسئلة، وقسم ما قبل الامتحانات المحاكية، و4 امتحانات محاكية كاملة بالتصحيح الفوري وسجل الأخطاء.
            </p>
            <div className="flex flex-wrap gap-2.5 pt-2">
              <Link
                to="/diagnostic"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-xs font-black text-indigo-800 shadow-sm transition hover:bg-slate-100"
              >
                <ClipboardCheck className="h-4 w-4" />
                <span>ابدأ بالاختبار التشخيصي (25 سؤالًا)</span>
              </Link>
              <Link
                to="/pre-exam"
                className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-4 py-2.5 text-xs font-bold text-white backdrop-blur-xs transition hover:bg-white/20"
              >
                <Sparkles className="h-4 w-4 text-amber-300" />
                <span>ما قبل الامتحانات المحاكية</span>
              </Link>
              <Link
                to="/exams"
                className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-4 py-2.5 text-xs font-bold text-white backdrop-blur-xs transition hover:bg-white/20"
              >
                <GraduationCap className="h-4 w-4" />
                <span>الامتحانات المحاكية (60 درجة)</span>
              </Link>
            </div>
          </div>

          {/* Student Progress Snapshot */}
          <div className="rounded-2xl border border-white/20 bg-slate-950/30 p-4 backdrop-blur-md space-y-3">
            <div className="flex items-center justify-between text-xs font-bold">
              <span>تقدّمك المحفوظ محليًا</span>
              <span className="font-mono-chem text-amber-300">{pctLessons}%</span>
            </div>
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/20">
              <div
                className="h-full rounded-full bg-gradient-to-l from-amber-300 to-emerald-400 transition-all"
                style={{ width: `${pctLessons}%` }}
              />
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="rounded-xl bg-white/10 p-2.5">
                <div className="text-[11px] text-slate-200">الدروس المكتملة</div>
                <div className="mt-0.5 font-mono-chem text-base font-black">
                  {completedCount} / {totalLessons}
                </div>
              </div>
              <div className="rounded-xl bg-white/10 p-2.5">
                <div className="text-[11px] text-slate-200">التشخيص</div>
                <div className="mt-0.5 font-mono-chem text-base font-black">
                  {diagCorrect !== null ? `${diagCorrect} / 25` : 'لم يُحلّ'}
                </div>
              </div>
              <div className="rounded-xl bg-white/10 p-2.5">
                <div className="text-[11px] text-slate-200">أعلى امتحان محاكٍ</div>
                <div className="mt-0.5 font-mono-chem text-base font-black">
                  {bestExam} / 60
                </div>
              </div>
              <div className="rounded-xl bg-white/10 p-2.5">
                <div className="text-[11px] text-slate-200">خطة 12 يومًا</div>
                <div className="mt-0.5 font-mono-chem text-base font-black">
                  {progress.planCompletedDays.length} / 12
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4-Stage Learning Journey */}
      <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {[
          {
            step: '1. شخّص',
            desc: 'حلّ 25 سؤالًا (سؤال لكل درس) ولوّن خريطة نتيجتك التلقائية.',
            to: '/diagnostic',
            icon: ClipboardCheck,
            cls: 'border-teal-200 bg-teal-50/70 text-teal-900 dark:border-teal-800 dark:bg-teal-950/35 dark:text-teal-100',
          },
          {
            step: '2. راجع',
            desc: 'ابدأ بالدروس الحمراء: الأهداف، الشرح، الرسومات، والأخطاء الشائعة.',
            to: '/plan',
            icon: CalendarDays,
            cls: 'border-blue-200 bg-blue-50/70 text-blue-900 dark:border-blue-800 dark:bg-blue-950/35 dark:text-blue-100',
          },
          {
            step: '3. تدرّب',
            desc: 'حلّ بنوك أسئلة كل وحدة بصياغة الوزارة وتدرّب على أنماط الامتحان.',
            to: '/pre-exam',
            icon: TrendingUp,
            cls: 'border-orange-200 bg-orange-50/70 text-orange-900 dark:border-orange-800 dark:bg-orange-950/35 dark:text-orange-100',
          },
          {
            step: '4. حاكِ الامتحان',
            desc: '4 نماذج محاكية كاملة (60 درجة / ساعتان ونصف) مع سجل أخطائك.',
            to: '/exams',
            icon: GraduationCap,
            cls: 'border-purple-200 bg-purple-50/70 text-purple-900 dark:border-purple-800 dark:bg-purple-950/35 dark:text-purple-100',
          },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.step}
              to={item.to}
              className={`group flex flex-col justify-between rounded-2xl border p-4 transition hover:-translate-y-0.5 hover:shadow-md ${item.cls}`}
            >
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-sm font-black">{item.step}</span>
                  <Icon className="h-5 w-5 opacity-80" />
                </div>
                <p className="text-xs leading-relaxed opacity-90">{item.desc}</p>
              </div>
              <div className="mt-3 flex items-center gap-1 text-xs font-extrabold">
                <span>انتقل الآن</span>
                <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />
              </div>
            </Link>
          );
        })}
      </section>

      {/* Fixed Educational Semantic Color Legend */}
      <SemanticColorLegend />

      {/* Units & Lessons Grid */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-xl font-black text-slate-900 dark:text-white">
              الوحدات الخمس والدروس الكاملة
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              موزّعة حسب وزن الدرجات في الامتحان النهائي (المجموع = 60 درجة)
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link
              to="/definitions"
              className="inline-flex items-center gap-1.5 rounded-xl border border-cyan-200 bg-cyan-50 px-3 py-2 text-xs font-bold text-cyan-800 hover:bg-cyan-100 dark:border-cyan-800 dark:bg-cyan-950/50 dark:text-cyan-200"
            >
              <BookOpen className="h-4 w-4" />
              <span>مسرد التعاريف والمصطلحات</span>
            </Link>
            <Link
              to="/mistakes"
              className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-bold text-rose-800 hover:bg-rose-100 dark:border-rose-800 dark:bg-rose-950/50 dark:text-rose-200"
            >
              <AlertOctagon className="h-4 w-4" />
              <span>سجل أخطائي ({progress.mistakes.length})</span>
            </Link>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {ALL_UNITS.map((unit, idx) => {
            const meta = UNITS_META[idx];
            const uc = UNIT_COLORS[unit.id];
            const doneCount = unit.lessons.filter((l) =>
              progress.completedLessons.includes(l.id)
            ).length;

            return (
              <div
                key={unit.id}
                className={`flex flex-col justify-between overflow-hidden rounded-2xl border bg-white shadow-xs transition hover:shadow-md dark:bg-slate-900 ${uc.border}`}
              >
                <div>
                  <div className={`bg-gradient-to-l ${uc.gradient} p-4 text-white`}>
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="text-xs font-bold opacity-90">
                          {unit.lessons.length} دروس • بنك {unit.bankTotalMarks} درجة
                        </div>
                        <h3 className="mt-0.5 text-lg font-black">{unit.title}</h3>
                      </div>
                      <span className="shrink-0 rounded-xl bg-white/20 px-3 py-1.5 font-mono-chem text-sm font-black backdrop-blur-xs">
                        {unit.examMarks} / 60
                      </span>
                    </div>
                  </div>

                  <div className="p-4 space-y-3">
                    <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                      <ChemText text={meta.description} />
                    </p>

                    <div className="flex flex-wrap gap-1.5">
                      {unit.lessons.map((lesson) => {
                        const isDone = progress.completedLessons.includes(lesson.id);
                        return (
                          <Link
                            key={lesson.id}
                            to={`/lesson/${lesson.id}`}
                            className={`inline-flex items-center gap-1 rounded-xl border px-2.5 py-1.5 text-xs font-bold transition ${
                              isDone
                                ? 'border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200'
                                : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                            }`}
                          >
                            {isDone && <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />}
                            <span>
                              {lesson.number} {lesson.title}
                            </span>
                            {lesson.isSupplemental && (
                              <span className="rounded bg-amber-100 px-1 text-[9px] text-amber-800 dark:bg-amber-900/60 dark:text-amber-200">
                                أهداف+ملخص
                              </span>
                            )}
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-slate-100 bg-slate-50/70 px-4 py-3 dark:border-slate-800 dark:bg-slate-950/40">
                  <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                    الإنجاز: {doneCount} من {unit.lessons.length} دروس
                  </span>
                  <Link
                    to={`/unit/${unit.id}`}
                    className={`inline-flex items-center gap-1 text-xs font-black ${uc.text} hover:underline`}
                  >
                    <span>افتح الوحدة وبنك الأسئلة</span>
                    <ArrowLeft className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
