import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL =
  import.meta.env.VITE_SUPABASE_URL ||
  'https://xgtqzhhrqrykfuoldvzk.supabase.co';

const SUPABASE_ANON_KEY =
  import.meta.env.VITE_SUPABASE_ANON_KEY ||
  'sb_publishable_7WwkYLAPdX0MjFyEyKMVSw_H-gS-Nee';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true,
  },
});

export interface StudentProfileRow {
  id: string;
  email: string;
  is_paid: boolean;
  is_admin: boolean;
  payment_status: string;
}

/**
 * Ensures a row exists in `public.students` for the authenticated Supabase user
 * and returns the authoritative `{ is_paid, is_admin, payment_status }` flags from the database.
 */
export async function ensureAndFetchStudentRow(user: {
  id: string;
  email?: string | null;
}): Promise<StudentProfileRow> {
  const cleanEmail = (user.email || '').trim();

  const { data: existingRow, error: selectError } = await supabase
    .from('students')
    .select('id, email, is_paid, is_admin, payment_status')
    .eq('id', user.id)
    .maybeSingle();

  if (!selectError && existingRow) {
    return {
      id: existingRow.id,
      email: existingRow.email || cleanEmail,
      is_paid: Boolean(existingRow.is_paid),
      is_admin: Boolean(existingRow.is_admin),
      payment_status: existingRow.payment_status || 'unpaid',
    };
  }

  const newRow: StudentProfileRow = {
    id: user.id,
    email: cleanEmail,
    is_paid: false,
    is_admin: false,
    payment_status: 'unpaid',
  };

  const { data: insertedRow, error: insertError } = await supabase
    .from('students')
    .insert([newRow])
    .select('id, email, is_paid, is_admin, payment_status')
    .maybeSingle();

  if (!insertError && insertedRow) {
    return {
      id: insertedRow.id,
      email: insertedRow.email || cleanEmail,
      is_paid: Boolean(insertedRow.is_paid),
      is_admin: Boolean(insertedRow.is_admin),
      payment_status: insertedRow.payment_status || 'unpaid',
    };
  }

  return newRow;
}

/**
 * Verifies the 4-digit Admin PIN on the server via Supabase RPC `verify_admin_access`.
 * No PIN is ever hardcoded in frontend code.
 */
export async function verifyAdminPinRpc(inputPin: string): Promise<boolean> {
  const cleanPin = inputPin.trim();
  if (!/^\d{4}$/.test(cleanPin)) {
    return false;
  }

  const { data, error } = await supabase.rpc('verify_admin_access', {
    input_pin: cleanPin,
  });

  if (error) {
    throw new Error(error.message || 'Unable to verify admin passcode.');
  }

  return Boolean(data === true);
}

/**
 * Silently checks the total paid seats count via Supabase RPC `get_paid_seats_count`.
 * Returns true if the 10,000-seat batch capacity has been reached.
 */
export async function checkIsBatchFullRpc(): Promise<boolean> {
  try {
    const { data, error } = await supabase.rpc('get_paid_seats_count');
    if (error || data === null || data === undefined) {
      return false;
    }
    const count = Number(data);
    return !Number.isNaN(count) && count >= 10000;
  } catch {
    return false;
  }
}
