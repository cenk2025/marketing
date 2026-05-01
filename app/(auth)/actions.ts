'use server';

import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { createClient } from '@/lib/supabase/server';

export interface AuthResult {
  ok: boolean;
  error?: string;
}

export async function signupAction(formData: FormData): Promise<AuthResult> {
  const email = String(formData.get('email') ?? '').trim();
  const password = String(formData.get('password') ?? '');
  const fullName = String(formData.get('fullName') ?? '').trim();

  if (!email || !password) return { ok: false, error: 'Sähköposti ja salasana vaaditaan.' };
  if (password.length < 8) return { ok: false, error: 'Salasanan tulee olla vähintään 8 merkkiä.' };

  const supabase = await createClient();
  const { error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: { full_name: fullName },
      emailRedirectTo: `${process.env.NEXT_PUBLIC_APP_URL ?? 'http://localhost:3000'}/auth/callback`,
    },
  });
  if (error) return { ok: false, error: kaannaVirhe(error.message) };

  revalidatePath('/', 'layout');
  redirect('/kojelauta');
}

export async function loginAction(formData: FormData): Promise<AuthResult> {
  const email = String(formData.get('email') ?? '').trim();
  const password = String(formData.get('password') ?? '');

  if (!email || !password) return { ok: false, error: 'Sähköposti ja salasana vaaditaan.' };

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) return { ok: false, error: kaannaVirhe(error.message) };

  revalidatePath('/', 'layout');
  redirect('/kojelauta');
}

export async function logoutAction() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  revalidatePath('/', 'layout');
  redirect('/');
}

function kaannaVirhe(en: string): string {
  const lower = en.toLowerCase();
  if (lower.includes('invalid login') || lower.includes('invalid credentials'))
    return 'Virheellinen sähköposti tai salasana.';
  if (lower.includes('user already registered'))
    return 'Tällä sähköpostilla on jo tili. Kirjaudu sisään.';
  if (lower.includes('email not confirmed'))
    return 'Vahvista sähköpostisi linkillä, jonka lähetimme.';
  if (lower.includes('rate limit'))
    return 'Liian monta yritystä. Yritä uudelleen hetken päästä.';
  return en;
}
