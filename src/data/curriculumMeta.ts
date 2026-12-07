import { UnitId } from '../types/chemistry';

export interface UnitMeta {
  id: UnitId;
  number: number;
  title: string;
  subtitle: string;
  examMarks: number;
  bankTotalMarks: number;
  coreLessonsCount: number;
  totalLessonsCount: number;
  description: string;
}

export const UNITS_META: UnitMeta[] = [
  {
    id: '1',
    number: 1,
    title: 'الوحدة الأولى: التركيب الذرّي',
    subtitle: 'مكوّنات الذرّة، الأفلاك، التوزيع الإلكتروني، التدرّج الدوري، وطاقة التأيّن',
    examMarks: 14,
    bankTotalMarks: 50,
    coreLessonsCount: 5,
    totalLessonsCount: 5,
    description:
      'تتناول بنية الذرّة وسلوك جسيماتها في المجال الكهربائي، ومستويات الطاقة الرئيسية والفرعية والأفلاك، والتوزيع الإلكتروني للذرّات والأيونات والجذور الحرّة، وتدرّج نصف القطر الذرّي والأيوني، وطاقات التأيّن الأولى والمتتالية واستثناءات الدورة.',
  },
  {
    id: '2',
    number: 2,
    title: 'الوحدة الثانية: حسابات التناسب الكيميائي',
    subtitle: 'الصيغ الأولية والجزيئية، الكتل المتفاعلة، الحجم المولي، والمعايرة',
    examMarks: 8,
    bankTotalMarks: 30,
    coreLessonsCount: 4,
    totalLessonsCount: 4,
    description:
      'تركّز على مفهوم المول وثابت أفوجادرو، وحساب الصيغة الأولية والجزيئية، والمادّة المحدّدة والفائضة، والنسبة المئوية للمردود والكتلة، والحجم المولي للغازات (24.0 L)، وحسابات المعايرة والمحاليل القياسية.',
  },
  {
    id: '3',
    number: 3,
    title: 'الوحدة الثالثة: الترابط الكيميائي',
    subtitle: 'الروابط، أشكال الجُزيئات، التهجين، القطبية، القوى بين الجُزيئات، والخصائص',
    examMarks: 19,
    bankTotalMarks: 74,
    coreLessonsCount: 8,
    totalLessonsCount: 8,
    description:
      'أكبر وحدات الامتحان وزنًا (19 من 60 درجة). تغطّي الروابط الأيونية والتساهمية والتناسقية والفلزّية ومخطّطات التمثيل النقطي، وأشكال الجُزيئات، والتهجين (sp، sp²، sp³)، وطاقة وطول الرابطة، والسالبية والقطبية، وقوى id-id وpd-pd والرابطة الهيدروجينية، والبنى البلورية وخصائص الموادّ.',
  },
  {
    id: '4',
    number: 4,
    title: 'الوحدة الرابعة: تفاعلات الأكسدة-اختزال',
    subtitle: 'أعداد التأكسد، تفاعلات الأكسدة والاختزال، ووزن المعادلات',
    examMarks: 6,
    bankTotalMarks: 32,
    coreLessonsCount: 3,
    totalLessonsCount: 3,
    description:
      'تشمل قواعد حساب أعداد التأكسد والتسمية بالأرقام الرومانية، وتحديد العامل المؤكسِد والمختزِل والأكسدة والاختزال الذاتي (عدم التناسب)، ووزن المعادلات الكيميائية والأيونية باستخدام تغيّر أعداد التأكسد.',
  },
  {
    id: '5',
    number: 5,
    title: 'الوحدة الخامسة: الاتزان الكيميائي',
    subtitle: 'الاتزان الديناميكي، لوشاتيليه، Kc و Kp، الصناعات الكيميائية، واتزان حمض-قاعدة',
    examMarks: 13,
    bankTotalMarks: 58,
    coreLessonsCount: 5,
    totalLessonsCount: 7,
    description:
      'تتناول التفاعلات المنعكسة والاتزان الديناميكي، ومبدأ لوشاتيليه، وثابت الاتزان بدلالة التراكيز (Kc) والضغوط الجُزئية (Kp) وحسابات الكسر المولي، وعملية هابر والتلامس، بالإضافة إلى درسي اتزان حمض-قاعدة والكواشف ومنحنيات المعايرة المعتمدين في الأهداف وملخص المنهج.',
  },
];

export interface RevisionPlanDay {
  day: number;
  title: string;
  haqibaPage: number;
  lessonIds: string[];
  route: string;
}

export const REVISION_PLAN_12_DAYS: RevisionPlanDay[] = [
  {
    day: 1,
    title: 'التشخيص + الوحدة 1: مكوّنات الذرّة والأفلاك والتوزيع الإلكتروني',
    haqibaPage: 4,
    lessonIds: ['1-1', '1-2', '1-3'],
    route: '/diagnostic',
  },
  {
    day: 2,
    title: 'الوحدة 1: تدرّج الخصائص وطاقة التأيّن + بنك الأسئلة',
    haqibaPage: 13,
    lessonIds: ['1-4', '1-5'],
    route: '/unit/1',
  },
  {
    day: 3,
    title: 'الوحدة 2: الصيغ وحسابات الكتل',
    haqibaPage: 19,
    lessonIds: ['2-1', '2-2'],
    route: '/lesson/2-1',
  },
  {
    day: 4,
    title: 'الوحدة 2: الحجم المولي والمعايرة + بنك الأسئلة',
    haqibaPage: 21,
    lessonIds: ['2-3', '2-4'],
    route: '/unit/2',
  },
  {
    day: 5,
    title: 'الوحدة 3: أنواع الترابط وأشكال الجُزيئات والتهجين',
    haqibaPage: 26,
    lessonIds: ['3-1', '3-2', '3-3'],
    route: '/lesson/3-1',
  },
  {
    day: 6,
    title: 'الوحدة 3: طول الرابطة والسالبية والقطبية',
    haqibaPage: 29,
    lessonIds: ['3-4', '3-5'],
    route: '/lesson/3-4',
  },
  {
    day: 7,
    title: 'الوحدة 3: القوى بين الجُزيئات والخصائص الفيزيائية + بنك الأسئلة',
    haqibaPage: 31,
    lessonIds: ['3-6', '3-7', '3-8'],
    route: '/unit/3',
  },
  {
    day: 8,
    title: 'الوحدة 4: أعداد التأكسد ووزن المعادلات + بنك الأسئلة',
    haqibaPage: 40,
    lessonIds: ['4-1', '4-2', '4-3'],
    route: '/unit/4',
  },
  {
    day: 9,
    title: 'الوحدة 5: الاتزان ومبدأ لوشاتيليه',
    haqibaPage: 46,
    lessonIds: ['5-1', '5-2'],
    route: '/lesson/5-1',
  },
  {
    day: 10,
    title: 'الوحدة 5: Kc و Kp والصناعات الكيميائية + بنك الأسئلة',
    haqibaPage: 48,
    lessonIds: ['5-3', '5-4', '5-5'],
    route: '/unit/5',
  },
  {
    day: 11,
    title: 'أنماط أسئلة الامتحان + الامتحان المحاكي (أ) و(ب)',
    haqibaPage: 56,
    lessonIds: [],
    route: '/pre-exam',
  },
  {
    day: 12,
    title: 'الامتحان (ج) وامتحان التحدي (د) + ورقة الليلة الأخيرة',
    haqibaPage: 119,
    lessonIds: [],
    route: '/exams',
  },
];

export interface CoverageRow {
  unitId: UnitId;
  lessonId: string;
  title: string;
  bookPage: string;
  haqibaPage: number;
  examA: string;
  examB: string;
  examC: string;
  examD: string;
}

export const COVERAGE_MAP: CoverageRow[] = [
  { unitId: '1', lessonId: '1-1', title: 'مكوّنات الذرّة', bookPage: 'ص 21', haqibaPage: 10, examA: '2', examB: '1، 12', examC: '2', examD: '2' },
  { unitId: '1', lessonId: '1-2', title: 'مستويات الطاقة الفرعية والأفلاك الذرّية', bookPage: 'ص 26', haqibaPage: 11, examA: '1', examB: '—', examC: '4', examD: '1' },
  { unitId: '1', lessonId: '1-3', title: 'التوزيع الإلكتروني', bookPage: 'ص 29', haqibaPage: 12, examA: '4', examB: '2، 3', examC: '1', examD: '3، 4' },
  { unitId: '1', lessonId: '1-4', title: 'تدرّج الخصائص ودوريتها في الجدول الدوري', bookPage: 'ص 35', haqibaPage: 13, examA: '3، 12', examB: '4', examC: '12', examD: '5' },
  { unitId: '1', lessonId: '1-5', title: 'طاقة التأيّن (IE)', bookPage: 'ص 37', haqibaPage: 14, examA: '5أ، 5ب، 6', examB: '5أ، 5ب، 6', examC: '3، 5أ، 5ب، 6', examD: '6أ، 6ب، 7' },
  { unitId: '2', lessonId: '2-1', title: 'الصيغ الأولية والجزيئية', bookPage: 'ص 54', haqibaPage: 19, examA: '7، 8', examB: '8', examC: '9أ، 9ب', examD: '11' },
  { unitId: '2', lessonId: '2-2', title: 'حسابات كتل الموادّ المتفاعلة والناتجة', bookPage: 'ص 56', haqibaPage: 20, examA: '9أ', examB: '9أ، 9ب', examC: '7', examD: '10أ، 10ب' },
  { unitId: '2', lessonId: '2-3', title: 'الحجم المولي والتناسب الكيميائي', bookPage: 'ص 62', haqibaPage: 21, examA: '9ب', examB: '7', examC: '10', examD: '9' },
  { unitId: '2', lessonId: '2-4', title: 'المعايرة والتناسب الكيميائي', bookPage: 'ص 68', haqibaPage: 22, examA: '10', examB: '10', examC: '8', examD: '8' },
  { unitId: '3', lessonId: '3-1', title: 'أنواع الترابط الكيميائي', bookPage: 'ص 77', haqibaPage: 26, examA: '11، 14', examB: '14', examC: '14، 21', examD: '13' },
  { unitId: '3', lessonId: '3-2', title: 'أشكال الجُزيئات', bookPage: 'ص 87', haqibaPage: 27, examA: '16', examB: '11، 16', examC: '15', examD: '15، 21' },
  { unitId: '3', lessonId: '3-3', title: 'تهجين الأفلاك الذرّية', bookPage: 'ص 91', haqibaPage: 28, examA: '17', examB: '17', examC: '11، 17', examD: '17' },
  { unitId: '3', lessonId: '3-4', title: 'طول وطاقة الرابطة', bookPage: 'ص 97', haqibaPage: 29, examA: '19', examB: '15', examC: '19', examD: '14' },
  { unitId: '3', lessonId: '3-5', title: 'السالبية الكهربائية والقطبية', bookPage: 'ص 98', haqibaPage: 30, examA: '15، 18', examB: '18، 19', examC: '16', examD: '12' },
  { unitId: '3', lessonId: '3-6', title: 'القوى بين الجُزيئات', bookPage: 'ص 102', haqibaPage: 31, examA: '13، 20', examB: '—', examC: '18', examD: '18' },
  { unitId: '3', lessonId: '3-7', title: 'الرابطة الهيدروجينية', bookPage: 'ص 107', haqibaPage: 32, examA: '21', examB: '20', examC: '13', examD: '16، 19' },
  { unitId: '3', lessonId: '3-8', title: 'الروابط والخصائص الفيزيائية', bookPage: 'ص 111', haqibaPage: 33, examA: '—', examB: '13، 21', examC: '20', examD: '20' },
  { unitId: '4', lessonId: '4-1', title: 'أعداد التأكسد', bookPage: 'ص 123', haqibaPage: 40, examA: '23', examB: '22', examC: '23', examD: '22' },
  { unitId: '4', lessonId: '4-2', title: 'تفاعلات الأكسدة-اختزال', bookPage: 'ص 131', haqibaPage: 41, examA: '22', examB: '23', examC: '22', examD: '23' },
  { unitId: '4', lessonId: '4-3', title: 'وزن المعادلات الكيميائية باستخدام أعداد التأكسد', bookPage: 'ص 134', haqibaPage: 42, examA: '24', examB: '24', examC: '24', examD: '24' },
  { unitId: '5', lessonId: '5-1', title: 'التفاعلات المنعكسة والاتزان', bookPage: 'ص 144', haqibaPage: 46, examA: '25، 28', examB: '—', examC: '25', examD: '28' },
  { unitId: '5', lessonId: '5-2', title: 'حالة الاتزان', bookPage: 'ص 149', haqibaPage: 47, examA: '26أ', examB: '25، 26أ، 29', examC: '26أ، 28', examD: '26أ، 27' },
  { unitId: '5', lessonId: '5-3', title: 'معادلات الاتزان وثابت الاتزان (Kc)', bookPage: 'ص 155', haqibaPage: 48, examA: '26ب، 27', examB: '26ب', examC: '26ب، 29', examD: '26ب' },
  { unitId: '5', lessonId: '5-4', title: 'الاتزان في تفاعلات الغازات وثابت الاتزان (Kp)', bookPage: 'ص 163', haqibaPage: 49, examA: '30أ، 30ب', examB: '27، 30أ، 30ب', examC: '30أ، 30ب', examD: '25، 30أ، 30ب' },
  { unitId: '5', lessonId: '5-5', title: 'الاتزان والصناعات الكيميائية', bookPage: 'ص 168', haqibaPage: 50, examA: '29', examB: '28', examC: '27', examD: '29' },
];

export interface PeriodicElement {
  z: number;
  symbol: string;
  mass: string;
  nameAr: string;
  period: number; // 1..7 (main) or 8=lanthanide, 9=actinide for layout row
  col: number; // 1..18
  block: 's' | 'p' | 'd' | 'f';
}

// Atomic numbers, symbols, and Ar values matching the official Exam Periodic Table (p_071.png)
export const PERIODIC_TABLE: PeriodicElement[] = [
  // Period 1
  { z: 1, symbol: 'H', mass: '1.0', nameAr: 'هيدروجين', period: 1, col: 1, block: 's' },
  { z: 2, symbol: 'He', mass: '4.0', nameAr: 'هيليوم', period: 1, col: 18, block: 's' },
  // Period 2
  { z: 3, symbol: 'Li', mass: '6.9', nameAr: 'ليثيوم', period: 2, col: 1, block: 's' },
  { z: 4, symbol: 'Be', mass: '9.0', nameAr: 'بيريليوم', period: 2, col: 2, block: 's' },
  { z: 5, symbol: 'B', mass: '10.8', nameAr: 'بورون', period: 2, col: 13, block: 'p' },
  { z: 6, symbol: 'C', mass: '12.0', nameAr: 'كربون', period: 2, col: 14, block: 'p' },
  { z: 7, symbol: 'N', mass: '14.0', nameAr: 'نيتروجين', period: 2, col: 15, block: 'p' },
  { z: 8, symbol: 'O', mass: '16.0', nameAr: 'أكسجين', period: 2, col: 16, block: 'p' },
  { z: 9, symbol: 'F', mass: '19.0', nameAr: 'فلور', period: 2, col: 17, block: 'p' },
  { z: 10, symbol: 'Ne', mass: '20.2', nameAr: 'نيون', period: 2, col: 18, block: 'p' },
  // Period 3
  { z: 11, symbol: 'Na', mass: '23.0', nameAr: 'صوديوم', period: 3, col: 1, block: 's' },
  { z: 12, symbol: 'Mg', mass: '24.3', nameAr: 'ماغنيسيوم', period: 3, col: 2, block: 's' },
  { z: 13, symbol: 'Al', mass: '27.0', nameAr: 'ألومنيوم', period: 3, col: 13, block: 'p' },
  { z: 14, symbol: 'Si', mass: '28.1', nameAr: 'سيليكون', period: 3, col: 14, block: 'p' },
  { z: 15, symbol: 'P', mass: '31.0', nameAr: 'فسفور', period: 3, col: 15, block: 'p' },
  { z: 16, symbol: 'S', mass: '32.1', nameAr: 'كبريت', period: 3, col: 16, block: 'p' },
  { z: 17, symbol: 'Cl', mass: '35.5', nameAr: 'كلور', period: 3, col: 17, block: 'p' },
  { z: 18, symbol: 'Ar', mass: '39.9', nameAr: 'أرغون', period: 3, col: 18, block: 'p' },
  // Period 4
  { z: 19, symbol: 'K', mass: '39.1', nameAr: 'بوتاسيوم', period: 4, col: 1, block: 's' },
  { z: 20, symbol: 'Ca', mass: '40.1', nameAr: 'كالسيوم', period: 4, col: 2, block: 's' },
  { z: 21, symbol: 'Sc', mass: '45.0', nameAr: 'سكانديوم', period: 4, col: 3, block: 'd' },
  { z: 22, symbol: 'Ti', mass: '47.9', nameAr: 'تيتانيوم', period: 4, col: 4, block: 'd' },
  { z: 23, symbol: 'V', mass: '50.9', nameAr: 'فاناديوم', period: 4, col: 5, block: 'd' },
  { z: 24, symbol: 'Cr', mass: '52.0', nameAr: 'كروم', period: 4, col: 6, block: 'd' },
  { z: 25, symbol: 'Mn', mass: '54.9', nameAr: 'منجنيز', period: 4, col: 7, block: 'd' },
  { z: 26, symbol: 'Fe', mass: '55.8', nameAr: 'حديد', period: 4, col: 8, block: 'd' },
  { z: 27, symbol: 'Co', mass: '58.9', nameAr: 'كوبالت', period: 4, col: 9, block: 'd' },
  { z: 28, symbol: 'Ni', mass: '58.7', nameAr: 'نيكل', period: 4, col: 10, block: 'd' },
  { z: 29, symbol: 'Cu', mass: '63.5', nameAr: 'نحاس', period: 4, col: 11, block: 'd' },
  { z: 30, symbol: 'Zn', mass: '65.4', nameAr: 'خارصين', period: 4, col: 12, block: 'd' },
  { z: 31, symbol: 'Ga', mass: '69.7', nameAr: 'غاليوم', period: 4, col: 13, block: 'p' },
  { z: 32, symbol: 'Ge', mass: '72.6', nameAr: 'جرمانيوم', period: 4, col: 14, block: 'p' },
  { z: 33, symbol: 'As', mass: '74.9', nameAr: 'زرنيخ', period: 4, col: 15, block: 'p' },
  { z: 34, symbol: 'Se', mass: '79.0', nameAr: 'سيلينيوم', period: 4, col: 16, block: 'p' },
  { z: 35, symbol: 'Br', mass: '79.9', nameAr: 'بروم', period: 4, col: 17, block: 'p' },
  { z: 36, symbol: 'Kr', mass: '83.8', nameAr: 'كريبتون', period: 4, col: 18, block: 'p' },
  // Period 5
  { z: 37, symbol: 'Rb', mass: '85.5', nameAr: 'روبيديوم', period: 5, col: 1, block: 's' },
  { z: 38, symbol: 'Sr', mass: '87.6', nameAr: 'سترونشيوم', period: 5, col: 2, block: 's' },
  { z: 39, symbol: 'Y', mass: '88.9', nameAr: 'إتريوم', period: 5, col: 3, block: 'd' },
  { z: 40, symbol: 'Zr', mass: '91.2', nameAr: 'زركونيوم', period: 5, col: 4, block: 'd' },
  { z: 41, symbol: 'Nb', mass: '92.9', nameAr: 'نيوبيوم', period: 5, col: 5, block: 'd' },
  { z: 42, symbol: 'Mo', mass: '96.0', nameAr: 'موليبدنوم', period: 5, col: 6, block: 'd' },
  { z: 43, symbol: 'Tc', mass: '[98]', nameAr: 'تكنيشيوم', period: 5, col: 7, block: 'd' },
  { z: 44, symbol: 'Ru', mass: '101.1', nameAr: 'روثينيوم', period: 5, col: 8, block: 'd' },
  { z: 45, symbol: 'Rh', mass: '102.9', nameAr: 'روديوم', period: 5, col: 9, block: 'd' },
  { z: 46, symbol: 'Pd', mass: '106.4', nameAr: 'بالاديوم', period: 5, col: 10, block: 'd' },
  { z: 47, symbol: 'Ag', mass: '107.9', nameAr: 'فضة', period: 5, col: 11, block: 'd' },
  { z: 48, symbol: 'Cd', mass: '112.4', nameAr: 'كادميوم', period: 5, col: 12, block: 'd' },
  { z: 49, symbol: 'In', mass: '114.8', nameAr: 'إنديوم', period: 5, col: 13, block: 'p' },
  { z: 50, symbol: 'Sn', mass: '118.7', nameAr: 'قصدير', period: 5, col: 14, block: 'p' },
  { z: 51, symbol: 'Sb', mass: '121.8', nameAr: 'أنتيمون', period: 5, col: 15, block: 'p' },
  { z: 52, symbol: 'Te', mass: '127.6', nameAr: 'تيلوريوم', period: 5, col: 16, block: 'p' },
  { z: 53, symbol: 'I', mass: '126.9', nameAr: 'يود', period: 5, col: 17, block: 'p' },
  { z: 54, symbol: 'Xe', mass: '131.3', nameAr: 'زينون', period: 5, col: 18, block: 'p' },
  // Period 6
  { z: 55, symbol: 'Cs', mass: '132.9', nameAr: 'سيزيوم', period: 6, col: 1, block: 's' },
  { z: 56, symbol: 'Ba', mass: '137.3', nameAr: 'باريوم', period: 6, col: 2, block: 's' },
  { z: 72, symbol: 'Hf', mass: '178.5', nameAr: 'هافنيوم', period: 6, col: 4, block: 'd' },
  { z: 73, symbol: 'Ta', mass: '180.9', nameAr: 'تانتالوم', period: 6, col: 5, block: 'd' },
  { z: 74, symbol: 'W', mass: '183.8', nameAr: 'تنجستن', period: 6, col: 6, block: 'd' },
  { z: 75, symbol: 'Re', mass: '186.2', nameAr: 'رينيوم', period: 6, col: 7, block: 'd' },
  { z: 76, symbol: 'Os', mass: '190.2', nameAr: 'أوزميوم', period: 6, col: 8, block: 'd' },
  { z: 77, symbol: 'Ir', mass: '192.2', nameAr: 'إريديوم', period: 6, col: 9, block: 'd' },
  { z: 78, symbol: 'Pt', mass: '195.1', nameAr: 'بلاتين', period: 6, col: 10, block: 'd' },
  { z: 79, symbol: 'Au', mass: '197.0', nameAr: 'ذهب', period: 6, col: 11, block: 'd' },
  { z: 80, symbol: 'Hg', mass: '200.6', nameAr: 'زئبق', period: 6, col: 12, block: 'd' },
  { z: 81, symbol: 'Tl', mass: '204.4', nameAr: 'ثاليوم', period: 6, col: 13, block: 'p' },
  { z: 82, symbol: 'Pb', mass: '207.2', nameAr: 'رصاص', period: 6, col: 14, block: 'p' },
  { z: 83, symbol: 'Bi', mass: '209.0', nameAr: 'بزموت', period: 6, col: 15, block: 'p' },
  { z: 84, symbol: 'Po', mass: '[210]', nameAr: 'بولونيوم', period: 6, col: 16, block: 'p' },
  { z: 85, symbol: 'At', mass: '[210]', nameAr: 'أستاتين', period: 6, col: 17, block: 'p' },
  { z: 86, symbol: 'Rn', mass: '[222]', nameAr: 'رادون', period: 6, col: 18, block: 'p' },
  // Period 7
  { z: 87, symbol: 'Fr', mass: '[223]', nameAr: 'فرانسيوم', period: 7, col: 1, block: 's' },
  { z: 88, symbol: 'Ra', mass: '[226]', nameAr: 'راديوم', period: 7, col: 2, block: 's' },
  { z: 104, symbol: 'Rf', mass: '[267]', nameAr: 'رذرفورديوم', period: 7, col: 4, block: 'd' },
  { z: 105, symbol: 'Db', mass: '[268]', nameAr: 'دوبنيوم', period: 7, col: 5, block: 'd' },
  { z: 106, symbol: 'Sg', mass: '[269]', nameAr: 'سيبورجيوم', period: 7, col: 6, block: 'd' },
  { z: 107, symbol: 'Bh', mass: '[270]', nameAr: 'بوريوم', period: 7, col: 7, block: 'd' },
  { z: 108, symbol: 'Hs', mass: '[269]', nameAr: 'هاسيوم', period: 7, col: 8, block: 'd' },
  { z: 109, symbol: 'Mt', mass: '[278]', nameAr: 'مايتنريوم', period: 7, col: 9, block: 'd' },
  { z: 110, symbol: 'Ds', mass: '[281]', nameAr: 'دارمشتاتيوم', period: 7, col: 10, block: 'd' },
  { z: 111, symbol: 'Rg', mass: '[281]', nameAr: 'رونتجينيوم', period: 7, col: 11, block: 'd' },
  { z: 112, symbol: 'Cn', mass: '[285]', nameAr: 'كوبرنيسيوم', period: 7, col: 12, block: 'd' },
  { z: 113, symbol: 'Nh', mass: '[286]', nameAr: 'نيهونيوم', period: 7, col: 13, block: 'p' },
  { z: 114, symbol: 'Fl', mass: '[289]', nameAr: 'فليروفيوم', period: 7, col: 14, block: 'p' },
  { z: 115, symbol: 'Mc', mass: '[288]', nameAr: 'موسكوفيوم', period: 7, col: 15, block: 'p' },
  { z: 116, symbol: 'Lv', mass: '[293]', nameAr: 'ليفرموريوم', period: 7, col: 16, block: 'p' },
  { z: 117, symbol: 'Ts', mass: '[294]', nameAr: 'تينيسين', period: 7, col: 17, block: 'p' },
  { z: 118, symbol: 'Og', mass: '[294]', nameAr: 'أوغانيسون', period: 7, col: 18, block: 'p' },
  // Lanthanides (57-71)
  { z: 57, symbol: 'La', mass: '138.9', nameAr: 'لانثانوم', period: 8, col: 4, block: 'f' },
  { z: 58, symbol: 'Ce', mass: '140.1', nameAr: 'سيريوم', period: 8, col: 5, block: 'f' },
  { z: 59, symbol: 'Pr', mass: '140.9', nameAr: 'براسيوديميوم', period: 8, col: 6, block: 'f' },
  { z: 60, symbol: 'Nd', mass: '144.2', nameAr: 'نيوديميوم', period: 8, col: 7, block: 'f' },
  { z: 61, symbol: 'Pm', mass: '[145]', nameAr: 'بروميثيوم', period: 8, col: 8, block: 'f' },
  { z: 62, symbol: 'Sm', mass: '150.4', nameAr: 'ساماريوم', period: 8, col: 9, block: 'f' },
  { z: 63, symbol: 'Eu', mass: '152.0', nameAr: 'يوروبيوم', period: 8, col: 10, block: 'f' },
  { z: 64, symbol: 'Gd', mass: '157.3', nameAr: 'جادولينيوم', period: 8, col: 11, block: 'f' },
  { z: 65, symbol: 'Tb', mass: '158.9', nameAr: 'تيربيوم', period: 8, col: 12, block: 'f' },
  { z: 66, symbol: 'Dy', mass: '162.5', nameAr: 'ديسبروسيوم', period: 8, col: 13, block: 'f' },
  { z: 67, symbol: 'Ho', mass: '164.9', nameAr: 'هولميوم', period: 8, col: 14, block: 'f' },
  { z: 68, symbol: 'Er', mass: '167.3', nameAr: 'إربيوم', period: 8, col: 15, block: 'f' },
  { z: 69, symbol: 'Tm', mass: '168.9', nameAr: 'ثوليوم', period: 8, col: 16, block: 'f' },
  { z: 70, symbol: 'Yb', mass: '173.1', nameAr: 'إتربيوم', period: 8, col: 17, block: 'f' },
  { z: 71, symbol: 'Lu', mass: '175.0', nameAr: 'لوتيتيوم', period: 8, col: 18, block: 'f' },
  // Actinides (89-103)
  { z: 89, symbol: 'Ac', mass: '[227]', nameAr: 'أكتينيوم', period: 9, col: 4, block: 'f' },
  { z: 90, symbol: 'Th', mass: '232.0', nameAr: 'ثوريوم', period: 9, col: 5, block: 'f' },
  { z: 91, symbol: 'Pa', mass: '231.0', nameAr: 'بروتكتينيوم', period: 9, col: 6, block: 'f' },
  { z: 92, symbol: 'U', mass: '238.0', nameAr: 'يورانيوم', period: 9, col: 7, block: 'f' },
  { z: 93, symbol: 'Np', mass: '[237]', nameAr: 'نبتونيوم', period: 9, col: 8, block: 'f' },
  { z: 94, symbol: 'Pu', mass: '[244]', nameAr: 'بلوتونيوم', period: 9, col: 9, block: 'f' },
  { z: 95, symbol: 'Am', mass: '[243]', nameAr: 'أمريكيوم', period: 9, col: 10, block: 'f' },
  { z: 96, symbol: 'Cm', mass: '[247]', nameAr: 'كوريوم', period: 9, col: 11, block: 'f' },
  { z: 97, symbol: 'Bk', mass: '[247]', nameAr: 'بركيليوم', period: 9, col: 12, block: 'f' },
  { z: 98, symbol: 'Cf', mass: '[251]', nameAr: 'كاليفورنيوم', period: 9, col: 13, block: 'f' },
  { z: 99, symbol: 'Es', mass: '[252]', nameAr: 'أينشتاينيوم', period: 9, col: 14, block: 'f' },
  { z: 100, symbol: 'Fm', mass: '[257]', nameAr: 'فيرميوم', period: 9, col: 15, block: 'f' },
  { z: 101, symbol: 'Md', mass: '[258]', nameAr: 'مندليفيوم', period: 9, col: 16, block: 'f' },
  { z: 102, symbol: 'No', mass: '[259]', nameAr: 'نوبليوم', period: 9, col: 17, block: 'f' },
  { z: 103, symbol: 'Lr', mass: '[262]', nameAr: 'لورنسيوم', period: 9, col: 18, block: 'f' },
];
