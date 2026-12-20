import { Course } from '../../types/mba';
import { MODULE_0_COURSES } from './module0-nivelamento';
import { MODULE_1_COURSES } from './module1-fundamentacao';
import { MODULE_2A_COURSES } from './module2a-avancado';
import { MODULE_2B_COURSES } from './module2b-avancado';
import { MODULE_3_COURSES } from './module3-solucoes';

export const COURSES: Course[] = [
  ...MODULE_0_COURSES,
  ...MODULE_1_COURSES,
  ...MODULE_2A_COURSES,
  ...MODULE_2B_COURSES,
  ...MODULE_3_COURSES,
].sort((a, b) => a.order - b.order);

export const COURSE_MAP: Record<string, Course> = Object.fromEntries(
  COURSES.map((c) => [c.id, c])
);

export const TOTAL_PROGRAM_HOURS = 450; // Carga oficial de referência ICMC-USP (20h + 210h + 100h mín. eletivas + 120h)
export const TOTAL_AVAILABLE_HOURS = COURSES.reduce((acc, c) => acc + c.hours, 0);
export const TOTAL_LESSONS = COURSES.reduce((acc, c) => acc + c.lessons.length, 0);
