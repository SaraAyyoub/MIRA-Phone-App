export interface BoutScore {
  sessionExerciseId: string;
  setNumber: number;
  boutNumber: number;
  scored: boolean;
  po: number | null;
  cf: number | null;
  ts: number | null;
  model: 'kimore' | 'mira15' | null;
  lowConfidence: boolean;
  reason: string | null;
  detectedExercise: string | null;
}

export const AI_ESTIMATE = 'AI estimate';
export const LOW_CONFIDENCE = 'Low confidence';
const NOTE_MIRA15 =
  'AI estimate per 5 repetitions: a total score out of 50, with PO (out of 15) and CF (out of 35) as less reliable sub-scores. PO is not shown for the squat. "Low confidence" marks a rough estimate '
  + '(for example the patient was only partly in view). Its accuracy has not been evaluated yet. Not a clinical assessment.';
const NOTE_KIMORE =
  'Scores with PO and CF come from the earlier KIMORE-trained models (typical error about 5 points out of 50).';

export function boutScoreNote(scores: BoutScore[]): string {
  return scores.some((s) => s.scored && s.model === 'kimore') ? `${NOTE_MIRA15} ${NOTE_KIMORE}` : NOTE_MIRA15;
}

export const EXERCISE_NAMES: Record<string, string> = {
  E1: 'Arm Lift',
  E2: 'Lateral Trunk Tilt',
  E3: 'Trunk Rotation',
  E4: 'Pelvic Rotation',
  E5: 'Squat',
};

export const NOT_SCORED_LABELS: Record<string, string> = {
  too_short: 'too short',
  too_long: 'too long',
  not_visible: 'patient not visible enough',
  two_people: 'more than one person in view',
  different_exercise: 'looked like a different exercise',
  unavailable: 'scoring unavailable',
};

const one = (n: number) => n.toFixed(1);

function notScoredText(s: BoutScore): string {
  if (s.reason === 'different_exercise' && s.detectedExercise && EXERCISE_NAMES[s.detectedExercise]) {
    return `looked like ${EXERCISE_NAMES[s.detectedExercise]}`;
  }
  return NOT_SCORED_LABELS[s.reason ?? ''] ?? 'unknown reason';
}

const isScored = (s: BoutScore) => s.scored && s.ts !== null;

export function formatBoutScore(s: BoutScore): string {
  const first = (s.boutNumber - 1) * 5 + 1;
  const label = `Bout ${s.boutNumber} (reps ${first}–${first + 4})`;
  if (isScored(s)) {
    const parts = `${s.po !== null ? ` · PO ${one(s.po)}` : ''}${s.cf !== null ? ` · CF ${one(s.cf)}` : ''}`;
    const as = s.detectedExercise && EXERCISE_NAMES[s.detectedExercise] ? ` · scored as ${EXERCISE_NAMES[s.detectedExercise]}` : '';
    return `${label}${parts} · TS ${one(s.ts as number)} / 50${as}`;
  }
  return `${label} · Not scored: ${notScoredText(s)}`;
}

export interface Average {
  ts: number;
  bouts: number;
  lowConfidence: number;
  po: number | null;
  cf: number | null;
}

const mean = (values: number[]) => Math.round((values.reduce((a, b) => a + b, 0) / values.length) * 10) / 10;

export function averageOf(scores: BoutScore[]): Average | null {
  const scored = scores.filter(isScored);
  if (scored.length === 0) return null;
  const withPo = scored.every((s) => s.po !== null);
  const withCf = scored.every((s) => s.cf !== null);
  return {
    ts: mean(scored.map((s) => s.ts as number)),
    bouts: scored.length,
    lowConfidence: scored.filter((s) => s.lowConfidence).length,
    po: withPo ? mean(scored.map((s) => s.po as number)) : null,
    cf: withCf ? mean(scored.map((s) => s.cf as number)) : null,
  };
}

export function formatAverage(prefix: string, avg: Average): string {
  const low = avg.lowConfidence > 0 ? `, ${avg.lowConfidence} low confidence` : '';
  const parts = `${avg.po !== null ? ` · PO ${one(avg.po)}` : ''}${avg.cf !== null ? ` · CF ${one(avg.cf)}` : ''}`;
  return `${prefix} (${avg.bouts} scored ${avg.bouts === 1 ? 'bout' : 'bouts'}${low})${parts} · TS ${one(avg.ts)} / 50`;
}

export function bySet(scores: BoutScore[]): { setNumber: number; bouts: BoutScore[]; average: Average | null }[] {
  const sets = new Map<number, BoutScore[]>();
  for (const s of [...scores].sort((a, b) => a.setNumber - b.setNumber || a.boutNumber - b.boutNumber)) {
    sets.set(s.setNumber, [...(sets.get(s.setNumber) ?? []), s]);
  }
  return [...sets].map(([setNumber, bouts]) => ({ setNumber, bouts, average: averageOf(bouts) }));
}

export function parseBoutScore(row: Record<string, unknown>): BoutScore | null {
  const num = (v: unknown) => (typeof v === 'number' ? v : typeof v === 'string' && v.trim() !== '' ? Number(v) : null);
  if (typeof row.session_exercise_id !== 'string' || typeof row.set_number !== 'number'
    || typeof row.bout_number !== 'number' || typeof row.scored !== 'boolean') {
    return null;
  }
  const po = num(row.po_score);
  const cf = num(row.cf_score);
  const model = row.model_kind === 'kimore' || row.model_kind === 'mira15'
    ? row.model_kind
    : row.scored && po !== null && cf !== null ? 'kimore' : null;
  return {
    sessionExerciseId: row.session_exercise_id,
    setNumber: row.set_number,
    boutNumber: row.bout_number,
    scored: row.scored,
    po,
    cf,
    ts: num(row.total_score),
    model: row.scored ? model : null,
    lowConfidence: row.scored === true && row.low_confidence === true,
    reason: typeof row.not_scored_reason === 'string' ? row.not_scored_reason : null,
    detectedExercise: typeof row.detected_exercise === 'string' ? row.detected_exercise : null,
  };
}

export const BOUT_SCORES_UNAVAILABLE =
  'AI scores unavailable right now. The session and its exercises are shown without them.';

export const BOUT_SCORE_COLUMNS =
  'session_exercise_id, set_number, bout_number, scored, po_score, cf_score, total_score, model_kind, low_confidence, not_scored_reason, detected_exercise';
export const BOUT_SCORE_COLUMNS_BEFORE_MIRA15 =
  'session_exercise_id, set_number, bout_number, scored, po_score, cf_score, total_score, not_scored_reason, detected_exercise';

export function isMissingColumn(error: unknown): boolean {
  return typeof error === 'object' && error !== null && (error as { code?: unknown }).code === '42703';
}

export function groupBoutScores(result: { data: unknown; error: unknown }): Record<string, BoutScore[]> | null {
  if (result.error || !Array.isArray(result.data)) return null;
  const byExercise: Record<string, BoutScore[]> = {};
  for (const row of result.data) {
    if (typeof row !== 'object' || row === null || Array.isArray(row)) continue;
    const score = parseBoutScore(row as Record<string, unknown>);
    if (score) (byExercise[score.sessionExerciseId] ??= []).push(score);
  }
  return byExercise;
}

export const MULTIPLES_OF_FIVE_HINT =
  "Tip: use multiples of 5. Every 5 repetitions are scored together; leftover repetitions aren't scored.";
