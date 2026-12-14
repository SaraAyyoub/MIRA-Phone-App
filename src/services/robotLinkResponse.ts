const MIRA_QR = /^MIRA-PAIR:1:[A-Za-z0-9_-]{43}$/;

export function isMiraLinkQr(value: unknown): value is string {
  return typeof value === 'string' && MIRA_QR.test(value);
}

function record(data: unknown, what: string): Record<string, unknown> {
  if (typeof data !== 'object' || data === null || Array.isArray(data)) throw new Error(`Invalid ${what}`);
  return data as Record<string, unknown>;
}

export interface RobotLink {
  linked: boolean;
}

export function parseRobotLink(data: unknown): RobotLink {
  if (data === null || data === undefined) return { linked: false };
  const value = record(data, 'robot link');
  if (typeof value.linked !== 'boolean') throw new Error('Invalid robot link');
  return { linked: value.linked };
}

export interface LinkPreview {
  alreadyLinked: boolean;
  moving: boolean;
}

export function parseLinkPreview(data: unknown): LinkPreview {
  const value = record(data, 'link preview');
  if (typeof value.device_name !== 'string') throw new Error('Invalid link preview');
  return { alreadyLinked: value.already_linked === true, moving: value.moving === true };
}

export interface LinkClaim {
  moved: boolean;
}

export function parseLinkClaim(data: unknown): LinkClaim {
  const value = record(data, 'link result');
  if (value.linked !== true) throw new Error('Invalid link result');
  return { moved: value.moved === true };
}

export function parseUnlink(data: unknown): true {
  if (record(data, 'unlink result').unlinked !== true) throw new Error('Invalid unlink result');
  return true;
}
