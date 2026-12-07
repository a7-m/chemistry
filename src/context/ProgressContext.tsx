import React, { createContext, useContext, useEffect, useState } from 'react';
import { MistakeEntry } from '../types/chemistry';

export type ExamId = 'A' | 'B' | 'C' | 'D';

export interface MockExamState {
  mcqAnswers: Record<string, number>;
  textAnswers: Record<string, string>;
  rubricScores: Record<string, number>; // subpart/question id -> awarded marks
  submitted: boolean;
  elapsedSeconds: number;
}

export interface QuizState {
  answers: Record<string, string | number>;
  checkedIds: Record<string, boolean>;
  rubricScores: Record<string, number>;
  updatedAt: string;
}

interface StoredProgress {
  theme: 'light' | 'dark';
  completedLessons: string[];
  diagnosticAnswers: Record<number, number>;
  diagnosticSubmitted: boolean;
  planCompletedDays: number[];
  quizStates: Record<string, QuizState>;
  mockExams: Record<ExamId, MockExamState>;
  mistakes: MistakeEntry[];
}

const DEFAULT_EXAM_STATE: MockExamState = {
  mcqAnswers: {},
  textAnswers: {},
  rubricScores: {},
  submitted: false,
  elapsedSeconds: 0,
};

const DEFAULT_PROGRESS: StoredProgress = {
  theme: 'light',
  completedLessons: [],
  diagnosticAnswers: {},
  diagnosticSubmitted: false,
  planCompletedDays: [],
  quizStates: {},
  mockExams: {
    A: { ...DEFAULT_EXAM_STATE },
    B: { ...DEFAULT_EXAM_STATE },
    C: { ...DEFAULT_EXAM_STATE },
    D: { ...DEFAULT_EXAM_STATE },
  },
  mistakes: [],
};

const STORAGE_KEY = 'oman_chem11_sem1_progress_v1';

interface ProgressContextValue {
  progress: StoredProgress;
  toggleTheme: () => void;
  toggleLessonComplete: (lessonId: string) => void;
  setLessonComplete: (lessonId: string, done: boolean) => void;
  setDiagnosticAnswer: (qId: number, optIndex: number) => void;
  submitDiagnostic: () => void;
  resetDiagnostic: () => void;
  togglePlanDay: (day: number) => void;
  saveQuizAnswer: (quizKey: string, qId: string, val: string | number) => void;
  markQuizChecked: (quizKey: string, qId: string, checked: boolean) => void;
  setQuizScore: (quizKey: string, itemKey: string, score: number) => void;
  resetQuiz: (quizKey: string) => void;
  updateMockExam: (examId: ExamId, updater: (prev: MockExamState) => MockExamState) => void;
  resetMockExam: (examId: ExamId) => void;
  addMistake: (entry: MistakeEntry) => void;
  toggleMistakeResolved: (id: string) => void;
  removeMistake: (id: string) => void;
  resetAllProgress: () => void;
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

export const ProgressProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [progress, setProgress] = useState<StoredProgress>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return DEFAULT_PROGRESS;
      const parsed = JSON.parse(raw) as Partial<StoredProgress>;
      return {
        ...DEFAULT_PROGRESS,
        ...parsed,
        mockExams: {
          A: { ...DEFAULT_EXAM_STATE, ...(parsed.mockExams?.A ?? {}) },
          B: { ...DEFAULT_EXAM_STATE, ...(parsed.mockExams?.B ?? {}) },
          C: { ...DEFAULT_EXAM_STATE, ...(parsed.mockExams?.C ?? {}) },
          D: { ...DEFAULT_EXAM_STATE, ...(parsed.mockExams?.D ?? {}) },
        },
      };
    } catch {
      return DEFAULT_PROGRESS;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors silently
    }
  }, [progress]);

  useEffect(() => {
    const root = document.documentElement;
    if (progress.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [progress.theme]);

  const toggleTheme = () =>
    setProgress((p) => ({ ...p, theme: p.theme === 'light' ? 'dark' : 'light' }));

  const toggleLessonComplete = (lessonId: string) =>
    setProgress((p) => {
      const exists = p.completedLessons.includes(lessonId);
      return {
        ...p,
        completedLessons: exists
          ? p.completedLessons.filter((id) => id !== lessonId)
          : [...p.completedLessons, lessonId],
      };
    });

  const setLessonComplete = (lessonId: string, done: boolean) =>
    setProgress((p) => {
      const exists = p.completedLessons.includes(lessonId);
      if (done && !exists) {
        return { ...p, completedLessons: [...p.completedLessons, lessonId] };
      }
      if (!done && exists) {
        return {
          ...p,
          completedLessons: p.completedLessons.filter((id) => id !== lessonId),
        };
      }
      return p;
    });

  const setDiagnosticAnswer = (qId: number, optIndex: number) =>
    setProgress((p) => ({
      ...p,
      diagnosticAnswers: { ...p.diagnosticAnswers, [qId]: optIndex },
    }));

  const submitDiagnostic = () =>
    setProgress((p) => ({ ...p, diagnosticSubmitted: true }));

  const resetDiagnostic = () =>
    setProgress((p) => ({
      ...p,
      diagnosticAnswers: {},
      diagnosticSubmitted: false,
      mistakes: p.mistakes.filter((m) => m.sourceType !== 'diagnostic'),
    }));

  const togglePlanDay = (day: number) =>
    setProgress((p) => {
      const exists = p.planCompletedDays.includes(day);
      return {
        ...p,
        planCompletedDays: exists
          ? p.planCompletedDays.filter((d) => d !== day)
          : [...p.planCompletedDays, day],
      };
    });

  const saveQuizAnswer = (quizKey: string, qId: string, val: string | number) =>
    setProgress((p) => {
      const prevQuiz = p.quizStates[quizKey] ?? {
        answers: {},
        checkedIds: {},
        rubricScores: {},
        updatedAt: new Date().toISOString(),
      };
      return {
        ...p,
        quizStates: {
          ...p.quizStates,
          [quizKey]: {
            ...prevQuiz,
            answers: { ...prevQuiz.answers, [qId]: val },
            updatedAt: new Date().toISOString(),
          },
        },
      };
    });

  const markQuizChecked = (quizKey: string, qId: string, checked: boolean) =>
    setProgress((p) => {
      const prevQuiz = p.quizStates[quizKey] ?? {
        answers: {},
        checkedIds: {},
        rubricScores: {},
        updatedAt: new Date().toISOString(),
      };
      return {
        ...p,
        quizStates: {
          ...p.quizStates,
          [quizKey]: {
            ...prevQuiz,
            checkedIds: { ...prevQuiz.checkedIds, [qId]: checked },
            updatedAt: new Date().toISOString(),
          },
        },
      };
    });

  const setQuizScore = (quizKey: string, itemKey: string, score: number) =>
    setProgress((p) => {
      const prevQuiz = p.quizStates[quizKey] ?? {
        answers: {},
        checkedIds: {},
        rubricScores: {},
        updatedAt: new Date().toISOString(),
      };
      return {
        ...p,
        quizStates: {
          ...p.quizStates,
          [quizKey]: {
            ...prevQuiz,
            rubricScores: { ...prevQuiz.rubricScores, [itemKey]: score },
            updatedAt: new Date().toISOString(),
          },
        },
      };
    });

  const resetQuiz = (quizKey: string) =>
    setProgress((p) => {
      const next = { ...p.quizStates };
      delete next[quizKey];
      return { ...p, quizStates: next };
    });

  const updateMockExam = (
    examId: ExamId,
    updater: (prev: MockExamState) => MockExamState
  ) =>
    setProgress((p) => ({
      ...p,
      mockExams: {
        ...p.mockExams,
        [examId]: updater(p.mockExams[examId]),
      },
    }));

  const resetMockExam = (examId: ExamId) =>
    setProgress((p) => ({
      ...p,
      mockExams: {
        ...p.mockExams,
        [examId]: { ...DEFAULT_EXAM_STATE },
      },
      mistakes: p.mistakes.filter(
        (m) => !(m.sourceType === 'mock' && m.id.startsWith(`mock-${examId}-`))
      ),
    }));

  const addMistake = (entry: MistakeEntry) =>
    setProgress((p) => {
      const filtered = p.mistakes.filter((m) => m.id !== entry.id);
      return { ...p, mistakes: [entry, ...filtered] };
    });

  const toggleMistakeResolved = (id: string) =>
    setProgress((p) => ({
      ...p,
      mistakes: p.mistakes.map((m) =>
        m.id === id ? { ...m, resolved: !m.resolved } : m
      ),
    }));

  const removeMistake = (id: string) =>
    setProgress((p) => ({
      ...p,
      mistakes: p.mistakes.filter((m) => m.id !== id),
    }));

  const resetAllProgress = () =>
    setProgress((p) => ({
      ...DEFAULT_PROGRESS,
      theme: p.theme,
    }));

  return (
    <ProgressContext.Provider
      value={{
        progress,
        toggleTheme,
        toggleLessonComplete,
        setLessonComplete,
        setDiagnosticAnswer,
        submitDiagnostic,
        resetDiagnostic,
        togglePlanDay,
        saveQuizAnswer,
        markQuizChecked,
        setQuizScore,
        resetQuiz,
        updateMockExam,
        resetMockExam,
        addMistake,
        toggleMistakeResolved,
        removeMistake,
        resetAllProgress,
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
};

export const useProgress = () => {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error('useProgress must be used inside ProgressProvider');
  return ctx;
};
