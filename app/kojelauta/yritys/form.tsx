'use client';

import { useState, useTransition } from 'react';
import { saveProjectAction } from './actions';

interface Project {
  id?: string;
  name?: string | null;
  product_type?: string | null;
  audience?: string | null;
  problem?: string | null;
  unique_value?: string | null;
  tone?: string | null;
  website_url?: string | null;
}

export function ProjectForm({ initial }: { initial: Project | null }) {
  const [pending, startTransition] = useTransition();
  const [status, setStatus] = useState<{ type: 'ok' | 'err'; msg: string } | null>(null);

  return (
    <form
      action={(formData) => {
        setStatus(null);
        startTransition(async () => {
          const res = await saveProjectAction(formData);
          if (res.ok) setStatus({ type: 'ok', msg: 'Profiili tallennettu.' });
          else setStatus({ type: 'err', msg: res.error ?? 'Tallennus epäonnistui.' });
        });
      }}
      className="space-y-5 glass-card p-7"
    >
      <input type="hidden" name="id" defaultValue={initial?.id ?? ''} />

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="label" htmlFor="name">Yrityksen nimi *</label>
          <input id="name" name="name" required defaultValue={initial?.name ?? ''} className="input" placeholder="esim. Acme Oy" />
        </div>
        <div>
          <label className="label" htmlFor="product_type">Tuotteen tyyppi</label>
          <input id="product_type" name="product_type" defaultValue={initial?.product_type ?? ''} className="input" placeholder="esim. SaaS, verkkokauppa, konsultointi" />
        </div>
      </div>

      <div>
        <label className="label" htmlFor="audience">Kohdeyleisö</label>
        <textarea id="audience" name="audience" rows={3} defaultValue={initial?.audience ?? ''} className="input" placeholder="Kuka on ihanneasiakkaasi? Mitä rooleja, toimialoja, koko?" />
        <p className="text-xs text-text-3 mt-1.5">Mitä tarkempi, sitä paremmat tekstit.</p>
      </div>

      <div>
        <label className="label" htmlFor="problem">Mikä ongelma ratkaistaan</label>
        <textarea id="problem" name="problem" rows={3} defaultValue={initial?.problem ?? ''} className="input" placeholder="Mikä on asiakkaan kipukohta jota tuote helpottaa?" />
      </div>

      <div>
        <label className="label" htmlFor="unique_value">Erottautumistekijä</label>
        <textarea id="unique_value" name="unique_value" rows={3} defaultValue={initial?.unique_value ?? ''} className="input" placeholder="Mitä sinulla on, mitä kilpailijoilla ei ole?" />
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="label" htmlFor="tone">Brändin äänensävy</label>
          <input id="tone" name="tone" defaultValue={initial?.tone ?? ''} className="input" placeholder="esim. asiantunteva, lämmin, suora" />
        </div>
        <div>
          <label className="label" htmlFor="website_url">Verkkosivu</label>
          <input id="website_url" name="website_url" type="url" defaultValue={initial?.website_url ?? ''} className="input" placeholder="https://" />
        </div>
      </div>

      {status && (
        <div
          className={`rounded-lg border p-3 text-sm ${
            status.type === 'ok'
              ? 'border-cyan-border bg-cyan-soft text-cyan'
              : 'border-red-500/30 bg-red-500/10 text-red-300'
          }`}
        >
          {status.msg}
        </div>
      )}

      <div className="flex justify-end pt-2">
        <button type="submit" disabled={pending} className="btn btn-primary">
          {pending ? 'Tallennetaan…' : initial?.id ? 'Tallenna muutokset' : 'Tallenna profiili'}
        </button>
      </div>
    </form>
  );
}
