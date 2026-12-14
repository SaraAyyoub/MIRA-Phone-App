import type { ConditionType } from './patient';

export type ActionResult<T> =
  | { ok: true; data: T }
  | { ok: false; message: string; code: string | null };

export interface ExerciseOption {
  id: string;
  code: string;
  name: string;
  description: string;
}

export interface CreatePatientRequest {
  fullName: string;
  email: string;
  conditionType: ConditionType;
}

export interface CreatePatientResponse {
  patientCode: string;
  temporaryPassword: string;
  temporaryPasswordValidHours: number;
  verificationEmailSent: boolean;
}

export interface PrescriptionValues {
  sets: number;
  repetitions: number;
  restSeconds: number;
  instructions: string | null;
}

export interface CreatePrescriptionRequest extends PrescriptionValues {
  patientId: string;
  exerciseId: string;
}

export interface CreatePairingRequest {
  sessionId: string;
}

export interface CreatePairingResponse {
  code: string;
  expiresInSeconds: number;
}

export interface CancelSessionRequest {
  sessionId: string;
}

export interface CancelSessionResponse {
  cancelled: boolean;
  sessionId: string;
  status: 'cancelled';
  reason: 'already_cancelled' | null;
}

export interface StartSessionResponse {
  created: boolean;
  sessionId: string;
  status: 'pending' | 'active';
  exerciseCount: number | null;
}

export interface RemovePatientRequest {
  patientId: string;
}

export interface RemovePatientResponse {
  removed: boolean;
}
