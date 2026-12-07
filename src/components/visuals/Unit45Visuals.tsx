import React, { useState } from 'react';

export const OxidationRulesCheatVisual: React.FC = () => (
  <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
    <h4 className="mb-3 text-sm font-bold text-slate-800 dark:text-slate-100">
      ملخّص بصري لقواعد أعداد التأكسد الستّة والاستثناءات
    </h4>
    <div className="grid gap-2.5 sm:grid-cols-3 lg:grid-cols-6 text-center text-xs">
      {[
        { t: 'عنصر حرّ', v: '0', ex: 'Cl₂, Na, S₈' },
        { t: 'المجموعات 1، 2، 3', v: '+1, +2, +3', ex: 'Na⁺, Mg²⁺, Al³⁺' },
        { t: 'الفلور F', v: '−1 دائمًا', ex: 'NaF, SF₆' },
        { t: 'الهيدروجين H', v: '+1 (هيدريد −1)', ex: 'H₂O / NaH' },
        { t: 'الأكسجين O', v: '−2 (فوق أكسيد −1)', ex: 'H₂O / H₂O₂' },
        { t: 'المجموع', v: '0 أو الشحنة', ex: 'MnO₄⁻ = −1' },
      ].map((c) => (
        <div
          key={c.t}
          className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-2.5 dark:border-emerald-800 dark:bg-emerald-950/35"
        >
          <div className="font-bold text-emerald-900 dark:text-emerald-200">{c.t}</div>
          <bdi dir="ltr" className="my-1 block font-mono-chem text-sm font-extrabold text-slate-900 dark:text-white">
            {c.v}
          </bdi>
          <bdi dir="ltr" className="text-[10px] text-slate-500 dark:text-slate-400">
            {c.ex}
          </bdi>
        </div>
      ))}
    </div>
  </div>
);

export const RedoxTransferAndBalanceVisual: React.FC = () => (
  <div className="grid gap-4 lg:grid-cols-2">
    <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
      <h4 className="mb-2 text-sm font-bold text-slate-800 dark:text-slate-100">
        تتبّع تغيّر أعداد التأكسد (<bdi dir="ltr">MnO₄⁻ + 5Fe²⁺ + 8H⁺</bdi>)
      </h4>
      <svg viewBox="0 0 380 135" className="w-full h-auto" style={{ direction: 'ltr' }}>
        <text x="190" y="72" textAnchor="middle" fontSize="13" fontWeight="bold" fill="#0f172a">
          MnO₄⁻ + 5Fe²⁺ + 8H⁺  →  Mn²⁺ + 5Fe³⁺ + 4H₂O
        </text>
        {/* Reduction arc Mn: +7 -> +2 */}
        <path d="M55,54 Q140,12 225,54" fill="none" stroke="#e11d48" strokeWidth="2.5" />
        <polygon points="222,49 229,56 220,56" fill="#e11d48" />
        <text x="140" y="24" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#e11d48">
          اختزال: Mn (+7 → +2) عامل مؤكسِد
        </text>

        {/* Oxidation arc Fe: +2 -> +3 */}
        <path d="M110,84 Q190,122 272,84" fill="none" stroke="#0284c7" strokeWidth="2.5" />
        <polygon points="269,89 276,82 267,82" fill="#0284c7" />
        <text x="190" y="122" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#0284c7">
          أكسدة: Fe (+2 → +3) عامل مختزِل
        </text>
      </svg>
    </div>

    <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
      <h4 className="mb-2 text-sm font-bold text-slate-800 dark:text-slate-100">
        مخطّط وزن معادلات الأكسدة-اختزال
      </h4>
      <div className="space-y-1.5 text-xs">
        {[
          '1. حدّد أعداد التأكسد للعناصر التي تغيّرت.',
          '2. احسب مقدار الزيادة (أكسدة) ومقدار النقصان (اختزال).',
          '3. ساوِ الزيادة الكلّية بالنقصان الكلّي بالضرب في المعاملات.',
          '4. وازن الشحنات بـ H⁺ أو OH⁻ ثم الأكسجين والهيدروجين بالماء H₂O.',
          '5. تحقّق من تساوي الذرّات والشحنات في الطرفين.',
        ].map((s) => (
          <div
            key={s}
            className="rounded-lg border border-emerald-200 bg-emerald-50/60 px-3 py-1.5 font-semibold text-emerald-950 dark:border-emerald-800 dark:bg-emerald-950/30 dark:text-emerald-100"
          >
            {s}
          </div>
        ))}
      </div>
    </div>
  </div>
);

export const EquilibriumRateChartsVisual: React.FC = () => (
  <div className="grid gap-4 lg:grid-cols-2">
    <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
      <h4 className="mb-2 text-sm font-bold text-slate-800 dark:text-slate-100">
        تساوي معدّل سرعة التفاعل الأمامي والعكسي عند الاتزان
      </h4>
      <svg viewBox="0 0 360 165" className="w-full h-auto" style={{ direction: 'ltr' }}>
        <line x1="40" y1="15" x2="40" y2="135" stroke="#94a3b8" strokeWidth="1.5" />
        <line x1="40" y1="135" x2="340" y2="135" stroke="#94a3b8" strokeWidth="1.5" />
        {/* Forward decreases */}
        <path d="M40,25 Q120,78 195,82 L330,82" fill="none" stroke="#e11d48" strokeWidth="3" />
        {/* Reverse increases */}
        <path d="M40,135 Q120,86 195,82 L330,82" fill="none" stroke="#2563eb" strokeWidth="3" />
        <line x1="195" y1="20" x2="195" y2="135" stroke="#9333ea" strokeDasharray="4,3" />
        <text x="195" y="149" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#7e22ce">
          بدء حالة الاتزان (المعدّلان متساويان)
        </text>
        <text x="85" y="42" fontSize="10" fontWeight="bold" fill="#e11d48">معدّل الأمامي</text>
        <text x="85" y="122" fontSize="10" fontWeight="bold" fill="#2563eb">معدّل العكسي</text>
      </svg>
    </div>

    <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
      <h4 className="mb-2 text-sm font-bold text-slate-800 dark:text-slate-100">
        ثبات التراكيز عند الاتزان (<bdi dir="ltr">H₂ + I₂ ⇌ 2HI</bdi>)
      </h4>
      <svg viewBox="0 0 360 165" className="w-full h-auto" style={{ direction: 'ltr' }}>
        <line x1="40" y1="15" x2="40" y2="135" stroke="#94a3b8" strokeWidth="1.5" />
        <line x1="40" y1="135" x2="340" y2="135" stroke="#94a3b8" strokeWidth="1.5" />
        {/* HI rises to 8.64 */}
        <path d="M40,135 Q120,45 200,36 L330,36" fill="none" stroke="#16a34a" strokeWidth="3" />
        {/* H2/I2 drops to 0.68 */}
        <path d="M40,75 Q120,120 200,124 L330,124" fill="none" stroke="#ea580c" strokeWidth="3" />
        <line x1="200" y1="20" x2="200" y2="135" stroke="#9333ea" strokeDasharray="4,3" />
        <text x="270" y="30" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#15803d">
          [HI] ثابت (8.64×10⁻³)
        </text>
        <text x="270" y="116" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#c2410c">
          [H₂],[I₂] ثابت (0.68×10⁻³)
        </text>
      </svg>
    </div>
  </div>
);

export const LeChatelierSimulatorVisual: React.FC = () => {
  const [rxnIdx, setRxnIdx] = useState(0);
  const [change, setChange] = useState<'addReactant' | 'incPressure' | 'incTemp' | 'catalyst'>('addReactant');

  const reactions = [
    {
      name: 'تكوين الأمونيا (هابر)',
      eq: 'N₂(g) + 3H₂(g) ⇌ 2NH₃(g)',
      dh: -92,
      molLeft: 4,
      molRight: 2,
    },
    {
      name: 'تفكّك N₂O₄',
      eq: 'N₂O₄(g) ⇌ 2NO₂(g)',
      dh: +57,
      molLeft: 1,
      molRight: 2,
    },
    {
      name: 'تكوين HI',
      eq: 'H₂(g) + I₂(g) ⇌ 2HI(g)',
      dh: -9.6,
      molLeft: 2,
      molRight: 2,
    },
  ];
  const r = reactions[rxnIdx];

  const getEffect = () => {
    if (change === 'addReactant') {
      return {
        shift: 'ينزاح نحو اليمين (النواتج) ←',
        reason: 'لاستهلاك الزيادة في تركيز المادة المتفاعلة حسب مبدأ لوشاتيليه.',
        kc: 'لا تتغيّر قيمة Kc',
      };
    }
    if (change === 'catalyst') {
      return {
        shift: 'لا ينزاح موضع الاتزان',
        reason: 'العامل الحفّاز يسرّع التفاعلين الأمامي والعكسي بالتساوي فيقلّل زمن الوصول للاتزان فقط.',
        kc: 'لا تتغيّر قيمة Kc',
      };
    }
    if (change === 'incPressure') {
      if (r.molLeft === r.molRight) {
        return {
          shift: 'لا ينزاح موضع الاتزان',
          reason: `عدد مولات الغاز متساوٍ في الطرفين (${r.molLeft} = ${r.molRight}).`,
          kc: 'لا تتغيّر قيمة Kc',
        };
      }
      const toRight = r.molRight < r.molLeft;
      return {
        shift: toRight ? 'ينزاح نحو اليمين ←' : 'ينزاح نحو اليسار →',
        reason: `يتّجه النظام نحو الطرف ذي عدد مولات الغاز الأقلّ (${Math.min(r.molLeft, r.molRight)} مقابل ${Math.max(r.molLeft, r.molRight)}).`,
        kc: 'لا تتغيّر قيمة Kc',
      };
    }
    // incTemp
    const endoRight = r.dh > 0;
    return {
      shift: endoRight ? 'ينزاح نحو اليمين ←' : 'ينزاح نحو اليسار →',
      reason: `رفع درجة الحرارة يزيح الاتزان نحو الاتّجاه الماصّ للحرارة (${endoRight ? 'الأمامي' : 'العكسي'}).`,
      kc: endoRight ? 'تزداد قيمة Kc' : 'تقلّ قيمة Kc',
    };
  };

  const eff = getEffect();

  return (
    <div className="rounded-2xl border border-purple-200 bg-white p-4 shadow-sm dark:border-purple-800/60 dark:bg-slate-900">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <h4 className="text-sm font-bold text-slate-800 dark:text-slate-100">
          مُحاكي مبدأ لوشاتيليه التفاعلي
        </h4>
        <div className="flex flex-wrap gap-1.5">
          {reactions.map((rx, i) => (
            <button
              key={rx.name}
              type="button"
              onClick={() => setRxnIdx(i)}
              className={`rounded-lg px-2.5 py-1 text-xs font-bold transition ${
                rxnIdx === i
                  ? 'bg-purple-600 text-white'
                  : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              {rx.name}
            </button>
          ))}
        </div>
      </div>

      <div className="mb-3 rounded-xl bg-purple-50 p-3 text-center dark:bg-purple-950/40">
        <bdi dir="ltr" className="font-mono-chem text-sm font-bold text-purple-900 dark:text-purple-100">
          {r.eq} &nbsp; (ΔH = {r.dh > 0 ? `+${r.dh}` : r.dh} kJ/mol)
        </bdi>
      </div>

      <div className="mb-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {[
          { id: 'addReactant', label: 'زيادة تركيز متفاعل' },
          { id: 'incPressure', label: 'زيادة الضغط' },
          { id: 'incTemp', label: 'رفع درجة الحرارة' },
          { id: 'catalyst', label: 'إضافة عامل حفّاز' },
        ].map((btn) => (
          <button
            key={btn.id}
            type="button"
            onClick={() => setChange(btn.id as typeof change)}
            className={`rounded-xl border px-3 py-2 text-xs font-bold transition ${
              change === btn.id
                ? 'border-purple-600 bg-purple-600 text-white'
                : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-purple-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
            }`}
          >
            {btn.label}
          </button>
        ))}
      </div>

      <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs dark:border-slate-800 dark:bg-slate-800/60">
        <div className="font-extrabold text-purple-700 dark:text-purple-300 text-sm">
          {eff.shift}
        </div>
        <p className="mt-1 text-slate-700 dark:text-slate-300">{eff.reason}</p>
        <div className="mt-2 inline-block rounded-lg bg-white px-2.5 py-1 font-bold text-slate-800 shadow-xs dark:bg-slate-900 dark:text-slate-100">
          ثابت الاتزان: {eff.kc}
        </div>
      </div>
    </div>
  );
};

export const HaberContactVisual: React.FC<{ mode?: 'both' | 'barOnly' }> = ({ mode = 'both' }) => {
  const bars = [
    { temp: '350 °C', pct: 52 },
    { temp: '400 °C', pct: 40 },
    { temp: '450 °C', pct: 28 },
    { temp: '500 °C', pct: 18 },
  ];
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
        <h4 className="mb-3 text-sm font-bold text-slate-800 dark:text-slate-100">
          تأثير درجة الحرارة في نسبة الأمونيا عند الاتزان (ضغط ثابت)
        </h4>
        <svg viewBox="0 0 360 170" className="w-full h-auto" style={{ direction: 'ltr' }}>
          <line x1="42" y1="15" x2="42" y2="140" stroke="#94a3b8" strokeWidth="1.5" />
          <line x1="42" y1="140" x2="340" y2="140" stroke="#94a3b8" strokeWidth="1.5" />
          {bars.map((b, i) => {
            const x = 68 + i * 66;
            const h = (b.pct / 60) * 115;
            const y = 140 - h;
            return (
              <g key={b.temp}>
                <rect x={x} y={y} width="40" height={h} rx="4" fill="#9333ea" opacity="0.85" />
                <text x={x + 20} y={y - 6} textAnchor="middle" fontSize="10" fontWeight="bold" fill="#7e22ce">
                  ~{b.pct}%
                </text>
                <text x={x + 20} y="156" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#334155">
                  {b.temp}
                </text>
              </g>
            );
          })}
        </svg>
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
          يقلّ مردود الأمونيا برفع درجة الحرارة لأن التفاعل طارد؛ وتُختار 400–450 °C تسويةً بين المردود والسرعة.
        </p>
      </div>

      {mode === 'both' && (
        <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900 text-xs">
          <h4 className="mb-2 text-sm font-bold text-slate-800 dark:text-slate-100">
            خطوات عملية هابر وعملية التماس
          </h4>
          <div className="space-y-2">
            <div className="rounded-xl border border-purple-200 bg-purple-50/70 p-2.5 dark:border-purple-800 dark:bg-purple-950/40">
              <div className="font-bold text-purple-900 dark:text-purple-200">عملية هابر (NH₃):</div>
              <div>ضغط N₂ + H₂ ← مفاعل (Fe، 200 atm، 400–450 °C) ← مكثّف لإسالة NH₃ ← تدوير الغازات غير المتفاعلة.</div>
            </div>
            <div className="rounded-xl border border-indigo-200 bg-indigo-50/70 p-2.5 dark:border-indigo-800 dark:bg-indigo-950/40">
              <div className="font-bold text-indigo-900 dark:text-indigo-200">عملية التماس (H₂SO₄):</div>
              <div>1) S + O₂ → SO₂ &nbsp; 2) 2SO₂ + O₂ ⇌ 2SO₃ (V₂O₅، 450 °C، 1–2 atm) &nbsp; 3) إذابة في 98% H₂SO₄ ← الأوليوم H₂S₂O₇ &nbsp; 4) إضافة الماء بحذر ← 2H₂SO₄.</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export const PhScaleBronstedVisual: React.FC = () => {
  const colors = [
    '#dc2626', '#ef4444', '#f97316', '#fb923c', '#facc15', '#eab308',
    '#84cc16', '#22c55e', '#14b8a6', '#06b6d4', '#3b82f6', '#4f46e5',
    '#7c3aed', '#9333ea',
  ];
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
      <h4 className="mb-3 text-sm font-bold text-slate-800 dark:text-slate-100">
        مقياس الرقم الهيدروجيني <bdi dir="ltr">pH (1–14)</bdi> ونظرية برونستد-لوري
      </h4>
      <div className="grid grid-cols-14 gap-1 text-center font-mono-chem text-xs font-bold text-white" dir="ltr">
        {colors.map((c, idx) => (
          <div key={idx} className="rounded py-2" style={{ backgroundColor: c }}>
            {idx + 1}
          </div>
        ))}
      </div>
      <div className="mt-2 flex justify-between text-xs font-bold">
        <span className="text-red-600 dark:text-red-400">حمضي (&lt; 7)</span>
        <span className="text-green-600 dark:text-green-400">متعادل (7 = الماء)</span>
        <span className="text-purple-600 dark:text-purple-400">قلوي (&gt; 7)</span>
      </div>
    </div>
  );
};

export const TitrationPhCurvesVisual: React.FC = () => {
  const curves = [
    { title: 'حمض قوي + قاعدة قوية', ex: 'HCl + NaOH', range: 'قفزة 3–11 | بروموثايمول أو فينولفثالين', path: 'M15,22 L72,26 L75,108 L135,112' },
    { title: 'حمض قوي + قاعدة ضعيفة', ex: 'HCl + NH₄OH', range: 'نقطة نهاية ~5 | الميثيل الأحمر', path: 'M15,36 L72,48 L75,110 L135,112' },
    { title: 'حمض ضعيف + قاعدة قوية', ex: 'CH₃COOH + NaOH', range: 'نقطة نهاية ~9 | الفينولفثالين', path: 'M15,22 L72,26 L75,85 L135,92' },
    { title: 'حمض ضعيف + قاعدة ضعيفة', ex: 'CH₃COOH + NH₄OH', range: 'لا يوجد هبوط حادّ واضح | بروموثايمول (6–7.6)', path: 'M15,38 Q65,45 75,68 T135,92' },
  ];
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
      <h4 className="mb-3 text-sm font-bold text-slate-800 dark:text-slate-100">
        منحنيات تغيّر قيم <bdi dir="ltr">pH</bdi> في عمليات المعايرة الأربع
      </h4>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {curves.map((c) => (
          <div key={c.title} className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-800/50">
            <div className="text-xs font-bold text-slate-900 dark:text-slate-100">{c.title}</div>
            <bdi dir="ltr" className="text-[11px] font-mono-chem text-purple-700 dark:text-purple-300">
              {c.ex}
            </bdi>
            <svg viewBox="0 0 150 125" className="my-2 w-full h-auto" style={{ direction: 'ltr' }}>
              <line x1="15" y1="10" x2="15" y2="118" stroke="#94a3b8" strokeWidth="1.2" />
              <line x1="15" y1="118" x2="142" y2="118" stroke="#94a3b8" strokeWidth="1.2" />
              <line x1="15" y1="64" x2="142" y2="64" stroke="#cbd5e1" strokeDasharray="3,2" />
              <path d={c.path} fill="none" stroke="#9333ea" strokeWidth="2.5" />
            </svg>
            <div className="text-[11px] text-slate-600 dark:text-slate-400">{c.range}</div>
          </div>
        ))}
      </div>
    </div>
  );
};
