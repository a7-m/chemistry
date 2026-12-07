import React from 'react';
import {
  Target,
  BookOpen,
  Scale,
  CheckCircle2,
  AlertTriangle,
  PenTool,
} from 'lucide-react';
import { SemanticCategory, UnitId } from '../../types/chemistry';

export const SEMANTIC_META: Record<
  SemanticCategory,
  {
    label: string;
    shortDesc: string;
    border: string;
    bg: string;
    badge: string;
    iconColor: string;
    dot: string;
  }
> = {
  objectives: {
    label: 'الأهداف ومعايير النجاح',
    shortDesc: 'ما يُتوقّع منك فهمه وتحقيقه في الامتحان',
    border: 'border-indigo-200 dark:border-indigo-800/60',
    bg: 'bg-indigo-50/70 dark:bg-indigo-950/30',
    badge: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900/60 dark:text-indigo-200',
    iconColor: 'text-indigo-600 dark:text-indigo-400',
    dot: 'bg-indigo-500',
  },
  definitions: {
    label: 'التعريفات والمصطلحات',
    shortDesc: 'المفاهيم العلمية المعتمدة نصًا',
    border: 'border-cyan-200 dark:border-cyan-800/60',
    bg: 'bg-cyan-50/70 dark:bg-cyan-950/30',
    badge: 'bg-cyan-100 text-cyan-800 dark:bg-cyan-900/60 dark:text-cyan-200',
    iconColor: 'text-cyan-600 dark:text-cyan-400',
    dot: 'bg-cyan-500',
  },
  laws: {
    label: 'القوانين والقواعد والمعادلات',
    shortDesc: 'العلاقات الرياضية، القواعد، والاتجاهات',
    border: 'border-violet-200 dark:border-violet-800/60',
    bg: 'bg-violet-50/70 dark:bg-violet-950/30',
    badge: 'bg-violet-100 text-violet-800 dark:bg-violet-900/60 dark:text-violet-200',
    iconColor: 'text-violet-600 dark:text-violet-400',
    dot: 'bg-violet-500',
  },
  examples: {
    label: 'الأمثلة والحلول النموذجية',
    shortDesc: 'تطبيق عملي بالخطوات وفق تصحيح الوزارة',
    border: 'border-emerald-200 dark:border-emerald-800/60',
    bg: 'bg-emerald-50/70 dark:bg-emerald-950/30',
    badge: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-200',
    iconColor: 'text-emerald-600 dark:text-emerald-400',
    dot: 'bg-emerald-500',
  },
  notes: {
    label: 'ملاحظات وعلّل والأخطاء الشائعة',
    shortDesc: 'تنبيهات الامتحان وتجنّب فقدان الدرجات',
    border: 'border-amber-200 dark:border-amber-800/60',
    bg: 'bg-amber-50/70 dark:bg-amber-950/30',
    badge: 'bg-amber-100 text-amber-800 dark:bg-amber-900/60 dark:text-amber-200',
    iconColor: 'text-amber-600 dark:text-amber-400',
    dot: 'bg-amber-500',
  },
  practice: {
    label: 'التدريبات وبنك الأسئلة',
    shortDesc: 'اختبر فهمك وصحّح إجابتك فورًا',
    border: 'border-orange-200 dark:border-orange-800/60',
    bg: 'bg-orange-50/70 dark:bg-orange-950/30',
    badge: 'bg-orange-100 text-orange-800 dark:bg-orange-900/60 dark:text-orange-200',
    iconColor: 'text-orange-600 dark:text-orange-400',
    dot: 'bg-orange-500',
  },
};

export const UNIT_COLORS: Record<
  UnitId,
  {
    name: string;
    gradient: string;
    solid: string;
    soft: string;
    border: string;
    badge: string;
    text: string;
    ring: string;
  }
> = {
  '1': {
    name: 'الأزرق المخضر (التركيب الذرّي)',
    gradient: 'from-teal-600 to-cyan-600',
    solid: 'bg-teal-600',
    soft: 'bg-teal-50 dark:bg-teal-950/35',
    border: 'border-teal-200 dark:border-teal-800/60',
    badge: 'bg-teal-100 text-teal-800 dark:bg-teal-900/60 dark:text-teal-200',
    text: 'text-teal-700 dark:text-teal-300',
    ring: 'ring-teal-500',
  },
  '2': {
    name: 'الأزرق (حسابات التناسب الكيميائي)',
    gradient: 'from-blue-600 to-indigo-600',
    solid: 'bg-blue-600',
    soft: 'bg-blue-50 dark:bg-blue-950/35',
    border: 'border-blue-200 dark:border-blue-800/60',
    badge: 'bg-blue-100 text-blue-800 dark:bg-blue-900/60 dark:text-blue-200',
    text: 'text-blue-700 dark:text-blue-300',
    ring: 'ring-blue-500',
  },
  '3': {
    name: 'البرتقالي (الترابط الكيميائي)',
    gradient: 'from-orange-500 to-amber-600',
    solid: 'bg-orange-600',
    soft: 'bg-orange-50 dark:bg-orange-950/35',
    border: 'border-orange-200 dark:border-orange-800/60',
    badge: 'bg-orange-100 text-orange-800 dark:bg-orange-900/60 dark:text-orange-200',
    text: 'text-orange-700 dark:text-orange-300',
    ring: 'ring-orange-500',
  },
  '4': {
    name: 'الأخضر (الأكسدة والاختزال)',
    gradient: 'from-emerald-600 to-green-600',
    solid: 'bg-emerald-600',
    soft: 'bg-emerald-50 dark:bg-emerald-950/35',
    border: 'border-emerald-200 dark:border-emerald-800/60',
    badge: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-200',
    text: 'text-emerald-700 dark:text-emerald-300',
    ring: 'ring-emerald-500',
  },
  '5': {
    name: 'البنفسجي (الاتزان الكيميائي)',
    gradient: 'from-purple-600 to-violet-600',
    solid: 'bg-purple-600',
    soft: 'bg-purple-50 dark:bg-purple-950/35',
    border: 'border-purple-200 dark:border-purple-800/60',
    badge: 'bg-purple-100 text-purple-800 dark:bg-purple-900/60 dark:text-purple-200',
    text: 'text-purple-700 dark:text-purple-300',
    ring: 'ring-purple-500',
  },
};

export const SemanticIcon: React.FC<{ category: SemanticCategory; className?: string }> = ({
  category,
  className = 'w-5 h-5',
}) => {
  switch (category) {
    case 'objectives':
      return <Target className={className} />;
    case 'definitions':
      return <BookOpen className={className} />;
    case 'laws':
      return <Scale className={className} />;
    case 'examples':
      return <CheckCircle2 className={className} />;
    case 'notes':
      return <AlertTriangle className={className} />;
    case 'practice':
      return <PenTool className={className} />;
  }
};

export const SemanticColorLegend: React.FC = () => {
  const categories: SemanticCategory[] = [
    'objectives',
    'definitions',
    'laws',
    'examples',
    'notes',
    'practice',
  ];
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100">
          دليل الألوان التعليمية الثابتة في المنصة
        </h3>
        <span className="text-xs text-slate-500 dark:text-slate-400">
          كل لون له دلالة ثابتة لتسريع المراجعة البصرية
        </span>
      </div>
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
        {categories.map((cat) => {
          const meta = SEMANTIC_META[cat];
          return (
            <div
              key={cat}
              className={`flex items-start gap-2 rounded-xl border p-2.5 ${meta.border} ${meta.bg}`}
            >
              <span className={`mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full ${meta.dot}`} />
              <div className="min-w-0">
                <div className="text-xs font-bold text-slate-900 dark:text-slate-100">
                  {meta.label}
                </div>
                <div className="mt-0.5 text-[11px] leading-snug text-slate-600 dark:text-slate-400">
                  {meta.shortDesc}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
