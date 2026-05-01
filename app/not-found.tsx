import Link from 'next/link';
import { Logo } from '@/components/logo';

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="container-app py-6">
        <Logo href="/" />
      </header>
      <main className="flex-1 container-app flex items-center justify-center text-center">
        <div className="max-w-md">
          <p className="text-7xl font-extrabold accent mb-4">404</p>
          <h1 className="text-3xl font-bold mb-3">Sivua ei löytynyt</h1>
          <p className="text-text-2 mb-8">Hakemaasi sivua ei ole tai se on siirretty.</p>
          <Link href="/" className="btn btn-primary">
            Takaisin etusivulle
          </Link>
        </div>
      </main>
    </div>
  );
}
