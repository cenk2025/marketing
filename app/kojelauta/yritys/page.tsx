import { createClient } from '@/lib/supabase/server';
import { ProjectForm } from './form';

export const metadata = { title: 'Yritysprofiili · VoonIQ' };

export default async function ProjectPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;

  const { data: project } = await supabase
    .from('projects')
    .select('*')
    .eq('user_id', user.id)
    .order('updated_at', { ascending: false })
    .limit(1)
    .maybeSingle();

  return (
    <div className="max-w-3xl">
      <div className="mb-8">
        <p className="text-xs uppercase tracking-wider text-text-3 mb-2">Profiili</p>
        <h1 className="text-3xl sm:text-4xl font-extrabold mb-3">
          Yritysprofiili
        </h1>
        <p className="text-text-2 max-w-2xl">
          Tämä on markkinointistudion ydin. Mitä tarkemmin täytät tämän, sitä parempia ja
          räätälöidympiä tuotoksia saat. Kaikki työkalut käyttävät näitä tietoja taustalla.
        </p>
      </div>

      <ProjectForm initial={project ?? null} />
    </div>
  );
}
