import type { BoutScore } from '@/lib/boutScores';

import type { Assignment, ConditionType, RehabSession } from './patient';

export interface TherapistProfile {
  fullName: string;
  avatarUrl: string | null;
}

export interface TherapistPatient {
  id: string;
  patientCode: string;
  fullName: string;
  conditionType: ConditionType;
}

export interface TherapistAssignment extends Assignment {
  isActive: boolean;
  prescribedByMe: boolean;
}

export interface TherapistSession extends RehabSession {
  patientId: string;
  patientName: string | null;
  boutScores?: Record<string, BoutScore[]>;
  boutScoresUnavailable?: boolean;
}

export interface TherapistNote {
  id: string;
  patientId: string;
  sessionId: string | null;
  note: string;
  createdAt: string;
  updatedAt: string;
  isMine: boolean;
}

export interface TherapistPatientDetail {
  patient: TherapistPatient;
  assignments: TherapistAssignment[];
  sessions: TherapistSession[];
}

export interface TherapistDashboard {
  patients: TherapistPatient[];
  sessions: TherapistSession[];
  patientsWithoutPlan: TherapistPatient[];
}
