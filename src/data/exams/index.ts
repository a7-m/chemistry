import { MOCK_EXAM_A } from './examA';
import { MOCK_EXAM_B } from './examB';
import { MOCK_EXAM_C } from './examC';
import { MOCK_EXAM_D } from './examD';
import { MockExamData } from '../../types/chemistry';

export const ALL_MOCK_EXAMS: MockExamData[] = [
  MOCK_EXAM_A,
  MOCK_EXAM_B,
  MOCK_EXAM_C,
  MOCK_EXAM_D,
];

export function getMockExamById(id: string): MockExamData | undefined {
  return ALL_MOCK_EXAMS.find((e) => e.id.toLowerCase() === id.toLowerCase());
}
