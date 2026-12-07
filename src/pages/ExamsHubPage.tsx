import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Award, Clock, GraduationCap, Sparkles } from 'lucide-react';
import { ALL_MOCK_EXAMS } from '../data/exams';
import { useProgress } from '../context/ProgressContext';

export const ExamsHubPage: React.FC = () => {
  const { progress } = useProgress();

  return (
    <div className="space-y-6">
      <div className="rounded-3xl bg-gradient-to-l from-purple-700 via-indigo-700 to-blue-700 p-6 text-white shadow-lg">
        <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-bold">
          المرحلة الرابعة: حاكِ الامتحان بالوقت الكامل (2:30 ساعة • 60 درجة)
        </span>
        <h1 className="mt-2 flex items-center gap-2 text-2xl font-black sm:text-3xl">
          <GraduationCap className="h-7 w-7" />
          <span>الامتحانات المحاكية التفاعلية (أ، ب، ج، تحدي د)</span>
        </h1>
        <p className="mt-1 text-xs text-purple-100">
          كل نموذج مطابق لمواصفات وثيقة تقويم تعلّم الطلبة (34 مفردة / 60 درجة) مع الجدول الدوري ونموذج الإجابة الوزاري وتوزيع الدرجات.
        </p>
        <div className="mt-4">
          <Link
            to="/pre-exam"
            className="inline-flex items-center gap-1.5 rounded-xl bg-white/15 px-3.5 py-2 text-xs font-bold text-white hover:bg-white/25"
          >
            <Sparkles className="h-4 w-4 text-amber-300" />
            <span>راجع قسم «ما قبل الامتحانات المحاكية» أولًا</span>
          </Link>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {ALL_MOCK_EXAMS.map((exam) => {
          const st = progress.mockExams[exam.id];
          const score = Object.values(st.rubricScores).reduce((a, b) => a + b, 0);
          const isChallenge = exam.id === 'D';

          return (
            <div
              key={exam.id}
              className={`flex flex-col justify-between rounded-2xl border bg-white p-5 shadow-xs transition hover:shadow-md dark:bg-slate-900 ${
                isChallenge
                  ? 'border-amber-300 dark:border-amber-700'
                  : 'border-slate-200 dark:border-slate-800'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`rounded-xl px-3 py-1 text-xs font-black ${
                      isChallenge
                        ? 'bg-amber-100 text-amber-900 dark:bg-amber-950/70 dark:text-amber-200'
                        : 'bg-indigo-100 text-indigo-800 dark:bg-indigo-950/70 dark:text-indigo-200'
                    }`}
                  >
                    {exam.badge}
                  </span>
                  {st.submitted ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-3 py-1 font-mono-chem text-xs font-black text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-200">
                      <Award className="h-3.5 w-3.5" />
                      {score} / 60
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500">
                      <Clock className="h-3.5 w-3.5" />
                      150 دقيقة
                    </span>
                  )}
                </div>

                <h2 className="mt-3 text-lg font-black text-slate-900 dark:text-white">
                  {exam.title}
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  {exam.subtitle}
                </p>

                <div className="mt-3 flex flex-wrap gap-2 text-[11px] font-bold text-slate-500 dark:text-slate-400">
                  <span className="rounded-lg bg-slate-100 px-2.5 py-1 dark:bg-slate-800">
                    30 سؤالًا (34 مفردة)
                  </span>
                  <span className="rounded-lg bg-slate-100 px-2.5 py-1 dark:bg-slate-800">
                    10 اختيار من متعدد
                  </span>
                  <span className="rounded-lg bg-slate-100 px-2.5 py-1 dark:bg-slate-800">
                    60 درجة كاملة
                  </span>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3 dark:border-slate-800">
                <span className="text-xs text-slate-500">
                  {st.submitted ? 'مُصحّح ومحفوظ' : 'جاهز للبدء'}
                </span>
                <Link
                  to={`/exam/${exam.id}`}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-black text-white transition ${
                    isChallenge
                      ? 'bg-amber-600 hover:bg-amber-700'
                      : 'bg-indigo-600 hover:bg-indigo-700'
                  }`}
                >
                  <span>{st.submitted ? 'مراجعة أو إعادة الامتحان' : 'ابدأ الامتحان الآن'}</span>
                  <ArrowLeft className="h-4 w-4" />
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
