import React, { useState } from 'react';
import { PERIODIC_TABLE, PeriodicElement } from '../../data/curriculumMeta';

const BLOCK_STYLES: Record<PeriodicElement['block'], string> = {
  s: 'bg-teal-50 border-teal-300 text-teal-900 dark:bg-teal-950/60 dark:border-teal-700 dark:text-teal-100',
  p: 'bg-indigo-50 border-indigo-300 text-indigo-900 dark:bg-indigo-950/60 dark:border-indigo-700 dark:text-indigo-100',
  d: 'bg-amber-50 border-amber-300 text-amber-900 dark:bg-amber-950/60 dark:border-amber-700 dark:text-amber-100',
  f: 'bg-purple-50 border-purple-300 text-purple-900 dark:bg-purple-950/60 dark:border-purple-700 dark:text-purple-100',
};

const SUBSHELLS: { name: string; cap: number }[] = [
  { name: '1s', cap: 2 },
  { name: '2s', cap: 2 },
  { name: '2p', cap: 6 },
  { name: '3s', cap: 2 },
  { name: '3p', cap: 6 },
  { name: '4s', cap: 2 },
  { name: '3d', cap: 10 },
  { name: '4p', cap: 6 },
];

export function getElectronConfigForZ(z: number): string {
  if (z > 36) return `العدد الذرّي Z = ${z} (خارج نطاق التوزيع المطلوب من 1 إلى 36)`;
  if (z === 24) return '1s² 2s² 2p⁶ 3s² 3p⁶ 4s¹ 3d⁵  (استثناء نصف الامتلاء: [Ar] 4s¹ 3d⁵)';
  if (z === 29) return '1s² 2s² 2p⁶ 3s² 3p⁶ 4s¹ 3d¹⁰  (استثناء الامتلاء: [Ar] 4s¹ 3d¹⁰)';
  let rem = z;
  const parts: string[] = [];
  for (const s of SUBSHELLS) {
    if (rem <= 0) break;
    const take = Math.min(rem, s.cap);
    const sup = String(take)
      .split('')
      .map((d) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[Number(d)])
      .join('');
    parts.push(`${s.name}${sup}`);
    rem -= take;
  }
  return parts.join(' ');
}

export const PeriodicTableView: React.FC<{ compact?: boolean }> = ({ compact = false }) => {
  const [selected, setSelected] = useState<PeriodicElement>(
    PERIODIC_TABLE.find((e) => e.z === 11) ?? PERIODIC_TABLE[0]
  );

  const mainRows = [1, 2, 3, 4, 5, 6, 7];
  const fRows = [8, 9];

  return (
    <div className="space-y-4">
      {/* Legend + Selected Element Inspector */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-900/70">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="font-bold text-slate-700 dark:text-slate-200">الفئات:</span>
          <span className="rounded-md border border-teal-300 bg-teal-100 px-2 py-0.5 font-semibold text-teal-900 dark:border-teal-700 dark:bg-teal-900/60 dark:text-teal-100">
            الفئة s
          </span>
          <span className="rounded-md border border-indigo-300 bg-indigo-100 px-2 py-0.5 font-semibold text-indigo-900 dark:border-indigo-700 dark:bg-indigo-900/60 dark:text-indigo-100">
            الفئة p
          </span>
          <span className="rounded-md border border-amber-300 bg-amber-100 px-2 py-0.5 font-semibold text-amber-900 dark:border-amber-700 dark:bg-amber-900/60 dark:text-amber-100">
            الفئة d
          </span>
          <span className="rounded-md border border-purple-300 bg-purple-100 px-2 py-0.5 font-semibold text-purple-900 dark:border-purple-700 dark:bg-purple-900/60 dark:text-purple-100">
            الفئة f
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm">
          <div className="flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-3 py-1.5 dark:border-slate-700 dark:bg-slate-800">
            <bdi dir="ltr" className="font-mono-chem text-base font-extrabold text-teal-700 dark:text-teal-300">
              {selected.z} {selected.symbol}
            </bdi>
            <span className="font-bold text-slate-800 dark:text-slate-100">{selected.nameAr}</span>
            <span className="text-slate-500 dark:text-slate-400">
              (Ar = <bdi dir="ltr">{selected.mass}</bdi>)
            </span>
          </div>
          {selected.z <= 36 && (
            <bdi
              dir="ltr"
              className="rounded-lg bg-slate-200/80 px-2.5 py-1 font-mono-chem text-xs font-semibold text-slate-800 dark:bg-slate-800 dark:text-slate-200"
            >
              {getElectronConfigForZ(selected.z)}
            </bdi>
          )}
        </div>
      </div>

      {/* Main 18-col Periodic Table (LTR inside scroll container so Group 1 is left, Group 18 right like the textbook/exam) */}
      <div className="overflow-x-auto pb-2" dir="ltr">
        <div className={`min-w-[820px] ${compact ? 'text-[10px]' : 'text-xs'} space-y-1`}>
          {/* Group numbers */}
          <div className="grid grid-cols-18 gap-1 text-center text-[10px] font-bold text-slate-500 dark:text-slate-400">
            {Array.from({ length: 18 }, (_, i) => (
              <div key={i + 1} className="py-0.5">
                {i + 1}
              </div>
            ))}
          </div>

          {mainRows.map((p) => (
            <div key={p} className="grid grid-cols-18 gap-1">
              {Array.from({ length: 18 }, (_, idx) => {
                const col = idx + 1;
                if (p === 6 && col === 3) {
                  return (
                    <div
                      key="la-placeholder"
                      className="flex flex-col items-center justify-center rounded border border-dashed border-purple-300 bg-purple-50/50 p-1 text-center text-[9px] font-bold text-purple-700 dark:border-purple-700 dark:bg-purple-950/30 dark:text-purple-300"
                    >
                      57–71
                    </div>
                  );
                }
                if (p === 7 && col === 3) {
                  return (
                    <div
                      key="ac-placeholder"
                      className="flex flex-col items-center justify-center rounded border border-dashed border-purple-300 bg-purple-50/50 p-1 text-center text-[9px] font-bold text-purple-700 dark:border-purple-700 dark:bg-purple-950/30 dark:text-purple-300"
                    >
                      89–103
                    </div>
                  );
                }
                const el = PERIODIC_TABLE.find((item) => item.period === p && item.col === col);
                if (!el) return <div key={`${p}-${col}`} />;
                const isSelected = selected.z === el.z;
                return (
                  <button
                    key={el.z}
                    type="button"
                    onClick={() => setSelected(el)}
                    title={`${el.nameAr} (${el.symbol}) - Z=${el.z}, Ar=${el.mass}`}
                    className={`flex flex-col items-center justify-center rounded border p-1 transition-all hover:scale-105 ${
                      BLOCK_STYLES[el.block]
                    } ${isSelected ? 'ring-2 ring-slate-900 dark:ring-white shadow-md' : ''}`}
                  >
                    <span className="text-[9px] leading-none opacity-80">{el.z}</span>
                    <span className="my-0.5 font-mono-chem text-xs font-extrabold leading-none">
                      {el.symbol}
                    </span>
                    <span className="text-[8.5px] leading-none opacity-85">{el.mass}</span>
                  </button>
                );
              })}
            </div>
          ))}

          <div className="pt-2" />
          {fRows.map((p) => (
            <div key={p} className="grid grid-cols-18 gap-1">
              <div className="col-span-3 flex items-center justify-end pr-2 text-[10px] font-semibold text-purple-700 dark:text-purple-300">
                {p === 8 ? '57–71' : '89–103'}
              </div>
              {Array.from({ length: 15 }, (_, idx) => {
                const col = idx + 4;
                const el = PERIODIC_TABLE.find((item) => item.period === p && item.col === col);
                if (!el) return <div key={`${p}-${col}`} />;
                const isSelected = selected.z === el.z;
                return (
                  <button
                    key={el.z}
                    type="button"
                    onClick={() => setSelected(el)}
                    title={`${el.nameAr} (${el.symbol})`}
                    className={`flex flex-col items-center justify-center rounded border p-1 transition-all hover:scale-105 ${
                      BLOCK_STYLES[el.block]
                    } ${isSelected ? 'ring-2 ring-slate-900 dark:ring-white shadow-md' : ''}`}
                  >
                    <span className="text-[9px] leading-none opacity-80">{el.z}</span>
                    <span className="my-0.5 font-mono-chem text-xs font-extrabold leading-none">
                      {el.symbol}
                    </span>
                    <span className="text-[8.5px] leading-none opacity-85">{el.mass}</span>
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      </div>
      <p className="text-center text-xs text-slate-500 dark:text-slate-400">
        قيم الكتل الذرّية مطابقة للجدول الدوري المعتمد في ورقة الامتحان (أعلى الخانة: العدد الذرّي Z، الوسط: الرمز، الأسفل: الكتلة الذرّية). اضغط على أي عنصر لعرض تفاصيله وتوزيعه الإلكتروني.
      </p>
    </div>
  );
};
