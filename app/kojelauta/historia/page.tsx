import Link from 'next/link';
import { createClient } from '@/lib/supabase/server';
import { TOOLS, getTool, CATEGORY_LABELS } from '@/lib/tools/registry';
import { formatRelative } from '@/lib/utils';

export const metadata = { title: 'Tuotosten historia · VoonIQ' };

export default async function HistoryPage({
  searchParams,
}: {
  searchParams: Promise<{ tool?: string }>;
}) {
  const { tool: toolFilter } = await searchParams;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;

  let query = supabase
    .from('tool_runs')
    .select('id, tool_slug, title, created_at')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false });
  if (toolFilter) query = query.eq('tool_slug', toolFilter);

  const { data: runs } = await query.limit(100);

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs uppercase tracking-wider text-text-3 mb-2">Historia</p>
        <h1 className="text-3xl sm:text-4xl font-extrabold mb-3">Tuotosten historia</h1>
        <p className="text-text-2 max-w-2xl">
          Kaikki ajamasi työkalut ja niiden tuotokset. Klikkaa avataksesi.
        </p>
      </div>

      <FilterBar active={toolFilter ?? null} />

      {!runs || runs.length === 0 ? (
        <div className="glass-card p-10 text-center">
          <p className="text-text-2 mb-4">Ei vielä tuotoksia.</p>
          <Link href="/kojelauta/tyokalut" className="btn btn-primary">
            Avaa työkalut
          </Link>
        </div>
      ) : (
        <div className="space-y-2">
          {runs.map((run) => {
            const tool = getTool(run.tool_slug);
            return (
              <Link
                key={run.id}
                href={`/kojelauta/historia/${run.id}`}
                className="glass-card glass-card-hover p-4 flex items-center gap-4 group"
              >
                <div className="h-10 w-10 flex-shrink-0 rounded-lg bg-cyan-soft border border-cyan-border flex items-center justify-center text-cyan">
                  {tool && (
                    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d={tool.icon} />
                    </svg>
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="text-xs text-text-3">{tool?.name ?? run.tool_slug}</span>
                    {tool && <span className="text-xs text-text-3">·</span>}
                    {tool && (
                      <span className="text-xs text-text-3">{CATEGORY_LABELS[tool.category]}</span>
                    )}
                  </div>
                  <p className="font-semibold truncate group-hover:text-cyan transition-colors">
                    {run.title || 'Nimetön'}
                  </p>
                </div>
                <span className="text-xs text-text-3 flex-shrink-0">{formatRelative(run.created_at)}</span>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}

function FilterBar({ active }: { active: string | null }) {
  return (
    <div className="flex items-center gap-2 overflow-x-auto pb-2">
      <Link
        href="/kojelauta/historia"
        className={`badge ${active ? 'bg-ink-3 text-text-2 border border-border' : 'badge-cyan'}`}
      >
        Kaikki
      </Link>
      {TOOLS.map((tool) => (
        <Link
          key={tool.slug}
          href={`/kojelauta/historia?tool=${tool.slug}`}
          className={`badge whitespace-nowrap ${
            active === tool.slug ? 'badge-cyan' : 'bg-ink-3 text-text-2 border border-border hover:text-text'
          }`}
        >
          {tool.shortName}
        </Link>
      ))}
    </div>
  );
}
