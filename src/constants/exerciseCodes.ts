export type ExerciseCode = 'E1' | 'E2' | 'E3' | 'E4' | 'E5';
export const EXERCISE_CODES: readonly ExerciseCode[] = ['E1', 'E2', 'E3', 'E4', 'E5'];

export interface ExerciseRef {
  code?: string | null;
  name?: string | null;
}

const CODE_BY_NAME: Record<string, ExerciseCode> = {
  'arm lift': 'E1',
  'lateral trunk tilt': 'E2',
  'side bend': 'E2',
  'trunk rotation': 'E3',
  'pelvic rotation': 'E4',
  'pelvis rotation': 'E4',
  squat: 'E5',
};

function normalizeName(value: string): string {
  return value.trim().toLowerCase().replace(/[\s_-]+/g, ' ');
}

export function resolveExerciseCode({ code, name }: ExerciseRef): ExerciseCode | null {
  const normalizedCode = code?.trim().toUpperCase();
  if (normalizedCode && (EXERCISE_CODES as readonly string[]).includes(normalizedCode)) {
    return normalizedCode as ExerciseCode;
  }
  if (!name) return null;
  const key = normalizeName(name);
  return Object.prototype.hasOwnProperty.call(CODE_BY_NAME, key) ? (CODE_BY_NAME[key] ?? null) : null;
}

export interface ExerciseVideoInfo {
  file: string;
  aspectRatio: number;
}

export const EXERCISE_VIDEO_FILES: Record<ExerciseCode, ExerciseVideoInfo | null> = {
  E1: { file: 'ex1.mp4', aspectRatio: 1 },
  E2: { file: 'ex2.mp4', aspectRatio: 1 },
  E3: { file: 'ex3.mp4', aspectRatio: 768 / 960 },
  E4: null,
  E5: { file: 'ex5.mp4', aspectRatio: 768 / 960 },
};

export function exerciseVideoInfo(ref: ExerciseRef): ExerciseVideoInfo | null {
  const code = resolveExerciseCode(ref);
  return code ? EXERCISE_VIDEO_FILES[code] : null;
}
