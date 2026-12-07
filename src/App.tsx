import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { ProgressProvider } from './context/ProgressContext';
import { AppLayout } from './components/layout/AppLayout';
import { HomePage } from './pages/HomePage';
import { DiagnosticPage } from './pages/DiagnosticPage';
import { UnitPage } from './pages/UnitPage';
import { LessonPage } from './pages/LessonPage';
import { DefinitionsPage } from './pages/DefinitionsPage';
import { PreExamPage } from './pages/PreExamPage';
import { PlanAndCoveragePage } from './pages/PlanAndCoveragePage';
import { ExamsHubPage } from './pages/ExamsHubPage';
import { MockExamRunnerPage } from './pages/MockExamRunnerPage';
import { MistakesPage } from './pages/MistakesPage';

export function App() {
  return (
    <ProgressProvider>
      <BrowserRouter>
        <AppLayout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/diagnostic" element={<DiagnosticPage />} />
            <Route path="/plan" element={<PlanAndCoveragePage />} />
            <Route path="/definitions" element={<DefinitionsPage />} />
            <Route path="/pre-exam" element={<PreExamPage />} />
            <Route path="/exams" element={<ExamsHubPage />} />
            <Route path="/exam/:examId" element={<MockExamRunnerPage />} />
            <Route path="/unit/:unitId" element={<UnitPage />} />
            <Route path="/lesson/:lessonId" element={<LessonPage />} />
            <Route path="/mistakes" element={<MistakesPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </AppLayout>
      </BrowserRouter>
    </ProgressProvider>
  );
}

export default App;
