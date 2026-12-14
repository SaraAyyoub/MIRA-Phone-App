import { FunctionsHttpError, isAuthRetryableFetchError } from '@supabase/supabase-js';

import { supabase } from '@/lib/supabase';

export const PASSWORD_MIN_LENGTH = 10;
export const PASSWORD_MAX_BYTES = 72;

export function validateNewPassword(password: string, confirmation: string): string | null {
  if (password.trim().length < PASSWORD_MIN_LENGTH) {
    return `Your password must be at least ${PASSWORD_MIN_LENGTH} characters.`;
  }
  if (new TextEncoder().encode(password).length > PASSWORD_MAX_BYTES) {
    return 'Your password is too long.';
  }
  if (password !== confirmation) {
    return 'The passwords do not match.';
  }
  return null;
}

const GENERIC_ERROR = 'Something went wrong. Please try again.';

async function edgeFunctionMessage(error: unknown): Promise<string> {
  if (error instanceof FunctionsHttpError) {
    try {
      const body: unknown = await error.context.json();
      if (typeof body === 'object' && body !== null && 'error' in body) {
        const message = (body as { error: unknown }).error;
        if (typeof message === 'string' && message.length > 0) return message;
      }
    } catch {
    }
  }
  return GENERIC_ERROR;
}

export async function completePasswordChange(newPassword: string): Promise<{ error: string | null }> {
  const { error } = await supabase.functions.invoke('complete-password-change', {
    body: { new_password: newPassword },
  });
  if (error) return { error: await edgeFunctionMessage(error) };
  return { error: null };
}

export async function completeMyProfile(fullName: string): Promise<{ error: string | null }> {
  const { error } = await supabase.rpc('complete_my_profile', { p_full_name: fullName });
  if (error) return { error: error.code === 'P0001' ? error.message : GENERIC_ERROR };
  return { error: null };
}

export async function fetchMyFullName(userId: string): Promise<string | null> {
  const { data, error } = await supabase
    .from('profiles')
    .select('full_name')
    .eq('id', userId)
    .maybeSingle();
  if (error || !data) return null;
  return typeof data.full_name === 'string' ? data.full_name : null;
}

const PASSWORD_ERROR_MESSAGES: Record<string, string> = {
  same_password: 'Your new password must be different from your current password.',
  weak_password: 'That password is too weak. Please choose a stronger password.',
  reauthentication_needed: 'For your security, please sign out, sign in again, and then change your password.',
  session_not_found: 'Your session has ended. Please sign in again.',
};

export async function updateMyPassword(newPassword: string): Promise<{ error: string | null }> {
  try {
    const { error } = await supabase.auth.updateUser({ password: newPassword });
    if (!error) return { error: null };
    if (isAuthRetryableFetchError(error)) {
      return { error: 'You appear to be offline. Check your connection and try again.' };
    }
    return { error: (error.code && PASSWORD_ERROR_MESSAGES[error.code]) || GENERIC_ERROR };
  } catch {
    return { error: GENERIC_ERROR };
  }
}
