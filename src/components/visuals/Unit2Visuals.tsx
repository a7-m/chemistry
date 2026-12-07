import React, { useState } from 'react';

export const MoleTriangleFlowVisual: React.FC = () => (
  <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
    <h4 className="mb-3 text-sm font-bold text-slate-800 dark:text-slate-100">
      مثلثات ومخطّط حسابات المول والتناسب الكيميائي (r.t.p = 24.0 L)
    </h4>
    <div className="grid gap-3 sm:grid-cols-3" dir="ltr">
      {[
        { title: 'من الكتلة', top: 'm (g)', left: 'n (mol)', right: 'M (g/mol)', color: 'border-blue-300 bg-blue-50/70 dark:border-blue-800 dark:bg-blue-950/40' },
        { title: 'للغازات (r.t.p)', top: 'V (L)', left: 'n (mol)', right: '24.0 L/mol', color: 'border-teal-300 bg-teal-50/70 dark:border-teal-800 dark:bg-teal-950/40' },
        { title: 'للمحاليل', top: 'n (mol)', left: 'c (mol/L)', right: 'V (L)', color: 'border-violet-300 bg-violet-50/70 dark:border-violet-800 dark:bg-violet-950/40' },
      ].map((t) => (
        <div key={t.title} className={`rounded-2xl border p-3 text-center ${t.color}`}>
          <div className="mb-2 text-xs font-bold text-slate-700 dark:text-slate-200">{t.title}</div>
          <div className="mx-auto flex w-36 flex-col items-center rounded-xl border border-slate-300 bg-white/90 p-2 font-mono-chem text-xs font-bold text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100">
            <div className="border-b border-slate-300 pb-1 w-full dark:border-slate-700">{t.top}</div>
            <div className="grid grid-cols-2 divide-x divide-slate-300 pt-1 w-full dark:divide-slate-700">
              <span>{t.left}</span>
              <span>{t.right}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
    <p className="mt-2 text-center text-xs text-slate-500 dark:text-slate-400">
      تذكّر دائمًا تحويل الحجم من <bdi dir="ltr">cm³</bdi> أو <bdi dir="ltr">mL</bdi> إلى <bdi dir="ltr">L</bdi> بالقسمة على 1000 قبل التعويض.
    </p>
  </div>
);

export const LimitingReagentVisual: React.FC = () => (
  <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
    <h4 className="mb-3 text-sm font-bold text-slate-800 dark:text-slate-100">
      خطوات تحديد المادّة المحدّدة وحساب المردود الناتج
    </h4>
    <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-bold">
      {[
        '1. المعادلة الكيميائية الموزونة',
        '2. حساب مولات كل متفاعل (n = m ÷ M)',
        '3. القسمة على معامل كلّ منهما',
        '4. الناتج الأصغر = المادّة المحدّدة',
        '5. نحسب كتلة أو حجم الناتج منها فقط',
      ].map((step, i) => (
        <React.Fragment key={step}>
          <div className="rounded-xl border border-blue-200 bg-blue-50 px-3 py-2 text-blue-900 dark:border-blue-800 dark:bg-blue-950/50 dark:text-blue-100">
            {step}
          </div>
          {i < 4 && <span className="text-slate-400">←</span>}
        </React.Fragment>
      ))}
    </div>
  </div>
);

export const TitrationSetupVisual: React.FC = () => {
  const [readings, setReadings] = useState(['24.60', '24.15', '24.10', '24.10']);
  const nums = readings.map(Number).filter((n) => !Number.isNaN(n) && n > 0);
  // Find concordant cluster within 0.10
  const concordant = nums.filter((v, _, arr) =>
    arr.some((other, j) => arr.indexOf(v) !== j && Math.abs(v - other) <= 0.105)
  );
  const avg =
    concordant.length > 0
      ? (concordant.reduce((a, b) => a + b, 0) / concordant.length).toFixed(2)
      : '—';

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <div className="flex items-center justify-center rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
        <svg viewBox="0 0 320 220" className="h-52 w-auto">
          {/* Stand */}
          <rect x="45" y="192" width="170" height="8" rx="3" fill="#475569" />
          <rect x="65" y="20" width="8" height="175" rx="2" fill="#64748b" />
          <rect x="65" y="65" width="78" height="6" rx="2" fill="#64748b" />
          {/* Burette */}
          <rect x="135" y="18" width="16" height="92" rx="2" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2" />
          <rect x="137" y="42" width="12" height="66" fill="#38bdf8" opacity="0.65" />
          <circle cx="143" cy="116" r="5" fill="#0369a1" />
          <path d="M141,121 L145,121 L143,130 Z" fill="#0284c7" />
          {/* Drop */}
          <circle cx="143" cy="138" r="3" fill="#0284c7" />
          {/* Conical Flask */}
          <path
            d="M134,148 L152,148 L152,160 L174,190 L112,190 L134,160 Z"
            fill="#fce7f3"
            stroke="#db2777"
            strokeWidth="2"
          />
          <polygon points="120,178 166,178 172,188 114,188" fill="#f472b6" opacity="0.6" />
          {/* Labels */}
          <text x="170" y="55" fontSize="11" fontWeight="bold" fill="#0369a1">
            سحّاحة (محلول قياسي)
          </text>
          <text x="182" y="176" fontSize="11" fontWeight="bold" fill="#be185d">
            دورق مخروطي + كاشف
          </text>
        </svg>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
        <h4 className="mb-2 text-sm font-bold text-slate-800 dark:text-slate-100">
          حاسبة القراءات المتوافقة للسحّاحة (الفرق ≤ <bdi dir="ltr">0.10 cm³</bdi>)
        </h4>
        <div className="mb-3 grid grid-cols-4 gap-2" dir="ltr">
          {readings.map((val, i) => (
            <div key={i}>
              <label className="mb-1 block text-center text-[10px] text-slate-500">
                {i === 0 ? 'التجريبية' : `قراءة ${i}`}
              </label>
              <input
                type="text"
                value={val}
                onChange={(e) => {
                  const next = [...readings];
                  next[i] = e.target.value;
                  setReadings(next);
                }}
                className="w-full rounded-lg border border-slate-300 px-2 py-1 text-center font-mono-chem text-xs font-bold dark:border-slate-700 dark:bg-slate-800"
              />
            </div>
          ))}
        </div>
        <div className="rounded-xl bg-blue-50 p-3 text-xs dark:bg-blue-950/40">
          <div>
            القراءات المتوافقة:{' '}
            <bdi dir="ltr" className="font-mono-chem font-bold text-blue-700 dark:text-blue-300">
              {concordant.length > 0 ? concordant.map((v) => v.toFixed(2)).join(' , ') : 'لا يوجد'}
            </bdi>
          </div>
          <div className="mt-1">
            المتوسط المعتمد:{' '}
            <bdi dir="ltr" className="font-mono-chem font-bold text-emerald-700 dark:text-emerald-300">
              {avg} cm³
            </bdi>
          </div>
        </div>
      </div>
    </div>
  );
};
