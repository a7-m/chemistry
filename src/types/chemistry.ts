export type UnitId = '1' | '2' | '3' | '4' | '5';

export type SemanticCategory =
  | 'objectives'
  | 'definitions'
  | 'laws'
  | 'examples'
  | 'notes'
  | 'practice';

export type AssessmentObjective = 'AO1' | 'AO2';

export interface LearningObjective {
  code: string;
  ar: string;
  en?: string;
}

export interface DefinitionItem {
  term: string;
  termEn?: string;
  definition: string;
  source?: string;
  note?: string;
}

export interface LawRuleItem {
  title: string;
  formula?: string;
  description?: string;
  units?: string;
}

export interface ComparisonTable {
  title: string;
  headers: string[];
  rows: string[][];
  note?: string;
}

export interface WhyQA {
  question: string;
  answer: string;
}

export interface SolvedExample {
  title: string;
  question: string;
  steps: string[];
  finalAnswer: string;
  tip?: string;
}

export interface HaqibaReviewCard {
  remember: string[];
  solvedQuestion: {
    question: string;
    answer: string;
  };
  commonMistakes: string[];
}

export interface TryYourselfQuestion {
  id: string;
  label: string; // e.g. '1-1 (أ)'
  ao: AssessmentObjective;
  question: string;
  answer: string;
}

export interface BankQuestionPart {
  id: string;
  label?: string; // e.g. '(أ)'
  prompt: string;
  marks: number;
  answer: string;
  markingNote?: string;
}

export interface BankQuestion {
  id: string; // e.g. 'u1-m1', 'u1-t1', 'u1-s1'
  code: string; // e.g. 'م1', 'ت1', 'س1'
  unitId: UnitId;
  lessonId: string;
  ao: AssessmentObjective;
  type: 'mcq' | 'short' | 'structured';
  marks: number;
  markingSummary?: string;
  question: string;
  options?: string[];
  correctOptionIndex?: number;
  answer?: string;
  parts?: BankQuestionPart[];
  table?: { headers: string[]; rows: string[][] };
  visualId?: string;
}

export interface LessonSummarySection {
  title: string;
  bullets?: string[];
  paragraphs?: string[];
  highlight?: string;
}

export interface MindMapNode {
  title: string;
  color?: SemanticCategory;
  children: string[];
}

export interface LessonData {
  id: string; // '1-1' .. '5-7'
  unitId: UnitId;
  number: string; // '1-1'
  title: string;
  subtitle?: string;
  textbookPage?: string;
  haqibaPage?: string;
  chem11Page?: string;
  isSupplemental?: boolean; // true for 5-6 and 5-7 from ahdaf & chem11
  supplementalNote?: string;
  objectives: LearningObjective[];
  successCriteria: LearningObjective[];
  summarySections: LessonSummarySection[];
  definitions: DefinitionItem[];
  laws: LawRuleItem[];
  tables: ComparisonTable[];
  mindMap: {
    center: string;
    branches: MindMapNode[];
  };
  whyQuestions: WhyQA[];
  solvedExamples: SolvedExample[];
  haqibaCard?: HaqibaReviewCard;
  tryYourself: TryYourselfQuestion[];
  visualIds?: string[];
}

export interface UnitData {
  id: UnitId;
  number: number;
  title: string;
  subtitle: string;
  examMarks: number;
  bankTotalMarks: number;
  colorName: 'teal' | 'blue' | 'orange' | 'green' | 'purple';
  lessons: LessonData[];
  bankQuestions: BankQuestion[];
}

export interface DiagnosticQuestion {
  id: number; // 1..25
  unitId: UnitId;
  lessonId: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface MockQuestionSubpart {
  id: string;
  label?: string; // e.g. '(أ)' or '1'
  prompt: string;
  marks: number;
  answer: string;
  markingGuidance?: string;
  ao?: AssessmentObjective;
  difficulty?: string;
  lessonId?: string;
  table?: { headers: string[]; rows: string[][] };
}

export interface MockQuestion {
  id: string; // e.g. 'A-1'
  examId: 'A' | 'B' | 'C' | 'D';
  number: number; // 1..30
  unitId: UnitId;
  lessonId: string;
  ao?: AssessmentObjective;
  difficulty?: string;
  bookPage?: string;
  type: 'mcq' | 'short' | 'long';
  marks: number;
  stem: string;
  options?: string[];
  correctIndex?: number;
  answer?: string;
  markingGuidance?: string;
  table?: { headers: string[]; rows: string[][] };
  visualId?: string;
  subparts?: MockQuestionSubpart[];
}

export interface MockExamData {
  id: 'A' | 'B' | 'C' | 'D';
  title: string;
  subtitle: string;
  badge: string;
  durationMinutes: number;
  totalMarks: number;
  totalItemsCount: number;
  questions: MockQuestion[];
}

export interface MistakeEntry {
  id: string; // unique source key
  sourceType: 'diagnostic' | 'bank' | 'try' | 'mock';
  sourceLabel: string;
  unitId: UnitId;
  lessonId: string;
  question: string;
  userAnswer?: string;
  correctAnswer: string;
  explanation?: string;
  timestamp: string;
  resolved?: boolean;
}
