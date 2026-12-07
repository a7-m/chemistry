import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X, BookOpen, HelpCircle, Target, ArrowLeft } from 'lucide-react';
import { ALL_LESSONS, ALL_UNITS } from '../../data/units';
import { RECURRING_EXAM_QAS } from '../../data/preExamData';
import { ChemText } from './ChemText';

interface SearchResult {
  id: string;
  category: 'درس' | 'تعريف' | 'علل' | 'بنك الأسئلة' | 'سؤال متكرر';
  title: string;
  snippet: string;
  route: string;
  searchText?: string;
}

export const SearchModal: React.FC<{
  open: boolean;
  onClose: () => void;
}> = ({ open, onClose }) => {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const index = useMemo<SearchResult[]>(() => {
    const items: SearchResult[] = [];
    for (const l of ALL_LESSONS) {
      const allText = [
        l.subtitle ?? '',
        ...l.objectives.map((o) => o.ar),
        ...l.summarySections.flatMap((s) => [s.title, ...(s.bullets ?? [])]),
      ].join(' ');
      items.push({
        id: `lesson-${l.id}`,
        category: 'درس',
        title: `${l.number} ${l.title}`,
        snippet: allText.slice(0, 160),
        route: `/lesson/${l.id}`,
        searchText: `${l.number} ${l.title} ${allText}`,
      });
      for (const d of l.definitions) {
        items.push({
          id: `def-${l.id}-${d.term}`,
          category: 'تعريف',
          title: d.term,
          snippet: d.definition,
          route: `/lesson/${l.id}`,
        });
      }
      for (const w of l.whyQuestions) {
        items.push({
          id: `why-${l.id}-${w.question.slice(0, 20)}`,
          category: 'علل',
          title: w.question,
          snippet: w.answer,
          route: `/lesson/${l.id}`,
        });
      }
    }
    for (const u of ALL_UNITS) {
      for (const q of u.bankQuestions) {
        items.push({
          id: `bank-${q.id}`,
          category: 'بنك الأسئلة',
          title: `${u.title} — ${q.code}`,
          snippet: q.question,
          route: `/unit/${u.id}`,
        });
      }
    }
    for (const r of RECURRING_EXAM_QAS) {
      items.push({
        id: `rec-${r.id}`,
        category: 'سؤال متكرر',
        title: r.question,
        snippet: r.answer,
        route: '/pre-exam',
      });
    }
    return items;
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return index.slice(0, 12);
    return index
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.snippet.toLowerCase().includes(q) ||
          (item.searchText?.toLowerCase().includes(q) ?? false)
      )
      .slice(0, 24);
  }, [index, query]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="البحث الشامل في المنهج"
      className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/60 p-4 pt-16 backdrop-blur-xs"
    >
      <div className="w-full max-w-2xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center gap-3 border-b border-slate-200 px-4 py-3 dark:border-slate-800">
          <Search className="h-5 w-5 text-slate-400" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="ابحث عن درس، تعريف، معادلة، علل، أو سؤال (مثل: طاقة التأين، VSEPR، لوشاتيليه، Kp)..."
            className="w-full bg-transparent text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none dark:text-slate-100"
          />
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="max-h-[60vh] divide-y divide-slate-100 overflow-y-auto dark:divide-slate-800">
          {results.length === 0 ? (
            <div className="p-8 text-center text-sm text-slate-500">
              لا توجد نتائج مطابقة لـ «{query}». جرّب كلمة أخرى مثل: التهجين، المعايرة، الأكسدة، هابر.
            </div>
          ) : (
            results.map((r) => (
              <button
                key={r.id}
                type="button"
                onClick={() => {
                  navigate(r.route);
                  onClose();
                }}
                className="flex w-full items-start justify-between gap-3 px-4 py-3 text-right transition hover:bg-slate-50 dark:hover:bg-slate-800/70"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1 rounded-md bg-indigo-50 px-2 py-0.5 text-[11px] font-bold text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300">
                      {r.category === 'درس' ? (
                        <BookOpen className="h-3 w-3" />
                      ) : r.category === 'تعريف' ? (
                        <Target className="h-3 w-3" />
                      ) : (
                        <HelpCircle className="h-3 w-3" />
                      )}
                      {r.category}
                    </span>
                    <span className="truncate text-sm font-bold text-slate-900 dark:text-slate-100">
                      <ChemText text={r.title} />
                    </span>
                  </div>
                  <p className="mt-1 line-clamp-2 text-xs text-slate-600 dark:text-slate-400">
                    <ChemText text={r.snippet} />
                  </p>
                </div>
                <ArrowLeft className="mt-1 h-4 w-4 shrink-0 text-slate-400" />
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
