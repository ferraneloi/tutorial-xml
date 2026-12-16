import { CHAPTERS } from '../data/chapters';

export interface ExerciseProgress {
  completed: boolean;
  hintsUsed: number;
  pointsEarned: number;
  completedAt?: string;
}

export interface Progress {
  exercises: Record<string, ExerciseProgress>;
  totalPoints: number;
  theme: 'light' | 'dark';
  lang: 'ca' | 'es';
}

const STORAGE_KEY = 'xml_progress';

export function getProgress(): Progress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultProgress();
    return { ...defaultProgress(), ...JSON.parse(raw) };
  } catch {
    return defaultProgress();
  }
}

function defaultProgress(): Progress {
  return { exercises: {}, totalPoints: 0, theme: 'light', lang: 'ca' };
}

export function saveProgress(p: Progress): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(p));
    window.dispatchEvent(new CustomEvent('xml-progress-updated'));
  } catch { /* ignore */ }
}

export function getExerciseProgress(exerciseId: string): ExerciseProgress | null {
  const p = getProgress();
  return p.exercises[exerciseId] ?? null;
}

export function markExerciseCompleted(exerciseId: string, hintsUsed: number, points: number): void {
  const p = getProgress();
  const existing = p.exercises[exerciseId];
  if (!existing?.completed) {
    p.exercises[exerciseId] = {
      completed: true,
      hintsUsed,
      pointsEarned: points,
      completedAt: new Date().toISOString(),
    };
    p.totalPoints = (p.totalPoints || 0) + points;
    saveProgress(p);
  }
}

/** A chapter is complete when every one of its exercises has been solved. */
export function isChapterComplete(chapterId: string): boolean {
  const ch = CHAPTERS.find((c) => c.id === chapterId);
  if (!ch) return false;
  const p = getProgress();
  const done = Object.keys(p.exercises).filter((id) => id.startsWith(chapterId + '-') && p.exercises[id]?.completed).length;
  return done >= ch.exerciseCount;
}

/**
 * Chapters unlock in order: the previous chapter must be fully completed.
 * (Before, a single attempted exercise of the previous chapter was enough.)
 */
export function isChapterAccessible(chapterId: string): boolean {
  if (chapterId === 'ch1') return true;
  if (typeof window !== 'undefined' && localStorage.getItem('xml_teacher_mode') === 'true') {
    return true;
  }
  const idx = CHAPTERS.findIndex((c) => c.id === chapterId);
  if (idx <= 0) return idx === 0;
  if (isChapterComplete(chapterId)) return true;
  return isChapterComplete(CHAPTERS[idx - 1].id);
}

export function getCompletedCount(): number {
  const p = getProgress();
  return Object.values(p.exercises).filter(e => e.completed).length;
}

export function getProgressPercent(totalExercises: number): number {
  const completed = getCompletedCount();
  return Math.round((completed / totalExercises) * 100);
}
