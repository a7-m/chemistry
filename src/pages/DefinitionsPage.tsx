import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Layers, Search, RotateCw } from 'lucide-react';
import { ALL_UNITS } from '../data/units';
import { SEMANTIC_META, UNIT_COLORS } from '../components/common/SemanticBadge';
import { ChemText } from '../components/common/ChemText';
import { UnitId } from '../types/chemistry';

export const DefinitionsPage: React.FC = () => {
  const [unitFilter, setUnitFilter] = useState<'all' | UnitId>('all');
  const [query, setQuery] = useState('');
  const [flashMode, setFlashMode] = useState(false);
  const [cardIdx, setCardIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const allDefs = useMemo(() => {
    return ALL_UNITS.flatMap((u) =>
      u.lessons.flatMap((l) =>
        l.definitions.map((d) => ({
          ...d,
          unitId: u.id,
          lessonId: l.id,
          lessonTitle: l.title,
        }))
      )
    );
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allDefs.filter((d) => {
      if (unitFilter !== 'all' && d.unitId !== unitFilter) return false;
      if (!q) return true;
      return (
        d.term.toLowerCase().includes(q) ||
        d.definition.toLowerCase().includes(q)
      );
    });
  }, [allDefs, unitFilter, query]);

  const currentCard = filtered[cardIdx % Math.max(1, filtered.length)];

  return (
    <div className="space-y-6">
      <div className="rounded-3xl bg-gradient-to-l from-cyan-700 to-teal-700 p-6 text-white shadow-lg">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="flex items-center gap-2 text-2xl font-black">
              <BookOpen className="h-6 w-6" />
              <span>مسرد التعريفات والمصطلحات العلمية</span>
            </h1>
            <p className="mt-1 text-xs text-cyan-100">
              جميع التعريفات المعتمدة من كتاب الطالب وملخص كيمياء 11 وتعاريف أكاديمية نسمات والحقيبة ({allDefs.length} تعريفًا).
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setFlashMode((v) => !v);
              setCardIdx(0);
              setFlipped(false);
            }}
            className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-xs font-black text-cyan-800 shadow-sm hover:bg-slate-100"
          >
            <Layers className="h-4 w-4" />
            <span>{flashMode ? 'عرض القائمة الكاملة' : 'وضع البطاقات التفاعلية (Flashcards)'}</span>
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => {
              setUnitFilter('all');
              setCardIdx(0);
            }}
            className={`rounded-xl px-3 py-1.5 text-xs font-bold transition ${
              unitFilter === 'all'
                ? 'bg-cyan-600 text-white'
                : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
            }`}
          >
            الكل ({allDefs.length})
          </button>
          {ALL_UNITS.map((u) => (
            <button
              key={u.id}
              type="button"
              onClick={() => {
                setUnitFilter(u.id);
                setCardIdx(0);
              }}
              className={`rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                unitFilter === u.id
                  ? 'bg-cyan-600 text-white'
                  : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              الوحدة {u.number}
            </button>
          ))}
        </div>

        <div className="relative min-w-[220px] flex-1 sm:max-w-xs">
          <Search className="absolute right-3 top-2.5 h-4 w-4 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setCardIdx(0);
            }}
            placeholder="ابحث عن مصطلح..."
            className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pr-9 pl-3 text-xs focus:border-cyan-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800"
          />
        </div>
      </div>

      {flashMode ? (
        filtered.length > 0 && currentCard ? (
          <div className="mx-auto max-w-xl space-y-4">
            <div
              onClick={() => setFlipped((f) => !f)}
              className="flex min-h-[220px] cursor-pointer flex-col items-center justify-center rounded-3xl border-2 border-cyan-300 bg-white p-8 text-center shadow-md transition hover:shadow-lg dark:border-cyan-800 dark:bg-slate-900"
            >
              <span className="mb-3 rounded-full bg-cyan-100 px-3 py-0.5 text-[11px] font-bold text-cyan-800 dark:bg-cyan-950 dark:text-cyan-200">
                {flipped ? 'التعريف العلمي' : 'اضغط لقلب البطاقة • المصطلح'}
              </span>
              {!flipped ? (
                <div className="text-xl font-black text-slate-900 dark:text-white">
                  <ChemText text={currentCard.term} />
                </div>
              ) : (
                <p className="text-sm font-semibold leading-relaxed text-slate-700 dark:text-slate-200">
                  <ChemText text={currentCard.definition} />
                </p>
              )}
              <div className="mt-4 flex items-center gap-1 text-[11px] text-slate-400">
                <RotateCw className="h-3.5 w-3.5" />
                <span>درس {currentCard.lessonId} {currentCard.lessonTitle}</span>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <button
                type="button"
                onClick={() => {
                  setCardIdx((i) => (i - 1 + filtered.length) % filtered.length);
                  setFlipped(false);
                }}
                className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-bold dark:border-slate-700 dark:bg-slate-900"
              >
                السابق
              </button>
              <span className="font-mono-chem text-xs font-bold text-slate-500">
                {(cardIdx % filtered.length) + 1} / {filtered.length}
              </span>
              <button
                type="button"
                onClick={() => {
                  setCardIdx((i) => (i + 1) % filtered.length);
                  setFlipped(false);
                }}
                className="rounded-xl bg-cyan-600 px-4 py-2 text-xs font-bold text-white hover:bg-cyan-700"
              >
                التالي
              </button>
            </div>
          </div>
        ) : (
          <div className="p-8 text-center text-sm text-slate-500">لا توجد بطاقات مطابقة.</div>
        )
      ) : (
        <div className="grid gap-3 md:grid-cols-2">
          {filtered.map((d, i) => {
            const uc = UNIT_COLORS[d.unitId];
            return (
              <div
                key={`${d.lessonId}-${d.term}-${i}`}
                className={`rounded-2xl border p-4 ${SEMANTIC_META.definitions.border} bg-white dark:bg-slate-900`}
              >
                <div className="mb-1.5 flex items-center justify-between gap-2">
                  <span className="text-sm font-black text-cyan-800 dark:text-cyan-200">
                    <ChemText text={d.term} />
                  </span>
                  <Link
                    to={`/lesson/${d.lessonId}`}
                    className={`rounded-lg px-2 py-0.5 text-[10px] font-bold ${uc.badge}`}
                  >
                    درس {d.lessonId}
                  </Link>
                </div>
                <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-200">
                  <ChemText text={d.definition} />
                </p>
                {d.source && (
                  <div className="mt-2 text-[10px] text-slate-400">المصدر: {d.source}</div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
