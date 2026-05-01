import Link from 'next/link';
import { Logo } from '@/components/logo';

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="container-app py-6">
        <Logo href="/" />
      </header>
      <main className="flex-1 container-app flex items-center justify-center pb-12">
        <div className="w-full max-w-md">{children}</div>
      </main>
      <footer className="container-app py-6 text-xs text-text-3 text-center">
        © {new Date().getFullYear()} VoonIQ ·{' '}
        <Link href="/tietosuoja" className="hover:text-text-2">
          Tietosuoja
        </Link>{' '}
        ·{' '}
        <Link href="/kayttoehdot" className="hover:text-text-2">
          Käyttöehdot
        </Link>
      </footer>
    </div>
  );
}
