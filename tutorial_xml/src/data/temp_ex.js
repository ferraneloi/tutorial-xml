export const ALL_EXERCISES: Exercise[] = [
  ...ch1, ...ch2, ...ch3, ...ch4, ...ch5, ...ch6,
];

export function getExercisesByChapter(chapterId: string): Exercise[] {
  return ALL_EXERCISES.filter((e) => e.chapterId === chapterId);
}

export function getExercise(id: string): Exercise | undefined {
  return ALL_EXERCISES.find((e) => e.id === id);
}

export function getNextExercise(id: string): Exercise | undefined {
  const idx = ALL_EXERCISES.findIndex((e) => e.id === id);
  return idx >= 0 && idx < ALL_EXERCISES.length - 1 ? ALL_EXERCISES[idx + 1] : undefined;
}
