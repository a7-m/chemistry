import React, { useState } from 'react';

export const DotCrossAndMetallicVisual: React.FC<{ mode?: 'all' | 'metallic' }> = ({
  mode = 'all',
}) => {
  const [tab, setTab] = useState<'nacl' | 'co2' | 'nh4' | 'al2cl6' | 'cu'>('nacl');

  if (mode === 'metallic') {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
        <h4 className="mb-2 text-sm font-bold text-slate-800 dark:text-slate-100">
          الرابطة الفلزّية وبحر الإلكترونات غير المتمركزة
        </h4>
        <svg viewBox="0 0 380 140" className="mx-auto w-full max-w-md h-auto" style={{ direction: 'ltr' }}>
          <rect x="20" y="10" width="340" height="120" rx="14" fill="#fff7ed" stroke="#fdba74" />
          {[0, 1, 2].map((row) =>
            [0, 1, 2, 3, 4].map((col) => (
              <g key={`${row}-${col}`} transform={`translate(${62 + col * 64}, ${36 + row * 34})`}>
                <circle r="13" fill="#ea580c" opacity="0.88" />
                <text y="4" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="bold">
                  +
                </text>
              </g>
            ))
          )}
          {[
            [38, 22],
            [95, 52],
            [158, 24],
            [220, 88],
            [284, 54],
            [338, 92],
            [115, 114],
            [245, 22],
            [45, 92],
          ].map(([x, y], i) => (
            <g key={i} transform={`translate(${x}, ${y})`}>
              <circle r="5.5" fill="#0284c7" />
              <text y="3" textAnchor="middle" fill="#fff" fontSize="8" fontWeight="bold">
                −
              </text>
            </g>
          ))}
        </svg>
        <p className="mt-2 text-center text-xs text-slate-600 dark:text-slate-400">
          تنزلق طبقات الأيونات الموجبة (+) عند الطرق دون انكسار الرابطة لأن بحر الإلكترونات غير المتمركزة يظلّ يربطها.
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <h4 className="text-sm font-bold text-slate-800 dark:text-slate-100">
          مخطّطات التمثيل النقطي والرابطة التناسقية والمعقدات
        </h4>
        <div className="flex flex-wrap gap-1.5" dir="ltr">
          {[
            { id: 'nacl', label: 'NaCl / MgCl₂' },
            { id: 'co2', label: 'CO₂ / N₂' },
            { id: 'nh4', label: 'NH₄⁺' },
            { id: 'al2cl6', label: 'Al₂Cl₆' },
            { id: 'cu', label: '[Cu(H₂O)₆]²⁺' },
          ].map((b) => (
            <button
              key={b.id}
              type="button"
              onClick={() => setTab(b.id as typeof tab)}
              className={`rounded-lg px-2.5 py-1 font-mono-chem text-xs font-bold transition ${
                tab === b.id
                  ? 'bg-orange-600 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-orange-50 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              {b.label}
            </button>
          ))}
        </div>
      </div>

      {tab === 'nacl' && (
        <svg viewBox="0 0 420 130" className="w-full h-auto" style={{ direction: 'ltr' }}>
          <g transform="translate(80, 65)">
            <rect x="-42" y="-36" width="84" height="72" rx="6" fill="none" stroke="#ea580c" strokeWidth="2.5" />
            <text y="6" textAnchor="middle" fontSize="18" fontWeight="bold" fill="#ea580c">
              Mg
            </text>
            <text x="52" y="-26" fontSize="14" fontWeight="bold" fill="#ea580c">
              2+
            </text>
          </g>
          <text x="155" y="70" fontSize="18" fontWeight="bold" fill="#64748b">
            2
          </text>
          <g transform="translate(260, 65)">
            <rect x="-46" y="-40" width="92" height="80" rx="6" fill="none" stroke="#0284c7" strokeWidth="2.5" />
            <text y="6" textAnchor="middle" fontSize="18" fontWeight="bold" fill="#0284c7">
              Cl
            </text>
            {/* 7 dots + 1 cross */}
            <text x="-8" y="-24" fontSize="12" fill="#0284c7">••</text>
            <text x="-8" y="30" fontSize="12" fill="#0284c7">••</text>
            <text x="-34" y="4" fontSize="12" fill="#0284c7">:</text>
            <text x="24" y="0" fontSize="12" fill="#0284c7">•</text>
            <text x="24" y="14" fontSize="12" fontWeight="bold" fill="#ea580c">×</text>
            <text x="56" y="-28" fontSize="14" fontWeight="bold" fill="#0284c7">
              −
            </text>
          </g>
        </svg>
      )}

      {tab === 'co2' && (
        <svg viewBox="0 0 420 130" className="w-full h-auto" style={{ direction: 'ltr' }}>
          <circle cx="135" cy="65" r="42" fill="none" stroke="#0284c7" strokeWidth="2" />
          <circle cx="210" cy="65" r="42" fill="none" stroke="#ea580c" strokeWidth="2" />
          <circle cx="285" cy="65" r="42" fill="none" stroke="#0284c7" strokeWidth="2" />
          <text x="122" y="70" fontSize="16" fontWeight="bold" fill="#0284c7">O</text>
          <text x="204" y="70" fontSize="16" fontWeight="bold" fill="#ea580c">C</text>
          <text x="285" y="70" fontSize="16" fontWeight="bold" fill="#0284c7">O</text>
          {/* Shared pairs */}
          <text x="163" y="59" fontSize="11" fontWeight="bold" fill="#0f172a">•×</text>
          <text x="163" y="75" fontSize="11" fontWeight="bold" fill="#0f172a">•×</text>
          <text x="236" y="59" fontSize="11" fontWeight="bold" fill="#0f172a">•×</text>
          <text x="236" y="75" fontSize="11" fontWeight="bold" fill="#0f172a">•×</text>
          {/* Lone pairs */}
          <text x="103" y="45" fontSize="12" fill="#0284c7">••</text>
          <text x="103" y="92" fontSize="12" fill="#0284c7">••</text>
          <text x="303" y="45" fontSize="12" fill="#0284c7">••</text>
          <text x="303" y="92" fontSize="12" fill="#0284c7">••</text>
        </svg>
      )}

      {tab === 'nh4' && (
        <svg viewBox="0 0 420 130" className="w-full h-auto" style={{ direction: 'ltr' }}>
          <rect x="130" y="14" width="160" height="102" rx="8" fill="none" stroke="#7c3aed" strokeWidth="2" />
          <text x="298" y="28" fontSize="15" fontWeight="bold" fill="#7c3aed">+</text>
          <text x="204" y="70" fontSize="18" fontWeight="bold" fill="#0284c7">N</text>
          <text x="204" y="34" fontSize="14" fontWeight="bold">H</text>
          <text x="204" y="106" fontSize="14" fontWeight="bold">H</text>
          <text x="155" y="70" fontSize="14" fontWeight="bold">H</text>
          <text x="255" y="70" fontSize="14" fontWeight="bold" fill="#e11d48">H</text>
          <line x1="210" y1="38" x2="210" y2="52" stroke="#334155" strokeWidth="2" />
          <line x1="210" y1="76" x2="210" y2="90" stroke="#334155" strokeWidth="2" />
          <line x1="170" y1="65" x2="198" y2="65" stroke="#334155" strokeWidth="2" />
          {/* Coordinate arrow N -> H */}
          <line x1="222" y1="65" x2="248" y2="65" stroke="#e11d48" strokeWidth="2.5" />
          <polygon points="246,61 253,65 246,69" fill="#e11d48" />
          <text x="320" y="70" fontSize="10" fontWeight="bold" fill="#e11d48">
            سهم التناسقية من المانح للمستقبل
          </text>
        </svg>
      )}

      {tab === 'al2cl6' && (
        <svg viewBox="0 0 420 130" className="w-full h-auto" style={{ direction: 'ltr' }}>
          <text x="145" y="70" fontSize="15" fontWeight="bold" fill="#0f766e">Al</text>
          <text x="260" y="70" fontSize="15" fontWeight="bold" fill="#0f766e">Al</text>
          <text x="202" y="34" fontSize="14" fontWeight="bold" fill="#ea580c">Cl</text>
          <text x="202" y="106" fontSize="14" fontWeight="bold" fill="#ea580c">Cl</text>
          <text x="85" y="34" fontSize="14" fontWeight="bold">Cl</text>
          <text x="85" y="106" fontSize="14" fontWeight="bold">Cl</text>
          <text x="320" y="34" fontSize="14" fontWeight="bold">Cl</text>
          <text x="320" y="106" fontSize="14" fontWeight="bold">Cl</text>
          {/* Terminal bonds */}
          <line x1="104" y1="36" x2="140" y2="60" stroke="#475569" strokeWidth="2" />
          <line x1="104" y1="98" x2="140" y2="72" stroke="#475569" strokeWidth="2" />
          <line x1="280" y1="60" x2="316" y2="36" stroke="#475569" strokeWidth="2" />
          <line x1="280" y1="72" x2="316" y2="98" stroke="#475569" strokeWidth="2" />
          {/* Bridging bonds + arrows */}
          <line x1="164" y1="58" x2="198" y2="34" stroke="#475569" strokeWidth="2" />
          <line x1="222" y1="34" x2="255" y2="56" stroke="#e11d48" strokeWidth="2.5" />
          <polygon points="251,51 258,58 249,58" fill="#e11d48" />
          <line x1="222" y1="98" x2="256" y2="74" stroke="#475569" strokeWidth="2" />
          <line x1="198" y1="98" x2="165" y2="76" stroke="#e11d48" strokeWidth="2.5" />
          <polygon points="169,80 162,74 171,74" fill="#e11d48" />
        </svg>
      )}

      {tab === 'cu' && (
        <div className="grid gap-3 sm:grid-cols-2 text-center text-xs py-3">
          <div className="rounded-xl border border-sky-200 bg-sky-50/70 p-3 dark:border-sky-800 dark:bg-sky-950/40">
            <bdi dir="ltr" className="font-mono-chem text-sm font-bold text-sky-900 dark:text-sky-100">
              [Cu(H₂O)₆]²⁺
            </bdi>
            <p className="mt-1 text-slate-600 dark:text-slate-300">
              ثماني الأوجه: تحيط 6 جُزيئات ماء بذرّات O (زوج منفرد) عبر 6 روابط تناسقية بأيون Cu²⁺؛ الشحنة الكلّية +2.
            </p>
          </div>
          <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-3 dark:border-amber-800 dark:bg-amber-950/40">
            <bdi dir="ltr" className="font-mono-chem text-sm font-bold text-amber-900 dark:text-amber-100">
              [CuCl₄]²⁻
            </bdi>
            <p className="mt-1 text-slate-600 dark:text-slate-300">
              رباعي الأوجه: تحيط 4 أيونات Cl⁻ بأيون Cu²⁺ بروابط تناسقية؛ الشحنة الكلّية +2 + 4(−1) = −2.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export const VseprShapesVisual: React.FC = () => {
  const shapes = [
    { formula: 'CO₂', shape: 'خطّي', angle: '180°', bp: 2, lp: 0, color: 'border-teal-300 bg-teal-50/60 dark:border-teal-800 dark:bg-teal-950/30' },
    { formula: 'BF₃', shape: 'مثلّث مستوٍ', angle: '120°', bp: 3, lp: 0, color: 'border-cyan-300 bg-cyan-50/60 dark:border-cyan-800 dark:bg-cyan-950/30' },
    { formula: 'CH₄', shape: 'رباعي الأوجه', angle: '109.5°', bp: 4, lp: 0, color: 'border-blue-300 bg-blue-50/60 dark:border-blue-800 dark:bg-blue-950/30' },
    { formula: 'NH₃', shape: 'هرم ثلاثي', angle: '107°', bp: 3, lp: 1, color: 'border-amber-300 bg-amber-50/60 dark:border-amber-800 dark:bg-amber-950/30' },
    { formula: 'H₂O', shape: 'منحنٍ', angle: '104.5°', bp: 2, lp: 2, color: 'border-rose-300 bg-rose-50/60 dark:border-rose-800 dark:bg-rose-950/30' },
    { formula: 'PF₅', shape: 'هرم ثلاثي مزدوج', angle: '120° و 90°', bp: 5, lp: 0, color: 'border-violet-300 bg-violet-50/60 dark:border-violet-800 dark:bg-violet-950/30' },
    { formula: 'SF₆', shape: 'ثماني الأوجه', angle: '90°', bp: 6, lp: 0, color: 'border-purple-300 bg-purple-50/60 dark:border-purple-800 dark:bg-purple-950/30' },
  ];

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
      <h4 className="mb-3 text-sm font-bold text-slate-800 dark:text-slate-100">
        بطاقات الأشكال الهندسية وزوايا الروابط وفق نظرية VSEPR
      </h4>
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-7">
        {shapes.map((s) => (
          <div key={s.formula} className={`rounded-xl border p-3 text-center ${s.color}`}>
            <bdi dir="ltr" className="font-mono-chem text-base font-extrabold text-slate-900 dark:text-slate-100">
              {s.formula}
            </bdi>
            <div className="mt-1 text-xs font-bold text-slate-800 dark:text-slate-200">{s.shape}</div>
            <bdi dir="ltr" className="mt-1 block font-mono-chem text-xs font-bold text-orange-700 dark:text-orange-300">
              {s.angle}
            </bdi>
            <div className="mt-1.5 text-[10px] text-slate-600 dark:text-slate-400">
              مشتركة: {s.bp} | منفردة: {s.lp}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export const HybridizationSigmaPiVisual: React.FC = () => (
  <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
    <h4 className="mb-3 text-sm font-bold text-slate-800 dark:text-slate-100">
      تداخل الأفلاك: روابط سيجما (σ محوري) وروابط باي (π جانبي) في <bdi dir="ltr">C₂H₄</bdi> و <bdi dir="ltr">HCN</bdi>
    </h4>
    <div className="grid gap-4 sm:grid-cols-2">
      <svg viewBox="0 0 360 155" className="w-full h-auto rounded-xl bg-slate-50 p-2 dark:bg-slate-800/50" style={{ direction: 'ltr' }}>
        {/* Sigma head-on */}
        <text x="180" y="18" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#0f766e">
          رابطة σ (تداخل محوري رأس-رأس)
        </text>
        <ellipse cx="145" cy="52" rx="32" ry="13" fill="#14b8a6" opacity="0.65" />
        <ellipse cx="215" cy="52" rx="32" ry="13" fill="#14b8a6" opacity="0.65" />
        <circle cx="132" cy="52" r="3.5" fill="#0f172a" />
        <circle cx="228" cy="52" r="3.5" fill="#0f172a" />

        {/* Pi sideways */}
        <text x="180" y="88" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#e11d48">
          رابطة π (تداخل جانبي لأفلاك p أعلى وأسفل المحور)
        </text>
        <ellipse cx="150" cy="118" rx="9" ry="20" fill="#fb7185" opacity="0.7" />
        <ellipse cx="210" cy="118" rx="9" ry="20" fill="#fb7185" opacity="0.7" />
        <path d="M150,98 Q180,92 210,98" stroke="#e11d48" strokeWidth="2.5" strokeDasharray="3,2" fill="none" />
        <path d="M150,138 Q180,144 210,138" stroke="#e11d48" strokeWidth="2.5" strokeDasharray="3,2" fill="none" />
      </svg>

      <div className="flex flex-col justify-center gap-2 text-xs">
        <div className="rounded-xl border border-teal-200 bg-teal-50/70 p-2.5 dark:border-teal-800 dark:bg-teal-950/40">
          <bdi dir="ltr" className="font-bold">sp³ (109.5°)</bdi>: رابطة أحادية واحدة σ فقط — مثل <bdi dir="ltr">CH₄</bdi> و <bdi dir="ltr">C₂H₆ (7σ)</bdi>.
        </div>
        <div className="rounded-xl border border-orange-200 bg-orange-50/70 p-2.5 dark:border-orange-800 dark:bg-orange-950/40">
          <bdi dir="ltr" className="font-bold">sp² (120°)</bdi>: رابطة ثنائية (<bdi dir="ltr">1σ + 1π</bdi>) — مثل <bdi dir="ltr">C₂H₄ (5σ + 1π)</bdi>.
        </div>
        <div className="rounded-xl border border-violet-200 bg-violet-50/70 p-2.5 dark:border-violet-800 dark:bg-violet-950/40">
          <bdi dir="ltr" className="font-bold">sp (180°)</bdi>: رابطة ثلاثية (<bdi dir="ltr">1σ + 2π</bdi>) — مثل <bdi dir="ltr">HCN (2σ + 2π)</bdi> و <bdi dir="ltr">N₂ (1σ + 2π)</bdi>.
        </div>
      </div>
    </div>
  </div>
);

export const BondLengthEnergyVisual: React.FC = () => {
  const bonds = [
    { name: 'C–C', len: '0.154 nm', energy: 350, w: 42 },
    { name: 'C=C', len: '0.134 nm', energy: 610, w: 72 },
    { name: 'C≡C', len: '0.120 nm', energy: 840, w: 100 },
  ];
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
      <h4 className="mb-3 text-sm font-bold text-slate-800 dark:text-slate-100">
        الأقصر رابطةً = الأعلى طاقةً = الأقلّ نشاطًا كيميائيًا
      </h4>
      <div className="space-y-2.5" dir="ltr">
        {bonds.map((b) => (
          <div key={b.name} className="flex items-center gap-3 text-xs">
            <span className="w-12 font-mono-chem font-bold text-slate-800 dark:text-slate-100">
              {b.name}
            </span>
            <span className="w-20 font-mono-chem text-slate-500">{b.len}</span>
            <div className="flex-1 rounded-full bg-slate-100 h-5 overflow-hidden dark:bg-slate-800">
              <div
                className="h-full bg-gradient-to-r from-orange-500 to-amber-500 flex items-center justify-end pr-2 text-[10px] font-bold text-white"
                style={{ width: `${b.w}%` }}
              >
                {b.energy} kJ/mol
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export const PolarityDipoleVisual: React.FC = () => (
  <div className="grid gap-4 sm:grid-cols-2">
    <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-4 dark:border-emerald-800 dark:bg-emerald-950/30">
      <h5 className="mb-2 text-sm font-bold text-emerald-900 dark:text-emerald-200">
        جُزيئات متماثلة غير قطبية (العزوم تُلغي بعضها = صفر)
      </h5>
      <svg viewBox="0 0 300 90" className="w-full h-auto" style={{ direction: 'ltr' }}>
        <text x="58" y="50" fontSize="16" fontWeight="bold" fill="#0284c7">O</text>
        <text x="145" y="50" fontSize="16" fontWeight="bold" fill="#0f172a">C</text>
        <text x="232" y="50" fontSize="16" fontWeight="bold" fill="#0284c7">O</text>
        <text x="143" y="26" fontSize="12" fontWeight="bold" fill="#e11d48">δ+</text>
        <text x="55" y="26" fontSize="12" fontWeight="bold" fill="#0284c7">δ−</text>
        <text x="230" y="26" fontSize="12" fontWeight="bold" fill="#0284c7">δ−</text>
        <line x1="80" y1="45" x2="138" y2="45" stroke="#334155" strokeWidth="3" />
        <line x1="164" y1="45" x2="225" y2="45" stroke="#334155" strokeWidth="3" />
        <path d="M134,68 L74,68" stroke="#0284c7" strokeWidth="2.5" markerEnd="url(#arrow)" />
        <path d="M168,68 L228,68" stroke="#0284c7" strokeWidth="2.5" />
      </svg>
      <p className="text-xs text-slate-600 dark:text-slate-300">
        أمثلة: <bdi dir="ltr">CO₂ ، CCl₄ ، BF₃</bdi> — تحتوي روابط قطبية لكن شكلها المتماثل يُلغي العزوم.
      </p>
    </div>

    <div className="rounded-2xl border border-orange-200 bg-orange-50/50 p-4 dark:border-orange-800 dark:bg-orange-950/30">
      <h5 className="mb-2 text-sm font-bold text-orange-900 dark:text-orange-200">
        جُزيئات قطبية (المحصّلة ≠ صفر)
      </h5>
      <svg viewBox="0 0 300 90" className="w-full h-auto" style={{ direction: 'ltr' }}>
        <text x="142" y="34" fontSize="16" fontWeight="bold" fill="#0284c7">O (δ−)</text>
        <text x="95" y="74" fontSize="14" fontWeight="bold" fill="#e11d48">H (δ+)</text>
        <text x="195" y="74" fontSize="14" fontWeight="bold" fill="#e11d48">H (δ+)</text>
        <line x1="142" y1="38" x2="118" y2="62" stroke="#334155" strokeWidth="2.5" />
        <line x1="164" y1="38" x2="195" y2="62" stroke="#334155" strokeWidth="2.5" />
      </svg>
      <p className="text-xs text-slate-600 dark:text-slate-300">
        أمثلة: <bdi dir="ltr">H₂O ، NH₃ ، HCl ، CHCl₃</bdi> — مراكز الشحنة لا تنطبق فتنشأ محصّلة ثنائي قطب دائم.
      </p>
    </div>
  </div>
);

export const IntermolecularBoilingVisual: React.FC = () => {
  const nobles = [
    { el: 'He / A', k: 4 },
    { el: 'Ne / B', k: 27 },
    { el: 'Ar / C', k: 87 },
    { el: 'Kr / D', k: 120 },
    { el: 'Xe / E', k: 165 },
  ];
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
        <h4 className="mb-2 text-sm font-bold text-slate-800 dark:text-slate-100">
          ارتفاع درجة غليان الغازات النبيلة بزيادة عدد الإلكترونات (قوى <bdi dir="ltr">id-id</bdi>)
        </h4>
        <svg viewBox="0 0 360 175" className="w-full h-auto" style={{ direction: 'ltr' }}>
          <line x1="42" y1="18" x2="42" y2="145" stroke="#94a3b8" strokeWidth="1.5" />
          <line x1="42" y1="145" x2="340" y2="145" stroke="#94a3b8" strokeWidth="1.5" />
          <polyline
            fill="none"
            stroke="#e11d48"
            strokeWidth="3"
            points={nobles
              .map((d, i) => `${72 + i * 60},${145 - (d.k / 180) * 120}`)
              .join(' ')}
          />
          {nobles.map((d, i) => {
            const x = 72 + i * 60;
            const y = 145 - (d.k / 180) * 120;
            return (
              <g key={d.el}>
                <circle cx={x} cy={y} r="4.5" fill="#e11d48" />
                <text x={x} y={y - 8} textAnchor="middle" fontSize="9.5" fontWeight="bold" fill="#be123c">
                  {d.k} K
                </text>
                <text x={x} y="162" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill="#334155">
                  {d.el}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
        <h4 className="mb-2 text-sm font-bold text-slate-800 dark:text-slate-100">
          تأثير مساحة التلامس (<bdi dir="ltr">C₅H₁₂</bdi>)
        </h4>
        <div className="space-y-3 text-xs">
          <div className="rounded-xl border border-orange-200 bg-orange-50/70 p-3 dark:border-orange-800 dark:bg-orange-950/40">
            <div className="font-bold text-orange-900 dark:text-orange-200">
              البنتان المستقيم السلسلة (درجة غليان <bdi dir="ltr">36 °C</bdi>)
            </div>
            <p className="mt-1 text-slate-600 dark:text-slate-300">
              جُزيئاته المتطاولة تقترب وتتكوّن بينها نقاط تلامس كثيرة ⇐ قوى <bdi dir="ltr">id-id</bdi> أقوى.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-700 dark:bg-slate-800/60">
            <div className="font-bold text-slate-800 dark:text-slate-100">
              <bdi dir="ltr">2,2</bdi>-ثنائي ميثيل بروبان المتفرّع (درجة غليان <bdi dir="ltr">10 °C</bdi>)
            </div>
            <p className="mt-1 text-slate-600 dark:text-slate-300">
              كروي الشكل تقريبًا فتقلّ نقاط التلامس ⇐ قوى <bdi dir="ltr">id-id</bdi> أضعف.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export const HydrogenBondWaterVisual: React.FC = () => (
  <div className="grid gap-4 lg:grid-cols-2">
    <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
      <h4 className="mb-2 text-sm font-bold text-slate-800 dark:text-slate-100">
        الرابطة الهيدروجينية بين جُزيئات الماء (خطّ متقطّع بين H و الزوج المنفرد على O)
      </h4>
      <svg viewBox="0 0 360 150" className="w-full h-auto" style={{ direction: 'ltr' }}>
        {/* Water 1 */}
        <circle cx="85" cy="75" r="14" fill="#ef4444" />
        <text x="85" y="79" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="bold">O</text>
        <text x="64" y="60" fontSize="10" fill="#ef4444" fontWeight="bold">δ−</text>
        <circle cx="62" cy="112" r="9" fill="#94a3b8" />
        <text x="62" y="116" textAnchor="middle" fill="#fff" fontSize="9" fontWeight="bold">H</text>
        <line x1="77" y1="87" x2="67" y2="104" stroke="#334155" strokeWidth="2.5" />
        <circle cx="130" cy="75" r="9" fill="#94a3b8" />
        <text x="130" y="79" textAnchor="middle" fill="#fff" fontSize="9" fontWeight="bold">H</text>
        <text x="125" y="60" fontSize="10" fill="#2563eb" fontWeight="bold">δ+</text>
        <line x1="99" y1="75" x2="121" y2="75" stroke="#334155" strokeWidth="2.5" />

        {/* H-bond dashed */}
        <line x1="142" y1="75" x2="210" y2="75" stroke="#e11d48" strokeWidth="3" strokeDasharray="5,4" />
        <text x="176" y="62" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#e11d48">
          رابطة هيدروجينية
        </text>

        {/* Water 2 */}
        <circle cx="226" cy="75" r="14" fill="#ef4444" />
        <text x="226" y="79" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="bold">O</text>
        <text x="215" y="55" fontSize="11" fontWeight="bold" fill="#0f172a">•• δ−</text>
        <circle cx="268" cy="52" r="9" fill="#94a3b8" />
        <text x="268" y="56" textAnchor="middle" fill="#fff" fontSize="9" fontWeight="bold">H</text>
        <line x1="238" y1="68" x2="260" y2="56" stroke="#334155" strokeWidth="2.5" />
        <circle cx="262" cy="108" r="9" fill="#94a3b8" />
        <text x="262" y="112" textAnchor="middle" fill="#fff" fontSize="9" fontWeight="bold">H</text>
        <line x1="236" y1="86" x2="255" y2="101" stroke="#334155" strokeWidth="2.5" />
      </svg>
    </div>

    <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
      <h4 className="mb-2 text-sm font-bold text-slate-800 dark:text-slate-100">
        شذوذ درجة غليان هيدريدات المجموعة 16 (K)
      </h4>
      <svg viewBox="0 0 360 155" className="w-full h-auto" style={{ direction: 'ltr' }}>
        <line x1="42" y1="15" x2="42" y2="128" stroke="#94a3b8" strokeWidth="1.5" />
        <line x1="42" y1="128" x2="340" y2="128" stroke="#94a3b8" strokeWidth="1.5" />
        {[
          { n: 'H₂O', k: 373 },
          { n: 'H₂S', k: 212 },
          { n: 'H₂Se', k: 232 },
          { n: 'H₂Te', k: 271 },
        ].map((d, i, arr) => {
          const x = 82 + i * 74;
          const y = 128 - ((d.k - 180) / 220) * 105;
          const next = arr[i + 1];
          const nx = 82 + (i + 1) * 74;
          const ny = next ? 128 - ((next.k - 180) / 220) * 105 : 0;
          return (
            <g key={d.n}>
              {next && <line x1={x} y1={y} x2={nx} y2={ny} stroke="#0284c7" strokeWidth="2.5" />}
              <circle cx={x} cy={y} r="5" fill={i === 0 ? '#e11d48' : '#0284c7'} />
              <text x={x} y={y - 9} textAnchor="middle" fontSize="9.5" fontWeight="bold" fill={i === 0 ? '#e11d48' : '#0369a1'}>
                {d.k} K
              </text>
              <text x={x} y="145" textAnchor="middle" fontSize="10.5" fontWeight="bold" fill="#334155">
                {d.n}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  </div>
);

export const CrystalStructuresVisual: React.FC = () => (
  <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
    <h4 className="mb-3 text-sm font-bold text-slate-800 dark:text-slate-100">
      مقارنة البنى البلورية الأربع وخصائصها
    </h4>
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 text-xs">
      {[
        { title: 'أيونية ضخمة (NaCl)', desc: 'أيونات (+) و(−) متناوبة؛ انصهار مرتفع؛ توصل مصهورةً ومحلولًا فقط.', c: 'border-amber-300 bg-amber-50/60 dark:border-amber-800 dark:bg-amber-950/30' },
        { title: 'جُزيئية بسيطة (I₂, CO₂)', desc: 'قوى فان دير فال ضعيفة بين الجُزيئات؛ انصهار منخفض؛ لا توصل الكهرباء.', c: 'border-cyan-300 bg-cyan-50/60 dark:border-cyan-800 dark:bg-cyan-950/30' },
        { title: 'تساهمية ضخمة (الماس / الجرافيت)', desc: 'شبكة روابط تساهمية قوية؛ انصهار مرتفع جدًا. الجرافيت يوصل (e⁻ حر) والماس لا يوصل.', c: 'border-violet-300 bg-violet-50/60 dark:border-violet-800 dark:bg-violet-950/30' },
        { title: 'فلزّية (Cu, Na)', desc: 'أيونات (+) وبحر إلكترونات حرّة؛ توصل صلبةً ومصهورةً وقابلة للطرق.', c: 'border-emerald-300 bg-emerald-50/60 dark:border-emerald-800 dark:bg-emerald-950/30' },
      ].map((item) => (
        <div key={item.title} className={`rounded-xl border p-3 ${item.c}`}>
          <div className="font-bold text-slate-900 dark:text-slate-100">{item.title}</div>
          <p className="mt-1 leading-relaxed text-slate-600 dark:text-slate-300">{item.desc}</p>
        </div>
      ))}
    </div>
  </div>
);
