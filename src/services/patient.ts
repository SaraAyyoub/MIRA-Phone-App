import { BOUT_SCORE_COLUMNS, groupBoutScores } from '@/lib/boutScores';
import { asArray, asRecord, optString, reqOneOf, reqString } from '@/lib/parse';
import { supabase } from '@/lib/supabase';
import type { ActiveTherapist, Assignment, PatientProfile, RehabSession, SessionEnergy } from '@/types/patient';

import {
  ASSIGNMENT_COLUMNS,
  CONDITIONS,
  parseAssignment,
  parseSession,
  run,
  SESSION_COLUMNS,
} from './shared';

export { updateMyFullName } from './profile';

export function fetchPatientProfile(userId: string): Promise<PatientProfile> {
  return run(async () => {
    const [profileResult, patientResult] = await Promise.all([
      supabase.from('profiles').select('full_name, avatar_url').eq('id', userId).single(),
      supabase.from('patients').select('patient_code, condition_type').eq('profile_id', userId).single(),
    ]);
    if (profileResult.error) throw profileResult.error;
    if (patientResult.error) throw patientResult.error;

    const profile = asRecord(profileResult.data);
    const patient = asRecord(patientResult.data);
    return {
      fullName: reqString(profile, 'full_name'),
      avatarUrl: optString(profile, 'avatar_url'),
      patientCode: reqString(patient, 'patient_code'),
      conditionType: reqOneOf(patient, 'condition_type', CONDITIONS),
    };
  });
}

export function fetchActiveTherapists(): Promise<ActiveTherapist[]> {
  return run(async () => {
    const { data, error } = await supabase.rpc('get_my_active_therapists');
    if (error) throw error;
    return asArray(data).map((row) => {
      const record = asRecord(row);
      return { id: reqString(record, 'therapist_id'), fullName: reqString(record, 'full_name') };
    });
  });
}

export function fetchActiveAssignments(): Promise<Assignment[]> {
  return run(async () => {
    const { data, error } = await supabase
      .from('assignments')
      .select(ASSIGNMENT_COLUMNS)
      .eq('is_active', true)
      .order('assigned_at', { ascending: true });
    if (error) throw error;
    return asArray(data).map(parseAssignment);
  });
}

export function fetchAssignment(assignmentId: string): Promise<Assignment | null> {
  return run(async () => {
    const { data, error } = await supabase
      .from('assignments')
      .select(ASSIGNMENT_COLUMNS)
      .eq('id', assignmentId)
      .eq('is_active', true)
      .maybeSingle();
    if (error) throw error;
    return data ? parseAssignment(data) : null;
  });
}

export function fetchSessions(limit = 50): Promise<RehabSession[]> {
  return run(async () => {
    const { data, error } = await supabase
      .from('rehab_sessions')
      .select(SESSION_COLUMNS)
      .order('created_at', { ascending: false })
      .limit(limit);
    if (error) throw error;
    return asArray(data).map(parseSession);
  });
}

export function fetchSession(sessionId: string): Promise<RehabSession | null> {
  return run(async () => {
    const { data, error } = await supabase
      .from('rehab_sessions')
      .select(SESSION_COLUMNS)
      .eq('id', sessionId)
      .maybeSingle();
    if (error) throw error;
    if (!data) return null;
    const base = parseSession(data);
    const energy = await Promise.resolve(
      supabase.from('session_energy').select(SESSION_ENERGY_COLUMNS).eq('rehab_session_id', sessionId).maybeSingle(),
    ).then((result) => (result.error || !result.data ? null : parseSessionEnergy(result.data)), () => null);
    const session = { ...base, energy };
    if (session.exercises.length === 0) return session;
    const boutScores = await Promise.resolve(
      supabase
        .from('bout_scores')
        .select(BOUT_SCORE_COLUMNS)
        .in('session_exercise_id', session.exercises.map((exercise) => exercise.id))
        .order('set_number', { ascending: true })
        .order('bout_number', { ascending: true }),
    ).then(groupBoutScores, () => null);
    return boutScores ? { ...session, boutScores } : session;
  });
}

export const SESSION_ENERGY_COLUMNS =
  'duration_s, total_wh, motors_wh, jetson_wh, motors_battery_start, motors_battery_end, jetson_battery_start, jetson_battery_end, estimate';

export function parseSessionEnergy(row: unknown): SessionEnergy | null {
  if (typeof row !== 'object' || row === null) return null;
  const r = row as Record<string, unknown>;
  const num = (v: unknown) => {
    const n = typeof v === 'number' ? v : typeof v === 'string' && v.trim() !== '' ? Number(v) : null;
    return n !== null && Number.isFinite(n) ? n : null;
  };
  const durationS = num(r.duration_s);
  const totalWh = num(r.total_wh);
  if (durationS === null || totalWh === null) return null;
  return {
    durationS,
    totalWh,
    motorsWh: num(r.motors_wh),
    jetsonWh: num(r.jetson_wh),
    motorsBatteryStart: num(r.motors_battery_start),
    motorsBatteryEnd: num(r.motors_battery_end),
    jetsonBatteryStart: num(r.jetson_battery_start),
    jetsonBatteryEnd: num(r.jetson_battery_end),
    estimate: r.estimate !== false,
  };
}
