import Link from 'next/link';
import { SignupForm } from './form';

export const metadata = { title: 'Luo tili · VoonIQ' };

export default function SignupPage() {
  return (
    <div className="glass-card p-8 animate-fade-up">
      <h1 className="text-3xl font-extrabold mb-2">Luo VoonIQ-tili</h1>
      <p className="text-text-2 mb-8">
        14 päivää ilmaiseksi · Ei luottokorttia · Peruuta milloin vain.
      </p>
      <SignupForm />
      <p className="mt-6 text-sm text-text-2 text-center">
        Sinulla on jo tili?{' '}
        <Link href="/kirjaudu" className="text-cyan hover:underline font-semibold">
          Kirjaudu sisään
        </Link>
      </p>
      <p className="mt-4 text-xs text-text-3 text-center leading-relaxed">
        Rekisteröitymällä hyväksyt{' '}
        <Link href="/kayttoehdot" className="text-text-2 hover:underline">
          käyttöehdot
        </Link>{' '}
        ja{' '}
        <Link href="/tietosuoja" className="text-text-2 hover:underline">
          tietosuojaselosteen
        </Link>
        .
      </p>
    </div>
  );
}
