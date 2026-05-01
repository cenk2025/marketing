'use server';

import { revalidatePath } from 'next/cache';
import { createClient } from '@/lib/supabase/server';

export async function deleteRunAction(id: string) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { ok: false, error: 'Sisäänkirjautuminen vaaditaan.' };

  const { error } = await supabase
    .from('tool_runs')
    .delete()
    .eq('id', id)
    .eq('user_id', user.id);
  if (error) return { ok: false, error: error.message };

  revalidatePath('/kojelauta/historia');
  revalidatePath('/kojelauta');
  return { ok: true };
}
