import Link from 'next/link';
import { createClient } from '@/lib/supabase/server';
import { TOOLS, getTool, CATEGORY_LABELS, toolsByCategory } from '@/lib/tools/registry';
import { formatRelative } from '@/lib/utils';

export const metadata = { title: 'Kojelauta · VoonIQ' };

export default async function DashboardHome() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;

  const { data: profile } = await supabase
    .from('profiles')
    .select('full_name')
    .eq('id', user.id)
    .maybeSingle();

  const { data: project } = await supabase
    .from('projects')
    .select('id, name')
    .eq('user_id', user.id)
    .order('updated_at', { ascending: false })
    .limit(1)
    .maybeSingle();

  const { data: recentRuns } = await supabase
    .from('tool_runs')
    .select('id, tool_slug, title, created_at')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })
    .limit(6);

  const { count: totalRuns } = await supabase
    .from('tool_runs')
    .select('*', { count: 'exact', head: true })
    .eq('user_id', user.id);

  const firstName = profile?.full_name?.split(' ')[0] ?? user.email?.split('@')[0] ?? 'sinä';
  const grouped = toolsByCategory();

  return (
    <div className="space-y-10">
      {/* Hero */}
      <div>
        <p className="text-sm text-text-2 mb-1">Tervetuloa takaisin</p>
        <h1 className="text-4xl sm:text-5xl font-extrabold mb-3">
          Hei, <span className="accent">{firstName}</span> 👋
        </h1>
        <p className="text-text-2 max-w-2xl">
          Käytössäsi on {TOOLS.length} markkinointityökalua. Kaikki tuotokset tallentuvat
          automaattisesti — voit palata aiempiin töihin milloin vain.
        </p>
      </div>

      {/* Stats */}
      <div className="grid sm:grid-cols-3 gap-4">
        <StatCard label="Yritysprofiili" value={project?.name ?? '–'} cta={project ? 'Muokkaa' : 'Luo nyt'} ctaHref="/kojelauta/yritys" />
        <StatCard label="Tuotokset" value={String(totalRuns ?? 0)} cta="Selaa historiaa" ctaHref="/kojelauta/historia" />
        <StatCard label="Käytettäviä työkaluja" value={String(TOOLS.length)} cta="Avaa työkalut" ctaHref="#tyokalut" />
      </div>

      {/* No project warning */}
      {!project && (
        <div className="glass-card p-6 border-cyan-border bg-cyan-soft/30">
          <div className="flex items-start gap-4">
            <div className="h-10 w-10 rounded-xl bg-cyan-soft border border-cyan-border flex items-center justify-center text-cyan flex-shrink-0">
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div className="flex-1">
              <h3 className="font-display font-bold text-base mb-1">Aloita yritysprofiilin luomisesta</h3>
              <p className="text-sm text-text-2 mb-4">
                Lisäämällä yritysprofiilin saat huomattavasti parempia tuotoksia. Kaikki työkalut
                hyödyntävät automaattisesti tuotteesi tietoja, kohdeyleisöä ja erottautumistekijöitä.
              </p>
              <Link href="/kojelauta/yritys" className="btn btn-primary">
                Luo yritysprofiili
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Recent runs */}
      {recentRuns && recentRuns.length > 0 && (
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold font-display">Viimeisimmät tuotokset</h2>
            <Link href="/kojelauta/historia" className="text-sm text-cyan hover:underline">
              Näytä kaikki →
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            {recentRuns.map((run) => {
              const tool = getTool(run.tool_slug);
              return (
                <Link
                  key={run.id}
                  href={`/kojelauta/historia/${run.id}`}
                  className="glass-card glass-card-hover p-4 group"
                >
                  <div className="flex items-start gap-3">
                    <div className="h-9 w-9 flex-shrink-0 rounded-lg bg-violet-soft border border-violet/30 flex items-center justify-center text-violet">
                      {tool && (
                        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d={tool.icon} />
                        </svg>
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs text-text-3 mb-0.5">{tool?.name ?? run.tool_slug}</p>
                      <p className="text-sm font-semibold truncate group-hover:text-cyan transition-colors">
                        {run.title || 'Nimetön'}
                      </p>
                      <p className="text-xs text-text-3 mt-1">{formatRelative(run.created_at)}</p>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      )}

      {/* Tool grid */}
      <section id="tyokalut">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold font-display">Kaikki työkalut</h2>
        </div>
        <div className="space-y-8">
          {(Object.keys(grouped) as Array<keyof typeof grouped>).map((cat) => (
            <div key={cat}>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-text-3 mb-3">
                {CATEGORY_LABELS[cat]}
              </h3>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {grouped[cat].map((tool) => (
                  <Link
                    key={tool.slug}
                    href={`/kojelauta/tyokalut/${tool.slug}`}
                    className="glass-card glass-card-hover p-4 group"
                  >
                    <div className="flex items-start gap-3">
                      <div className="h-9 w-9 flex-shrink-0 rounded-lg bg-cyan-soft border border-cyan-border flex items-center justify-center text-cyan">
                        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d={tool.icon} />
                        </svg>
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold mb-0.5 group-hover:text-cyan transition-colors">
                          {tool.name}
                        </p>
                        <p className="text-xs text-text-3 line-clamp-2">{tool.description}</p>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function StatCard({ label, value, cta, ctaHref }: { label: string; value: string; cta: string; ctaHref: string }) {
  return (
    <div className="glass-card p-5">
      <p className="text-xs uppercase tracking-wider text-text-3 mb-1">{label}</p>
      <p className="text-2xl font-display font-extrabold mb-3 truncate">{value}</p>
      <Link href={ctaHref} className="text-xs text-cyan hover:underline">
        {cta} →
      </Link>
    </div>
  );
}
