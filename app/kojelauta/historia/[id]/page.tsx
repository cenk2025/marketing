import Link from 'next/link';
import { notFound } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { getTool, CATEGORY_LABELS } from '@/lib/tools/registry';
import { renderMarkdown } from '@/lib/markdown';
import { formatDate } from '@/lib/utils';
import { CopyButton } from './copy-button';
import { DeleteButton } from './delete-button';

export const metadata = { title: 'Tuotos · VoonIQ' };

export default async function RunDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;

  const { data: run } = await supabase
    .from('tool_runs')
    .select('*')
    .eq('id', id)
    .eq('user_id', user.id)
    .maybeSingle();
  if (!run) notFound();

  const tool = getTool(run.tool_slug);

  return (
    <div className="max-w-4xl space-y-6">
      <div>
        <Link href="/kojelauta/historia" className="text-xs text-text-3 hover:text-text-2 inline-flex items-center gap-1 mb-3">
          ← Takaisin historiaan
        </Link>
        <div className="flex items-start gap-4">
          <div className="h-12 w-12 flex-shrink-0 rounded-xl bg-gradient-brand text-ink flex items-center justify-center shadow-glow-cyan">
            {tool && (
              <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d={tool.icon} />
              </svg>
            )}
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-xs uppercase tracking-wider text-text-3 mb-1">
              {tool ? `${tool.name} · ${CATEGORY_LABELS[tool.category]}` : run.tool_slug}
            </p>
            <h1 className="text-2xl sm:text-3xl font-extrabold leading-tight mb-2">
              {run.title || 'Nimetön tuotos'}
            </h1>
            <p className="text-xs text-text-3">{formatDate(run.created_at)}</p>
          </div>
        </div>
      </div>

      {/* Inputs */}
      {run.input && Object.keys(run.input).length > 0 && (
        <details className="glass-card p-5">
          <summary className="cursor-pointer flex items-center justify-between gap-3 list-none">
            <span className="font-semibold">Käytetyt syötteet</span>
            <span className="text-xs text-text-3">Klikkaa avataksesi</span>
          </summary>
          <dl className="mt-4 space-y-3 text-sm">
            {Object.entries(run.input as Record<string, string>).map(([k, v]) =>
              v ? (
                <div key={k}>
                  <dt className="text-xs uppercase tracking-wider text-text-3 mb-0.5">{k}</dt>
                  <dd className="text-text whitespace-pre-wrap">{v}</dd>
                </div>
              ) : null,
            )}
          </dl>
        </details>
      )}

      {/* Output */}
      <div className="glass-card p-6 sm:p-8">
        <div className="flex items-center justify-between mb-5 pb-4 border-b border-border">
          <h2 className="font-display font-bold text-lg">Tuotos</h2>
          <div className="flex items-center gap-2">
            <CopyButton text={run.output} />
            <DeleteButton id={run.id} />
          </div>
        </div>
        <div className="prose-output" dangerouslySetInnerHTML={{ __html: renderMarkdown(run.output) }} />
      </div>

      {tool && (
        <div className="text-center">
          <Link href={`/kojelauta/tyokalut/${tool.slug}`} className="btn btn-secondary">
            Aja {tool.name} uudelleen
          </Link>
        </div>
      )}
    </div>
  );
}
