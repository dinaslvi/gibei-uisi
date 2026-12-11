'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { requireAdmin } from '@/lib/admin/auth';
import { createSupabaseServerClient } from '@/lib/supabase/server';

export interface AdminActionState {
  error?: string;
  success?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ALLOWED_LOGIN_KEYS = new Set(['email', 'password']);

function hasOnlyLoginFields(formData: FormData): boolean {
  for (const key of formData.keys()) {
    if (!ALLOWED_LOGIN_KEYS.has(key) && !key.startsWith('$ACTION_')) return false;
  }
  return true;
}

export async function login(_previousState: AdminActionState, formData: FormData): Promise<AdminActionState> {
  if (!hasOnlyLoginFields(formData)) return { error: 'Data login tidak valid.' };

  const rawEmail = formData.get('email');
  const rawPassword = formData.get('password');
  if (typeof rawEmail !== 'string' || typeof rawPassword !== 'string') return { error: 'Email dan password wajib diisi.' };

  const email = rawEmail.trim();
  if (!email || !rawPassword || email.length > 254 || rawPassword.length > 1024 || !EMAIL_PATTERN.test(email)) {
    return { error: 'Email dan password wajib diisi dengan format yang benar.' };
  }

  try {
    const supabase = await createSupabaseServerClient();
    const { error } = await supabase.auth.signInWithPassword({ email, password: rawPassword });
    if (error) return { error: 'Email atau password salah.' };

    try {
      await requireAdmin();
    } catch {
      try {
        await supabase.auth.signOut();
      } catch {
        // No session details or database errors are exposed.
      }
      return { error: 'Akun ini tidak memiliki akses admin.' };
    }
  } catch {
    return { error: 'Login belum dapat diproses.' };
  }

  revalidatePath('/admin');
  redirect('/admin');
}

export async function logout(): Promise<void> {
  try {
    await requireAdmin();
  } catch {
    redirect('/admin/login');
  }

  let logoutSucceeded = true;
  try {
    const supabase = await createSupabaseServerClient();
    const { error } = await supabase.auth.signOut();
    logoutSucceeded = !error;
  } catch {
    logoutSucceeded = false;
  }

  if (!logoutSucceeded) redirect('/admin/login?error=logout');

  revalidatePath('/admin');
  redirect('/admin/login');
}
