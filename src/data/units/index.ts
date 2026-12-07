import { UNIT_1_DATA } from './unit1';
import { UNIT_2_DATA } from './unit2';
import { UNIT_3_DATA } from './unit3';
import { UNIT_4_DATA } from './unit4';
import { UNIT_5_DATA } from './unit5';
import { LessonData, UnitData, UnitId } from '../../types/chemistry';

export const ALL_UNITS: UnitData[] = [
  UNIT_1_DATA,
  UNIT_2_DATA,
  UNIT_3_DATA,
  UNIT_4_DATA,
  UNIT_5_DATA,
];

export const ALL_LESSONS: LessonData[] = ALL_UNITS.flatMap((u) => u.lessons);

export function getUnitById(id: UnitId | string): UnitData | undefined {
  return ALL_UNITS.find((u) => u.id === id);
}

export function getLessonById(lessonId: string): LessonData | undefined {
  return ALL_LESSONS.find((l) => l.id === lessonId);
}
