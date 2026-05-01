import Link from 'next/link';
import { Logo } from './logo';

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-border bg-ink-1/60 mt-20">
      <div className="container-app py-12">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2 space-y-4">
            <Logo />
            <p className="text-sm text-text-2 max-w-sm">
              Tekoälypohjainen markkinointistudio: tekstit, sähköpostit, mainokset, SEO ja
              strategia — kaikki yhdessä työpöydässä, suomeksi.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-text-3 mb-3">
              Tuote
            </h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/#tyokalut" className="text-text-2 hover:text-text">Työkalut</Link></li>
              <li><Link href="/#hinnoittelu" className="text-text-2 hover:text-text">Hinnoittelu</Link></li>
              <li><Link href="/kirjaudu" className="text-text-2 hover:text-text">Kirjaudu</Link></li>
              <li><Link href="/rekisteroidy" className="text-text-2 hover:text-text">Rekisteröidy</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-text-3 mb-3">
              Lakitiedot
            </h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/tietosuoja" className="text-text-2 hover:text-text">Tietosuojaseloste</Link></li>
              <li><Link href="/evasteet" className="text-text-2 hover:text-text">Evästekäytäntö</Link></li>
              <li><Link href="/kayttoehdot" className="text-text-2 hover:text-text">Käyttöehdot</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-text-3">
          <p>
            © {year} VoonIQ Markkinointistudio. Sovellus kuuluu{' '}
            <a
              href="https://voon.fi"
              target="_blank"
              rel="noopener noreferrer"
              className="text-cyan hover:underline"
            >
              VoonIQ:lle (voon.fi)
            </a>
            .
          </p>
          <p>Tehty Suomessa.</p>
        </div>
      </div>
    </footer>
  );
}
