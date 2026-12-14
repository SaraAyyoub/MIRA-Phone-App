import { asRecord, reqOneOf, reqString } from '@/lib/parse';
import type {
  ActionResult,
  CancelSessionRequest,
  CancelSessionResponse,
  CreatePairingRequest,
  CreatePairingResponse,
  StartSessionResponse,
} from '@/types/actions';

import { invokeEdgeFunction } from './edge';
import { parseCreatePairing } from './pairingResponse';

function parseStartSession(data: unknown): StartSessionResponse {
  const record = asRecord(data);
  return {
    created: record.created === true,
    sessionId: reqString(record, 'session_id'),
    status: reqOneOf(record, 'status', ['pending', 'active'] as const),
    exerciseCount: typeof record.exercise_count === 'number' ? record.exercise_count : null,
  };
}

function parseCancelSession(data: unknown): CancelSessionResponse {
  const record = asRecord(data);
  return {
    cancelled: record.cancelled === true,
    sessionId: reqString(record, 'session_id'),
    status: reqOneOf(record, 'status', ['cancelled'] as const),
    reason: record.reason === 'already_cancelled' ? 'already_cancelled' : null,
  };
}

export function createSessionPairing(request: CreatePairingRequest): Promise<ActionResult<CreatePairingResponse>> {
  return invokeEdgeFunction('create-session-pairing', { session_id: request.sessionId }, parseCreatePairing);
}

export function cancelSession(request: CancelSessionRequest): Promise<ActionResult<CancelSessionResponse>> {
  return invokeEdgeFunction('cancel-session', { session_id: request.sessionId }, parseCancelSession);
}

export function startSession(): Promise<ActionResult<StartSessionResponse>> {
  return invokeEdgeFunction('start-session', {}, parseStartSession);
}

export function startLinkedSession(): Promise<ActionResult<StartSessionResponse>> {
  return invokeEdgeFunction('start-session', { mode: 'linked' }, parseStartSession);
}
