'use client';

import { useState, useTransition } from 'react';
import { loginAction } from '../actions';

export function LoginForm() {
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  return (
    <form
      action={(formData) => {
        setError(null);
        startTransition(async () => {
          const res = await loginAction(formData);
          if (res && !res.ok) setError(res.error ?? 'Tuntematon virhe.');
        });
      }}
      className="space-y-4"
    >
      <div>
        <label htmlFor="email" className="label">Sähköposti</label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          className="input"
          placeholder="sinä@yritys.fi"
        />
      </div>
      <div>
        <label htmlFor="password" className="label">Salasana</label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          className="input"
          placeholder="••••••••"
        />
      </div>

      {error && (
        <div className="rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-300">
          {error}
        </div>
      )}

      <button type="submit" disabled={pending} className="btn btn-primary w-full">
        {pending ? 'Kirjaudutaan…' : 'Kirjaudu sisään'}
      </button>
    </form>
  );
}
