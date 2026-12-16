/**
 * Adapter between the common BaseLayout and this course's storage
 * (language, theme, progress, student name and teacher mode).
 */
import { CHAPTERS } from '../data/chapters';
import { getProgress, saveProgress, getCompletedCount, isChapterComplete } from './progress';

export type Lang = 'ca' | 'es';
export const LANG_STORAGE = 'xml_lang';
export const THEME_STORAGE = { key: 'xml_progress', field: 'theme' as string | null };
export const PROGRESS_EVENTS = ['xml-progress-updated'];
const TEACHER_KEY = 'xml_teacher_mode';
const STUDENT_KEY = 'xml_student_name';
const TEACHER_PASSWORD = 'xaxi123';
/** Vercel function (api/teacher-pass.js) that returns the current remote password. */
const REMOTE_PASS_URL = '/api/teacher-pass';

export function readLang(): Lang {
  try {
    const v = localStorage.getItem(LANG_STORAGE);
    if (v === 'ca' || v === 'es') return v;
  } catch { /* ignore */ }
  return 'ca'; // default language of the courses
}
export function writeLang(lang: Lang) {
  try {
    localStorage.setItem(LANG_STORAGE, lang);
    const p = getProgress();
    p.lang = lang;
    saveProgress(p);
  } catch { /* ignore */ }
}
export function writeTheme(theme: 'light' | 'dark') {
  const p = getProgress();
  p.theme = theme;
  saveProgress(p);
}

export function getStats() {
  const p = getProgress();
  return {
    points: p.totalPoints || 0,
    exDone: getCompletedCount(),
    exTotal: CHAPTERS.reduce((n, c) => n + c.exerciseCount, 0),
    chDone: CHAPTERS.filter((c) => isChapterComplete(c.id)).length,
    chTotal: CHAPTERS.length,
  };
}

export function isTeacher(): boolean {
  try { return localStorage.getItem(TEACHER_KEY) === 'true'; } catch { return false; }
}
export function setTeacher(on: boolean) {
  try { on ? localStorage.setItem(TEACHER_KEY, 'true') : localStorage.removeItem(TEACHER_KEY); } catch { /* ignore */ }
}
export async function checkTeacherPassword(pwd: string): Promise<boolean> {
  if (pwd === TEACHER_PASSWORD) return true;
  try {
    const res = await fetch(REMOTE_PASS_URL, { cache: 'no-store' });
    if (!res.ok) return false;
    const remote = (await res.text()).trim();
    return remote.length > 0 && pwd === remote;
  } catch {
    return false;
  }
}

export function getStudent(): string {
  try { return localStorage.getItem(STUDENT_KEY) || ''; } catch { return ''; }
}
export function setStudent(name: string) {
  try { name.trim() ? localStorage.setItem(STUDENT_KEY, name.trim()) : localStorage.removeItem(STUDENT_KEY); } catch { /* ignore */ }
}
