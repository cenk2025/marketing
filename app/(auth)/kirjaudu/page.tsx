import Link from 'next/link';
import { LoginForm } from './form';

export const metadata = { title: 'Kirjaudu sisään · VoonIQ' };

export default function LoginPage() {
  return (
    <div className="glass-card p-8 animate-fade-up">
      <h1 className="text-3xl font-extrabold mb-2">Tervetuloa takaisin</h1>
      <p className="text-text-2 mb-8">Kirjaudu sisään jatkaaksesi markkinointistudioon.</p>
      <LoginForm />
      <p className="mt-6 text-sm text-text-2 text-center">
        Eikö sinulla ole vielä tiliä?{' '}
        <Link href="/rekisteroidy" className="text-cyan hover:underline font-semibold">
          Rekisteröidy ilmaiseksi
        </Link>
      </p>
    </div>
  );
}
