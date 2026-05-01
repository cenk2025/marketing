import Link from 'next/link';
import { notFound } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { getTool, CATEGORY_LABELS, TOOLS } from '@/lib/tools/registry';
import { TOOL_SCHEMAS } from '@/lib/tools/schemas';
import { ToolRunner } from './runner';

export async function generateStaticParams() {
  return TOOLS.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const tool = getTool(slug);
  return { title: `${tool?.name ?? 'Työkalu'} · VoonIQ` };
}

export default async function ToolPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const tool = getTool(slug);
  const schema = TOOL_SCHEMAS[slug];
  if (!tool || !schema) notFound();

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;

  const { data: project } = await supabase
    .from('projects')
    .select('id, name')
    .eq('user_id', user.id)
    .order('updated_at', { ascending: false })
    .limit(1)
    .maybeSingle();

  const { data: recent } = await supabase
    .from('tool_runs')
    .select('id, title, created_at')
    .eq('user_id', user.id)
    .eq('tool_slug', slug)
    .order('created_at', { ascending: false })
    .limit(5);

  return (
    <div className="grid lg:grid-cols-[1fr_320px] gap-8 items-start">
      <div className="space-y-6 min-w-0">
        <div>
          <Link href="/kojelauta/tyokalut" className="text-xs text-text-3 hover:text-text-2 inline-flex items-center gap-1 mb-3">
            ← Takaisin työkaluihin
          </Link>
          <div className="flex items-start gap-4 mb-3">
            <div className="h-12 w-12 flex-shrink-0 rounded-xl bg-gradient-brand text-ink flex items-center justify-center shadow-glow-cyan">
              <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d={tool.icon} />
              </svg>
            </div>
            <div className="min-w-0">
              <p className="text-xs uppercase tracking-wider text-text-3 mb-1">
                {CATEGORY_LABELS[tool.category]}
              </p>
              <h1 className="text-3xl sm:text-4xl font-extrabold leading-tight">{tool.name}</h1>
            </div>
          </div>
          <p className="text-text-2 leading-relaxed max-w-3xl">{schema.intro}</p>
        </div>

        {!project && (
          <div className="glass-card p-4 border-cyan-border bg-cyan-soft/30 flex items-start gap-3">
            <svg viewBox="0 0 24 24" className="h-5 w-5 text-cyan flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <div className="text-sm">
              <span className="text-text">Voit käyttää työkalua myös ilman yritysprofiilia, mutta </span>
              <Link href="/kojelauta/yritys" className="text-cyan hover:underline font-semibold">
                profiilin luominen
              </Link>
              <span className="text-text"> parantaa tuotosten laatua merkittävästi.</span>
            </div>
          </div>
        )}

        <ToolRunner slug={tool.slug} schema={schema} projectId={project?.id ?? null} projectName={project?.name ?? null} />
      </div>

      {/* Sidebar — recent runs of this tool */}
      <aside className="hidden lg:block">
        <div className="sticky top-8 space-y-3">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-text-3 px-1">
            Tämän työkalun historia
          </h3>
          {recent && recent.length > 0 ? (
            <div className="space-y-2">
              {recent.map((r) => (
                <Link
                  key={r.id}
                  href={`/kojelauta/historia/${r.id}`}
                  className="block glass-card glass-card-hover p-3"
                >
                  <p className="text-sm font-semibold truncate">{r.title || 'Nimetön'}</p>
                  <p className="text-xs text-text-3 mt-1">
                    {new Date(r.created_at).toLocaleDateString('fi-FI', { day: 'numeric', month: 'short' })}
                  </p>
                </Link>
              ))}
            </div>
          ) : (
            <div className="glass-card p-4 text-sm text-text-3">
              Ei vielä tuotoksia. Aja työkalu kerran ja se tallentuu tähän.
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}
