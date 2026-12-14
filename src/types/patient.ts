import type { BoutScore } from '@/lib/boutScores';

export type ConditionType = 'lower_back_pain' | 'stroke' | 'parkinsons';

export type RehabSessionStatus = 'pending' | 'active' | 'completed' | 'cancelled';
export type SessionExerciseStatus = 'pending' | 'active' | 'completed' | 'skipped';
export type FeedbackSeverity = 'positive' | 'info' | 'warning';

export interface PatientProfile {
  fullName: string;
  avatarUrl: string | null;
  patientCode: string;
  conditionType: ConditionType;
}

export interface ActiveTherapist {
  id: string;
  fullName: string;
}

export interface Exercise {
  code: string;
  name: string;
  description: string;
  instructions: string;
  category: string;
}

export interface Assignment {
  id: string;
  sets: number;
  repetitions: number;
  restSeconds: number;
  therapistInstructions: string | null;
  assignedAt: string;
  exercise: Exercise | null;
}

export interface Score {
  poScore: number;
  cfScore: number;
  totalScore: number;
  createdAt: string;
}

export interface Feedback {
  id: string;
  severity: FeedbackSeverity;
  message: string;
  createdAt: string;
}

export interface SessionExercise {
  id: string;
  sequenceNumber: number;
  exerciseName: string | null;
  exerciseCode: string | null;
  prescribedSets: number;
  prescribedRepetitions: number;
  prescribedInstructions: string | null;
  setsCompleted: number;
  repetitionsCompleted: number;
  status: SessionExerciseStatus;
  startedAt: string | null;
  completedAt: string | null;
  score: Score | null;
  feedback: Feedback[];
}

export interface RehabSession {
  id: string;
  status: RehabSessionStatus;
  createdAt: string;
  startedAt: string | null;
  completedAt: string | null;
  exercises: SessionExercise[];
  boutScores?: Record<string, BoutScore[]>;
  energy?: SessionEnergy | null;
}

export interface SessionEnergy {
  durationS: number;
  totalWh: number;
  motorsWh: number | null;
  jetsonWh: number | null;
  motorsBatteryStart: number | null;
  motorsBatteryEnd: number | null;
  jetsonBatteryStart: number | null;
  jetsonBatteryEnd: number | null;
  estimate: boolean;
}

export interface ProgressSummary {
  completedSessions: number;
  completedExercises: number;
  latestTotalScore: number | null;
  averageTotalScore: number | null;
  recentScores: { date: string; exerciseName: string; totalScore: number }[];
  recentFeedback: (Feedback & { exerciseName: string | null })[];
}
