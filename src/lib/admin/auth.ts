import type { SupabaseClient } from '@supabase/supabase-js';
import type { AdminUser } from './contracts';

export class AdminDeniedError extends Error {
  constructor() {
    super('Admin access denied.');
    this.name = 'AdminDeniedError';
  }
}

function createdAtFromMembership(membership: unknown): string | null {
  if (typeof membership !== 'object' || membership === null) return null;
  if (!('created_at' in membership)) return null;
  const createdAt = (membership as { created_at: unknown }).created_at;
  return typeof createdAt === 'string' && createdAt.length > 0 ? createdAt : null;
}

/**
 * Verified server-side admin authorization. RLS remains independently required.
 * No caller-controlled identity, role, or active flag is accepted.
 */
export async function requireAdmin(supabaseClient?: SupabaseClient): Promise<AdminUser> {
  try {
    let supabase: SupabaseClient;
    if (supabaseClient) {
      supabase = supabaseClient;
    } else {
      const { createSupabaseServerClient } = await import('../supabase/server');
      supabase = await createSupabaseServerClient();
    }

    const { data: authData, error: authError } = await supabase.auth.getUser();
    if (authError || !authData.user?.id) throw new AdminDeniedError();
    const userId = authData.user.id;

    const { data: membership, error: membershipError } = await supabase
      .from('admins')
      .select('created_at')
      .eq('user_id', userId)
      .eq('is_active', true)
      .maybeSingle();

    const createdAt = createdAtFromMembership(membership);
    if (membershipError || !createdAt) throw new AdminDeniedError();

    return { id: userId, isActive: true, createdAt };
  } catch {
    throw new AdminDeniedError();
  }
}
