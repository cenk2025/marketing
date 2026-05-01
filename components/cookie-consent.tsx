'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

const STORAGE_KEY = 'vooniq.cookie-consent.v1';

interface Preferences {
  necessary: true;
  analytics: boolean;
  marketing: boolean;
  timestamp: string;
}

export function CookieConsent() {
  const [open, setOpen] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [analytics, setAnalytics] = useState(true);
  const [marketing, setMarketing] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) setOpen(true);
    } catch {
      setOpen(true);
    }
  }, []);

  const save = (prefs: Omit<Preferences, 'timestamp' | 'necessary'>) => {
    const final: Preferences = {
      necessary: true,
      analytics: prefs.analytics,
      marketing: prefs.marketing,
      timestamp: new Date().toISOString(),
    };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(final));
    } catch {}
    setOpen(false);
    // Try to log to Supabase (best effort, non-blocking).
    fetch('/api/cookie-consent', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(final),
    }).catch(() => {});
  };

  if (!open) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 p-4 sm:p-6 pointer-events-none">
      <div className="mx-auto max-w-3xl pointer-events-auto glass-card p-5 sm:p-6 shadow-elev">
        <div className="flex items-start gap-3 mb-4">
          <div className="h-8 w-8 rounded-lg bg-cyan-soft border border-cyan-border flex items-center justify-center text-cyan flex-shrink-0">
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="9" />
              <circle cx="9" cy="9" r="0.5" fill="currentColor" />
              <circle cx="14" cy="14" r="0.5" fill="currentColor" />
              <circle cx="15" cy="9" r="0.5" fill="currentColor" />
            </svg>
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-display font-bold text-base mb-1">Käytämme evästeitä</h3>
            <p className="text-sm text-text-2 leading-relaxed">
              Käytämme välttämättömiä evästeitä sovelluksen toimintaan ja valinnaisia evästeitä
              kävijätilastoihin sekä markkinoinnin mittaamiseen. Lisätietoja{' '}
              <Link href="/evasteet" className="text-cyan hover:underline">
                evästekäytännössämme
              </Link>
              .
            </p>
          </div>
        </div>

        {showSettings && (
          <div className="space-y-3 mb-4 rounded-xl bg-ink-3/40 border border-border p-4">
            <ToggleRow
              title="Välttämättömät"
              description="Vaaditaan kirjautumiseen ja sovelluksen perustoimintaan."
              checked
              disabled
              onChange={() => {}}
            />
            <ToggleRow
              title="Analytiikka"
              description="Auttaa meitä ymmärtämään, mitä työkaluja käytetään eniten."
              checked={analytics}
              onChange={setAnalytics}
            />
            <ToggleRow
              title="Markkinointi"
              description="Mahdollistaa kohdennetun markkinoinnin mittaamisen."
              checked={marketing}
              onChange={setMarketing}
            />
          </div>
        )}

        <div className="flex flex-col sm:flex-row gap-2">
          <button
            onClick={() => save({ analytics: false, marketing: false })}
            className="btn btn-secondary flex-1"
          >
            Vain välttämättömät
          </button>
          {!showSettings && (
            <button
              onClick={() => setShowSettings(true)}
              className="btn btn-secondary flex-1"
            >
              Muokkaa asetuksia
            </button>
          )}
          {showSettings && (
            <button
              onClick={() => save({ analytics, marketing })}
              className="btn btn-secondary flex-1"
            >
              Tallenna valinnat
            </button>
          )}
          <button
            onClick={() => save({ analytics: true, marketing: true })}
            className="btn btn-primary flex-1"
          >
            Hyväksy kaikki
          </button>
        </div>
      </div>
    </div>
  );
}

function ToggleRow({
  title,
  description,
  checked,
  disabled,
  onChange,
}: {
  title: string;
  description: string;
  checked: boolean;
  disabled?: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <div className="flex items-start justify-between gap-4">
      <div className="min-w-0">
        <p className="font-semibold text-sm">{title}</p>
        <p className="text-xs text-text-2 mt-0.5">{description}</p>
      </div>
      <button
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => !disabled && onChange(!checked)}
        className={`relative inline-flex h-6 w-11 flex-shrink-0 rounded-full transition-colors ${
          checked ? 'bg-cyan' : 'bg-ink-3 border border-border'
        } ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
      >
        <span
          className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform mt-1 ${
            checked ? 'translate-x-6' : 'translate-x-1'
          }`}
        />
      </button>
    </div>
  );
}
