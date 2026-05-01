'use client';

import { useState, useTransition } from 'react';
import Link from 'next/link';
import { runTool } from '@/lib/tools/run';
import type { ToolSchema } from '@/lib/tools/schemas';
import { renderMarkdown } from '@/lib/markdown';

interface Props {
  slug: string;
  schema: ToolSchema;
  projectId: string | null;
  projectName: string | null;
}

export function ToolRunner({ slug, schema, projectId, projectName }: Props) {
  const [pending, startTransition] = useTransition();
  const [output, setOutput] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [runId, setRunId] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleSubmit = (formData: FormData) => {
    const inputs: Record<string, string> = {};
    for (const field of schema.fields) {
      const v = formData.get(field.name);
      if (typeof v === 'string') inputs[field.name] = v;
    }
    setError(null);
    setOutput(null);
    setRunId(null);
    setCopied(false);
    startTransition(async () => {
      const res = await runTool(slug, inputs, projectId);
      if (res.ok && res.output) {
        setOutput(res.output);
        if (res.runId) setRunId(res.runId);
        if (res.error) setError(res.error);
      } else {
        setError(res.error ?? 'Tuntematon virhe.');
      }
    });
  };

  const handleCopy = async () => {
    if (!output) return;
    try {
      await navigator.clipboard.writeText(output);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };

  return (
    <div className="space-y-6">
      <form
        action={handleSubmit}
        className="glass-card p-6 space-y-5"
      >
        <div className="flex items-center justify-between gap-3 pb-4 border-b border-border">
          <div>
            <p className="text-xs uppercase tracking-wider text-text-3">Käytössä oleva profiili</p>
            <p className="font-semibold mt-0.5">
              {projectName ?? <span className="text-text-2 font-normal">Ei profiilia</span>}
            </p>
          </div>
          <Link href="/kojelauta/yritys" className="btn btn-ghost text-xs">
            {projectName ? 'Vaihda' : 'Luo'}
          </Link>
        </div>

        {schema.fields.map((field) => (
          <div key={field.name}>
            <label className="label" htmlFor={field.name}>
              {field.label} {field.required && <span className="text-cyan">*</span>}
            </label>
            {field.type === 'textarea' ? (
              <textarea
                id={field.name}
                name={field.name}
                required={field.required}
                rows={field.rows ?? 3}
                placeholder={field.placeholder}
                className="input resize-none"
              />
            ) : field.type === 'select' ? (
              <select id={field.name} name={field.name} required={field.required} className="input">
                <option value="">Valitse…</option>
                {field.options?.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            ) : (
              <input
                id={field.name}
                name={field.name}
                type={field.type === 'url' ? 'url' : 'text'}
                required={field.required}
                placeholder={field.placeholder}
                className="input"
              />
            )}
            {field.helper && <p className="text-xs text-text-3 mt-1.5">{field.helper}</p>}
          </div>
        ))}

        <div className="flex justify-end pt-2">
          <button type="submit" disabled={pending} className="btn btn-primary">
            {pending ? (
              <>
                <span className="inline-block h-3 w-3 animate-spin rounded-full border-2 border-ink border-t-transparent" />
                Generoidaan…
              </>
            ) : (
              <>
                Generoi tuotos
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M9 5l7 7-7 7" />
                </svg>
              </>
            )}
          </button>
        </div>
      </form>

      {error && !output && (
        <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-300">
          {error}
        </div>
      )}

      {output && (
        <div className="glass-card p-6 animate-fade-up">
          <div className="flex items-center justify-between mb-4 pb-4 border-b border-border">
            <h2 className="font-display font-bold text-lg">Tuotos</h2>
            <div className="flex items-center gap-2">
              {runId && (
                <Link href={`/kojelauta/historia/${runId}`} className="btn btn-ghost text-xs">
                  Avaa erikseen
                </Link>
              )}
              <button onClick={handleCopy} className="btn btn-secondary text-xs">
                {copied ? 'Kopioitu ✓' : 'Kopioi Markdown'}
              </button>
            </div>
          </div>
          {error && (
            <div className="mb-4 rounded-lg border border-amber-500/30 bg-amber-500/10 p-3 text-xs text-amber-300">
              {error}
            </div>
          )}
          <div className="prose-output" dangerouslySetInnerHTML={{ __html: renderMarkdown(output) }} />
        </div>
      )}
    </div>
  );
}
