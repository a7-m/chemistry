import React, { useState } from 'react';
import { PERIODIC_TABLE } from '../../data/curriculumMeta';
import { getElectronConfigForZ } from './PeriodicTableView';

export const AtomElectricFieldVisual: React.FC = () => (
  <div className="grid gap-4 lg:grid-cols-2">
    {/* Electric field deflection */}
    <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
      <h4 className="mb-2 text-sm font-bold text-slate-800 dark:text-slate-100">
        سلوك حزم البروتونات والنيوترونات والإلكترونات في المجال الكهربائي
      </h4>
      <svg viewBox="0 0 400 210" className="w-full h-auto" style={{ direction: 'ltr' }}>
        {/* Plates */}
        <rect x="130" y="18" width="160" height="16" rx="4" fill="#ef4444" opacity="0.9" />
        <text x="210" y="30" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="bold">
          + + + + الصفيحة الموجبة + + + +
        </text>
        <rect x="130" y="176" width="160" height="16" rx="4" fill="#3b82f6" opacity="0.9" />
        <text x="210" y="188" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="bold">
          - - - - الصفيحة السالبة - - - -
        </text>

        {/* Source beam */}
        <rect x="16" y="88" width="52" height="34" rx="6" fill="#475569" />
        <text x="42" y="109" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="bold">
          مصدر
        </text>
        <line x1="68" y1="105" x2="135" y2="105" stroke="#64748b" strokeWidth="3" />

        {/* Electron beam -> curves strongly up toward + */}
        <path
          d="M 135 105 Q 230 102 320 40"
          fill="none"
          stroke="#0284c7"
          strokeWidth="3"
        />
        <text x="328" y="45" fill="#0284c7" fontSize="11" fontWeight="bold">
          e⁻ (انحراف كبير نحو +)
        </text>

        {/* Neutron beam -> straight */}
        <line
          x1="135"
          y1="105"
          x2="320"
          y2="105"
          stroke="#64748b"
          strokeWidth="2.5"
          strokeDasharray="5,4"
        />
        <text x="328" y="109" fill="#64748b" fontSize="11" fontWeight="bold">
          n⁰ (لا ينحرف)
        </text>

        {/* Proton beam -> curves gently down toward - */}
        <path
          d="M 135 105 Q 235 108 320 138"
          fill="none"
          stroke="#e11d48"
          strokeWidth="3"
        />
        <text x="328" y="143" fill="#e11d48" fontSize="11" fontWeight="bold">
          p⁺ (انحراف أقل نحو −)
        </text>
      </svg>
      <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
        تنحرف الإلكترونات انحرافًا كبيرًا لصِغر كتلتها (1/1836)، بينما يحتاج البروتون لجهد أكبر لتغيير اتّجاهه لأن كتلته أكبر بـ 1836 مرة.
      </p>
    </div>

    {/* AzX Symbol Notation */}
    <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
      <h4 className="mb-2 text-sm font-bold text-slate-800 dark:text-slate-100">
        دلالات الرمز الكيميائي <bdi dir="ltr">ᴬ_Z X</bdi>
      </h4>
      <svg viewBox="0 0 360 175" className="w-full h-auto" style={{ direction: 'ltr' }}>
        <text x="145" y="105" fontSize="56" fontWeight="900" fill="#0f766e">
          X
        </text>
        <text x="115" y="68" fontSize="28" fontWeight="800" fill="#dc2626">
          A
        </text>
        <text x="115" y="122" fontSize="28" fontWeight="800" fill="#2563eb">
          Z
        </text>

        <line x1="185" y1="86" x2="225" y2="86" stroke="#0f766e" strokeWidth="2" />
        <text x="230" y="90" fontSize="12" fontWeight="bold" fill="#0f766e">
          الرمز الكيميائي للعنصر
        </text>

        <line x1="112" y1="56" x2="70" y2="40" stroke="#dc2626" strokeWidth="2" />
        <text x="12" y="34" fontSize="11" fontWeight="bold" fill="#dc2626">
          العدد الكتلي = p⁺ + n⁰
        </text>

        <line x1="112" y1="115" x2="70" y2="140" stroke="#2563eb" strokeWidth="2" />
        <text x="12" y="156" fontSize="11" fontWeight="bold" fill="#2563eb">
          العدد الذرّي = البروتونات
        </text>
      </svg>
      <div className="rounded-xl bg-teal-50 p-2.5 text-center text-xs font-bold text-teal-900 dark:bg-teal-950/50 dark:text-teal-200">
        عدد النيوترونات = A − Z &nbsp;|&nbsp; إلكترونات الأيون = Z − شحنة الأيون
      </div>
    </div>
  </div>
);

export const BohrShellsVisual: React.FC = () => {
  const shells = [
    { name: 'K', n: 1, cap: '2', r: 30 },
    { name: 'L', n: 2, cap: '8', r: 52 },
    { name: 'M', n: 3, cap: '8 أو 18', r: 74 },
    { name: 'N', n: 4, cap: '8, 18 أو 32', r: 96 },
  ];
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
      <h4 className="mb-3 text-sm font-bold text-slate-800 dark:text-slate-100">
        مستويات طاقة الكم الرئيسية (K إلى Q) وسعتها
      </h4>
      <div className="flex flex-wrap items-center justify-around gap-4">
        <svg viewBox="0 0 230 220" className="h-52 w-52">
          <circle cx="115" cy="110" r="14" fill="#2563eb" />
          <text x="115" y="114" textAnchor="middle" fill="#fff" fontSize="9" fontWeight="bold">
            النواة
          </text>
          {shells.map((s) => (
            <g key={s.name}>
              <circle
                cx="115"
                cy="110"
                r={s.r}
                fill="none"
                stroke="#0d9488"
                strokeWidth="1.8"
                strokeDasharray="4,3"
              />
              <text
                x={115 + s.r - 4}
                y="108"
                fontSize="10"
                fontWeight="bold"
                fill="#0f766e"
              >
                {s.name}
              </text>
            </g>
          ))}
        </svg>
        <div className="grid grid-cols-2 gap-2 text-xs">
          {[
            ['1 (K)', '2 إلكترون'],
            ['2 (L)', '8 إلكترونات'],
            ['3 (M)', '18 (8 أو 18)'],
            ['4 (N)', '32 (8, 18 أو 32)'],
            ['5 (O)', '8 أو 18'],
            ['6 (P) / 7 (Q)', '8 أو 18 / 8'],
          ].map(([lvl, cap]) => (
            <div
              key={lvl}
              className="rounded-xl border border-teal-200 bg-teal-50/70 px-3 py-2 dark:border-teal-800 dark:bg-teal-950/40"
            >
              <div className="font-bold text-teal-900 dark:text-teal-200">{lvl}</div>
              <div className="text-slate-600 dark:text-slate-300">{cap}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export const OrbitalShapesAufbauVisual: React.FC = () => (
  <div className="grid gap-4 lg:grid-cols-2">
    {/* s, p, d shapes */}
    <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
      <h4 className="mb-3 text-sm font-bold text-slate-800 dark:text-slate-100">
        أشكال الأفلاك الذرّية (s كروي، p ساعة رملية بفصّين px / py / pz)
      </h4>
      <svg viewBox="0 0 420 170" className="w-full h-auto" style={{ direction: 'ltr' }}>
        {/* s orbital */}
        <g transform="translate(65, 85)">
          <line x1="-45" y1="0" x2="45" y2="0" stroke="#94a3b8" strokeWidth="1" />
          <line x1="0" y1="-45" x2="0" y2="45" stroke="#94a3b8" strokeWidth="1" />
          <circle cx="0" cy="0" r="30" fill="#ef4444" opacity="0.65" />
          <text x="0" y="65" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#ef4444">
            s (فلك 1 = 2e⁻)
          </text>
        </g>

        {/* px orbital */}
        <g transform="translate(195, 85)">
          <line x1="-48" y1="0" x2="48" y2="0" stroke="#94a3b8" strokeWidth="1" />
          <line x1="0" y1="-45" x2="0" y2="45" stroke="#94a3b8" strokeWidth="1" />
          <ellipse cx="-20" cy="0" rx="20" ry="11" fill="#8b5cf6" opacity="0.7" />
          <ellipse cx="20" cy="0" rx="20" ry="11" fill="#8b5cf6" opacity="0.7" />
          <text x="0" y="65" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#7c3aed">
            px / py / pz
          </text>
        </g>

        {/* py/pz combo */}
        <g transform="translate(335, 85)">
          <line x1="-48" y1="0" x2="48" y2="0" stroke="#94a3b8" strokeWidth="1" />
          <line x1="0" y1="-48" x2="0" y2="48" stroke="#94a3b8" strokeWidth="1" />
          <ellipse cx="0" cy="-22" rx="11" ry="20" fill="#0d9488" opacity="0.7" />
          <ellipse cx="0" cy="22" rx="11" ry="20" fill="#0d9488" opacity="0.7" />
          <ellipse cx="0" cy="0" rx="26" ry="7" fill="none" stroke="#0d9488" strokeWidth="2.5" />
          <text x="0" y="65" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#0f766e">
            فلك p (3) و d (5)
          </text>
        </g>
      </svg>
    </div>

    {/* Aufbau energy order */}
    <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
      <h4 className="mb-3 text-sm font-bold text-slate-800 dark:text-slate-100">
        ترتيب طاقة المستويات الفرعية (4s يُملأ قبل 3d)
      </h4>
      <div className="flex flex-wrap items-center justify-center gap-2 py-4" dir="ltr">
        {['1s²', '2s²', '2p⁶', '3s²', '3p⁶', '4s²', '3d¹⁰', '4p⁶'].map((sub, idx) => (
          <React.Fragment key={sub}>
            <span
              className={`rounded-xl border px-3 py-2 font-mono-chem text-sm font-bold ${
                sub.startsWith('4s')
                  ? 'border-amber-400 bg-amber-100 text-amber-900 dark:border-amber-600 dark:bg-amber-900/50 dark:text-amber-100'
                  : sub.startsWith('3d')
                  ? 'border-violet-400 bg-violet-100 text-violet-900 dark:border-violet-600 dark:bg-violet-900/50 dark:text-violet-100'
                  : 'border-teal-300 bg-teal-50 text-teal-900 dark:border-teal-700 dark:bg-teal-950/50 dark:text-teal-100'
              }`}
            >
              {sub}
            </span>
            {idx < 7 && <span className="font-bold text-slate-400">→</span>}
          </React.Fragment>
        ))}
      </div>
      <p className="text-center text-xs text-slate-600 dark:text-slate-400">
        تزداد الطاقة تدريجيًا من 1s إلى 4p؛ طاقة 4s أقل من طاقة 3d عندما يكونان فارغين فيُملأ أولًا.
      </p>
    </div>
  </div>
);

export const ElectronConfigBuilderVisual: React.FC = () => {
  const [z, setZ] = useState<number>(26); // Default Fe
  const [charge, setCharge] = useState<number>(0);

  const el = PERIODIC_TABLE.find((e) => e.z === z);

  // Compute orbital boxes from 1s to 4p applying Cr/Cu + d-block 4s loss first!
  const getSubshellCounts = (atomicZ: number, ionCharge: number) => {
    const counts: Record<string, number> = {
      '1s': 0,
      '2s': 0,
      '2p': 0,
      '3s': 0,
      '3p': 0,
      '4s': 0,
      '3d': 0,
      '4p': 0,
    };
    const caps: [string, number][] = [
      ['1s', 2],
      ['2s', 2],
      ['2p', 6],
      ['3s', 2],
      ['3p', 6],
      ['4s', 2],
      ['3d', 10],
      ['4p', 6],
    ];
    let rem = atomicZ;
    for (const [name, cap] of caps) {
      if (rem <= 0) break;
      const take = Math.min(rem, cap);
      counts[name] = take;
      rem -= take;
    }
    // Cr & Cu neutral exceptions
    if (atomicZ === 24) {
      counts['4s'] = 1;
      counts['3d'] = 5;
    } else if (atomicZ === 29) {
      counts['4s'] = 1;
      counts['3d'] = 10;
    }

    if (ionCharge > 0) {
      // Remove from highest energy: 4p -> 4s -> 3d -> 3p -> 3s -> 2p -> 2s -> 1s
      const removeOrder = ['4p', '4s', '3d', '3p', '3s', '2p', '2s', '1s'];
      let toRemove = Math.min(ionCharge, atomicZ);
      for (const name of removeOrder) {
        if (toRemove <= 0) break;
        const drop = Math.min(counts[name], toRemove);
        counts[name] -= drop;
        toRemove -= drop;
      }
    } else if (ionCharge < 0) {
      let toAdd = -ionCharge;
      for (const [name, cap] of caps) {
        if (toAdd <= 0) break;
        const room = cap - counts[name];
        if (room > 0) {
          const add = Math.min(room, toAdd);
          counts[name] += add;
          toAdd -= add;
        }
      }
    }
    return counts;
  };

  const counts = getSubshellCounts(z, charge);
  const boxMap: [string, number][] = [
    ['1s', 1],
    ['2s', 1],
    ['2p', 3],
    ['3s', 1],
    ['3p', 3],
    ['4s', 1],
    ['3d', 5],
    ['4p', 3],
  ];

  const renderBoxes = (electrons: number, numBoxes: number) => {
    const up = Array.from({ length: numBoxes }, (_, i) => i < electrons);
    const down = Array.from({ length: numBoxes }, (_, i) => i + numBoxes < electrons);
    return (
      <div className="flex gap-1" dir="ltr">
        {Array.from({ length: numBoxes }, (_, i) => (
          <div
            key={i}
            className="flex h-8 w-8 items-center justify-center rounded border border-teal-400 bg-teal-50/70 font-mono-chem text-xs font-bold text-teal-900 dark:border-teal-700 dark:bg-teal-950/60 dark:text-teal-100"
          >
            {up[i] ? '↑' : ''}
            {down[i] ? '↓' : ''}
          </div>
        ))}
      </div>
    );
  };

  const quickPresets = [
    { label: 'O (8)', z: 8, c: 0 },
    { label: 'Cr (24)', z: 24, c: 0 },
    { label: 'Fe (26)', z: 26, c: 0 },
    { label: 'Fe³⁺', z: 26, c: 3 },
    { label: 'Cu (29)', z: 29, c: 0 },
    { label: 'Cu²⁺', z: 29, c: 2 },
    { label: 'Cl⁻', z: 17, c: -1 },
  ];

  return (
    <div className="rounded-2xl border border-teal-200 bg-white p-4 shadow-sm dark:border-teal-800/60 dark:bg-slate-900">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <h4 className="text-sm font-bold text-slate-800 dark:text-slate-100">
          مُحاكي التوزيع الإلكتروني ومربّعات الأفلاك (من Z = 1 إلى 36)
        </h4>
        <div className="flex flex-wrap gap-1.5">
          {quickPresets.map((p) => (
            <button
              key={p.label}
              type="button"
              onClick={() => {
                setZ(p.z);
                setCharge(p.c);
              }}
              className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-semibold hover:bg-teal-50 dark:border-slate-700 dark:bg-slate-800 dark:hover:bg-teal-950/60"
            >
              <bdi dir="ltr">{p.label}</bdi>
            </button>
          ))}
        </div>
      </div>

      <div className="mb-4 grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl bg-slate-50 p-3 dark:bg-slate-800/60">
          <div className="mb-1 flex justify-between text-xs font-semibold">
            <span>العدد الذرّي (Z):</span>
            <bdi dir="ltr" className="font-mono-chem text-teal-700 dark:text-teal-300">
              {z} — {el?.symbol} ({el?.nameAr})
            </bdi>
          </div>
          <input
            type="range"
            min={1}
            max={36}
            value={z}
            onChange={(e) => setZ(Number(e.target.value))}
            className="w-full accent-teal-600"
          />
        </div>
        <div className="rounded-xl bg-slate-50 p-3 dark:bg-slate-800/60">
          <div className="mb-1 flex justify-between text-xs font-semibold">
            <span>شحنة الأيون:</span>
            <bdi dir="ltr" className="font-mono-chem text-indigo-700 dark:text-indigo-300">
              {charge === 0 ? 'ذرّة متعادلة (0)' : charge > 0 ? `+${charge}` : `${charge}`}
            </bdi>
          </div>
          <input
            type="range"
            min={-3}
            max={4}
            value={charge}
            onChange={(e) => setCharge(Number(e.target.value))}
            className="w-full accent-indigo-600"
          />
        </div>
      </div>

      <div className="mb-3 rounded-xl bg-teal-50 p-3 text-center dark:bg-teal-950/40">
        <bdi dir="ltr" className="font-mono-chem text-sm font-bold text-teal-900 dark:text-teal-100">
          {charge === 0
            ? getElectronConfigForZ(z)
            : boxMap
                .filter(([name]) => counts[name] > 0)
                .map(([name]) => `${name}${counts[name]}`)
                .join(' ')}
        </bdi>
      </div>

      <div className="flex flex-wrap justify-center gap-3" dir="ltr">
        {boxMap.map(([name, numBoxes]) => {
          if (counts[name] === 0 && !['4s', '3d'].includes(name)) return null;
          return (
            <div key={name} className="flex flex-col items-center gap-1">
              {renderBoxes(counts[name], numBoxes)}
              <span className="font-mono-chem text-[11px] font-bold text-slate-500 dark:text-slate-400">
                {name}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export const AtomicIonicRadiusVisual: React.FC = () => {
  const period3 = [
    { el: 'Na', r: 186 },
    { el: 'Mg', r: 160 },
    { el: 'Al', r: 143 },
    { el: 'Si', r: 118 },
    { el: 'P', r: 110 },
    { el: 'S', r: 103 },
    { el: 'Cl', r: 100 },
  ];
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
        <h4 className="mb-2 text-sm font-bold text-slate-800 dark:text-slate-100">
          تناقص نصف القطر الذرّي عبر الدورة الثالثة (pm)
        </h4>
        <svg viewBox="0 0 380 185" className="w-full h-auto" style={{ direction: 'ltr' }}>
          <line x1="42" y1="20" x2="42" y2="150" stroke="#94a3b8" strokeWidth="1.5" />
          <line x1="42" y1="150" x2="355" y2="150" stroke="#94a3b8" strokeWidth="1.5" />
          {[100, 140, 180].map((v) => {
            const y = 150 - ((v - 80) / 120) * 120;
            return (
              <g key={v}>
                <line x1="38" y1={y} x2="355" y2={y} stroke="#e2e8f0" strokeDasharray="3,3" />
                <text x="34" y={y + 4} textAnchor="end" fontSize="10" fill="#64748b">
                  {v}
                </text>
              </g>
            );
          })}
          <polyline
            fill="none"
            stroke="#0d9488"
            strokeWidth="3"
            points={period3
              .map((d, i) => {
                const x = 65 + i * 44;
                const y = 150 - ((d.r - 80) / 120) * 120;
                return `${x},${y}`;
              })
              .join(' ')}
          />
          {period3.map((d, i) => {
            const x = 65 + i * 44;
            const y = 150 - ((d.r - 80) / 120) * 120;
            return (
              <g key={d.el}>
                <circle cx={x} cy={y} r="4.5" fill="#0f766e" />
                <text x={x} y={y - 8} textAnchor="middle" fontSize="9.5" fontWeight="bold" fill="#0f766e">
                  {d.r}
                </text>
                <text x={x} y="168" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#334155">
                  {d.el}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="flex flex-col justify-center rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
        <h4 className="mb-3 text-sm font-bold text-slate-800 dark:text-slate-100">
          مقارنة نصف القطر الذرّي والأيوني
        </h4>
        <div className="grid grid-cols-2 gap-4 text-center text-xs">
          <div className="rounded-xl border border-rose-200 bg-rose-50/70 p-3 dark:border-rose-900 dark:bg-rose-950/30">
            <div className="mb-2 font-bold text-rose-800 dark:text-rose-200">
              الأيون الموجب أصغر من ذرّته
            </div>
            <div className="flex items-center justify-center gap-4">
              <div>
                <div className="mx-auto h-12 w-12 rounded-full bg-slate-400" />
                <bdi dir="ltr" className="mt-1 block font-bold">Na (154 pm)</bdi>
              </div>
              <span className="font-bold">←</span>
              <div>
                <div className="mx-auto h-8 w-8 rounded-full bg-rose-500" />
                <bdi dir="ltr" className="mt-1 block font-bold">Na⁺ (116 pm)</bdi>
              </div>
            </div>
          </div>
          <div className="rounded-xl border border-sky-200 bg-sky-50/70 p-3 dark:border-sky-900 dark:bg-sky-950/30">
            <div className="mb-2 font-bold text-sky-800 dark:text-sky-200">
              الأيون السالب أكبر من ذرّته
            </div>
            <div className="flex items-center justify-center gap-4">
              <div>
                <div className="mx-auto h-8 w-8 rounded-full bg-slate-400" />
                <bdi dir="ltr" className="mt-1 block font-bold">Cl (99 pm)</bdi>
              </div>
              <span className="font-bold">←</span>
              <div>
                <div className="mx-auto h-12 w-12 rounded-full bg-sky-500" />
                <bdi dir="ltr" className="mt-1 block font-bold">Cl⁻ (167 pm)</bdi>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const IonisationEnergyChartsVisual: React.FC<{ mode?: 'both' | 'p2' | 'p3' }> = ({
  mode = 'both',
}) => {
  const p3Data = [
    { el: 'Na', v: 496 },
    { el: 'Mg', v: 738 },
    { el: 'Al', v: 578, dip: true },
    { el: 'Si', v: 789 },
    { el: 'P', v: 1060 },
    { el: 'S', v: 1000, dip: true },
    { el: 'Cl', v: 1251 },
    { el: 'Ar', v: 1521 },
  ];
  const p2Data = [
    { el: 'Li', v: 520 },
    { el: 'Be', v: 900 },
    { el: 'B', v: 800, dip: true },
    { el: 'C', v: 1090 },
    { el: 'N', v: 1400 },
    { el: 'O', v: 1310, dip: true },
    { el: 'F', v: 1680 },
    { el: 'Ne', v: 2080 },
  ];
  const alLog = [2.76, 3.26, 3.44, 4.06, 4.14];

  const renderZigzag = (
    title: string,
    data: { el: string; v: number; dip?: boolean }[],
    maxY: number
  ) => (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
      <h4 className="mb-2 text-sm font-bold text-slate-800 dark:text-slate-100">{title}</h4>
      <svg viewBox="0 0 380 190" className="w-full h-auto" style={{ direction: 'ltr' }}>
        <line x1="45" y1="15" x2="45" y2="155" stroke="#94a3b8" strokeWidth="1.5" />
        <line x1="45" y1="155" x2="365" y2="155" stroke="#94a3b8" strokeWidth="1.5" />
        <polyline
          fill="none"
          stroke="#0284c7"
          strokeWidth="2.8"
          points={data
            .map((d, i) => {
              const x = 65 + i * 40;
              const y = 155 - (d.v / maxY) * 130;
              return `${x},${y}`;
            })
            .join(' ')}
        />
        {data.map((d, i) => {
          const x = 65 + i * 40;
          const y = 155 - (d.v / maxY) * 130;
          return (
            <g key={d.el}>
              <circle cx={x} cy={y} r="4.5" fill={d.dip ? '#e11d48' : '#0284c7'} />
              <text
                x={x}
                y={y - 8}
                textAnchor="middle"
                fontSize="8.5"
                fontWeight="bold"
                fill={d.dip ? '#e11d48' : '#0369a1'}
              >
                {d.v}
              </text>
              <text x={x} y="172" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#334155">
                {d.el}
              </text>
            </g>
          );
        })}
      </svg>
      <p className="text-[11px] text-slate-500 dark:text-slate-400">
        النقاط الحمراء توضّح الانخفاض الطفيف (الاستثناءات) عند الانتقال من المجموعتين 2→13 و 15→16.
      </p>
    </div>
  );

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      {(mode === 'both' || mode === 'p3') &&
        renderZigzag('طاقات التأيّن الأولى عبر الدورة الثالثة (kJ/mol)', p3Data, 1650)}
      {(mode === 'both' || mode === 'p2') &&
        renderZigzag('طاقات التأيّن الأولى عبر الدورة الثانية (kJ/mol)', p2Data, 2250)}
      {mode === 'both' && (
        <div className="lg:col-span-2 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <h4 className="mb-2 text-sm font-bold text-slate-800 dark:text-slate-100">
            منحنى <bdi dir="ltr">log IE</bdi> للألومنيوم (Al) — القفزة الكبيرة بعد الإلكترون الثالث تحدّد المجموعة 13
          </h4>
          <svg viewBox="0 0 420 155" className="w-full max-w-xl h-auto" style={{ direction: 'ltr' }}>
            <line x1="45" y1="15" x2="45" y2="125" stroke="#94a3b8" strokeWidth="1.5" />
            <line x1="45" y1="125" x2="380" y2="125" stroke="#94a3b8" strokeWidth="1.5" />
            <polyline
              fill="none"
              stroke="#7c3aed"
              strokeWidth="2.8"
              points={alLog
                .map((v, i) => `${85 + i * 65},${125 - ((v - 2.0) / 2.5) * 100}`)
                .join(' ')}
            />
            {alLog.map((v, i) => {
              const x = 85 + i * 65;
              const y = 125 - ((v - 2.0) / 2.5) * 100;
              return (
                <g key={i}>
                  <circle cx={x} cy={y} r="4.5" fill="#7c3aed" />
                  <text x={x} y={y - 8} textAnchor="middle" fontSize="9.5" fontWeight="bold" fill="#6d28d9">
                    {v}
                  </text>
                  <text x={x} y="142" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#334155">
                    #{i + 1}
                  </text>
                </g>
              );
            })}
            <text x="247" y="45" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#e11d48">
              قفزة كبيرة (نقل لمستوى داخلي)
            </text>
          </svg>
        </div>
      )}
    </div>
  );
};
