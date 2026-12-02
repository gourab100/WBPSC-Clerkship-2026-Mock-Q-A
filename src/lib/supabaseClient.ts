import { createClient } from '@supabase/supabase-js';

export const SUPABASE_URL =
  import.meta.env.VITE_SUPABASE_URL ||
  'https://xgtqzhhrqrykfuoldvzk.supabase.co';

const SUPABASE_ANON_KEY =
  import.meta.env.VITE_SUPABASE_ANON_KEY ||
  'sb_publishable_7WwkYLAPdX0MjFyEyKMVSw_H-gS-Nee';

export const DIRECT_ADMIN_EMAIL = 'gourab.saheb100@gmail.com';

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
 * and returns the authoritative `{ is_paid, is_admin, payment_status }` flags.
 * Never overwrites `is_admin` or `is_paid` when an existing row is found,
 * and only inserts a new row if `.maybeSingle()` returns `null` with no select error.
 */
export async function ensureAndFetchStudentRow(user: {
  id: string;
  email?: string | null;
}): Promise<StudentProfileRow> {
  const cleanEmail = (user.email || '').trim();
  const isDirectAdminEmail =
    cleanEmail.toLowerCase() === DIRECT_ADMIN_EMAIL;

  const { data: existingRow, error: selectError } = await supabase
    .from('students')
    .select('is_paid, is_admin')
    .eq('id', user.id)
    .maybeSingle();

  if (existingRow) {
    const resolvedIsAdmin =
      Boolean(existingRow.is_admin) || isDirectAdminEmail;
    return {
      id: user.id,
      email: cleanEmail,
      is_paid: Boolean(existingRow.is_paid),
      is_admin: resolvedIsAdmin,
      payment_status: existingRow.is_paid ? 'paid' : 'unpaid',
    };
  }

  // If a transient select error occurred, do NOT insert or overwrite existing DB flags
  if (selectError) {
    return {
      id: user.id,
      email: cleanEmail,
      is_paid: false,
      is_admin: isDirectAdminEmail,
      payment_status: 'unpaid',
    };
  }

  // Only insert when .maybeSingle() explicitly returned null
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
    .select('is_paid, is_admin')
    .maybeSingle();

  if (!insertError && insertedRow) {
    return {
      id: user.id,
      email: cleanEmail,
      is_paid: Boolean(insertedRow.is_paid),
      is_admin: Boolean(insertedRow.is_admin) || isDirectAdminEmail,
      payment_status: insertedRow.is_paid ? 'paid' : 'unpaid',
    };
  }

  return {
    ...newRow,
    is_admin: isDirectAdminEmail,
  };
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
