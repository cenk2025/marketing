'use server';

import { revalidatePath } from 'next/cache';
import { createClient } from '@/lib/supabase/server';

export async function saveProjectAction(formData: FormData) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { ok: false, error: 'Sisäänkirjautuminen vaaditaan.' };

  const id = String(formData.get('id') ?? '').trim() || null;
  const payload = {
    user_id: user.id,
    name: String(formData.get('name') ?? '').trim(),
    product_type: String(formData.get('product_type') ?? '').trim() || null,
    audience: String(formData.get('audience') ?? '').trim() || null,
    problem: String(formData.get('problem') ?? '').trim() || null,
    unique_value: String(formData.get('unique_value') ?? '').trim() || null,
    tone: String(formData.get('tone') ?? '').trim() || null,
    website_url: String(formData.get('website_url') ?? '').trim() || null,
    updated_at: new Date().toISOString(),
  };

  if (!payload.name) return { ok: false, error: 'Yrityksen nimi vaaditaan.' };

  if (id) {
    const { error } = await supabase
      .from('projects')
      .update(payload)
      .eq('id', id)
      .eq('user_id', user.id);
    if (error) return { ok: false, error: error.message };
  } else {
    const { error } = await supabase.from('projects').insert(payload);
    if (error) return { ok: false, error: error.message };
  }

  revalidatePath('/kojelauta');
  revalidatePath('/kojelauta/yritys');
  return { ok: true };
}
