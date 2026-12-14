import type { ImageSourcePropType } from 'react-native';

import {
  exerciseVideoInfo,
  resolveExerciseCode,
  type ExerciseCode,
  type ExerciseRef,
  type ExerciseVideoInfo,
} from './exerciseCodes';

export type { ExerciseRef } from './exerciseCodes';

const IMAGES_BY_CODE: Record<ExerciseCode, ImageSourcePropType> = {
  E1: require('../../assets/exercises/ex1.png'),
  E2: require('../../assets/exercises/ex2.png'),
  E3: require('../../assets/exercises/ex3.png'),
  E4: require('../../assets/exercises/ex4.png'),
  E5: require('../../assets/exercises/ex5.png'),
};

const VIDEO_ASSETS: Partial<Record<ExerciseCode, number>> = {
  E1: require('../../assets/exercises/video/ex1.mp4'),
  E2: require('../../assets/exercises/video/ex2.mp4'),
  E3: require('../../assets/exercises/video/ex3.mp4'),
  E5: require('../../assets/exercises/video/ex5.mp4'),
};

export function getExerciseImage(ref: ExerciseRef): ImageSourcePropType | null {
  const code = resolveExerciseCode(ref);
  return code ? IMAGES_BY_CODE[code] : null;
}

export interface ExerciseVideoAsset extends ExerciseVideoInfo {
  source: number;
}

export function getExerciseVideo(ref: ExerciseRef): ExerciseVideoAsset | null {
  const code = resolveExerciseCode(ref);
  const info = exerciseVideoInfo(ref);
  const source = code ? VIDEO_ASSETS[code] : undefined;
  return info && source !== undefined ? { ...info, source } : null;
}
