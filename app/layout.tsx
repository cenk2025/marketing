import type { Metadata } from 'next';
import { Inter, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { CookieConsent } from '@/components/cookie-consent';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-jakarta',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'VoonIQ Markkinointistudio — Tekoälypohjaiset markkinointityökalut',
  description:
    'Konvertoivaa markkinointia muutamassa minuutissa. Verkkosivutekstit, sähköpostit, mainokset, SEO-auditit ja kasvustrategiat — kaikki yhdessä työpöydässä.',
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL ?? 'http://localhost:3000'),
  openGraph: {
    title: 'VoonIQ Markkinointistudio',
    description: 'Tekoälypohjaiset markkinointityökalut suomalaisille yrityksille.',
    locale: 'fi_FI',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fi" className={`${inter.variable} ${jakarta.variable}`}>
      <body>
        {children}
        <CookieConsent />
      </body>
    </html>
  );
}
