import Link from 'next/link';
import { Logo } from './logo';
import { createClient } from '@/lib/supabase/server';

export async function Navbar() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-ink/70 backdrop-blur-xl">
      <div className="container-app flex h-16 items-center justify-between">
        <Logo />
        <nav className="hidden md:flex items-center gap-8 text-sm text-text-2">
          <Link href="/#tyokalut" className="hover:text-text">
            Työkalut
          </Link>
          <Link href="/#hinnoittelu" className="hover:text-text">
            Hinnoittelu
          </Link>
          <Link href="/#usein-kysytyt" className="hover:text-text">
            Usein kysytyt
          </Link>
        </nav>
        <div className="flex items-center gap-3">
          {user ? (
            <Link href="/kojelauta" className="btn btn-primary">
              Avaa kojelauta
            </Link>
          ) : (
            <>
              <Link href="/kirjaudu" className="btn btn-ghost">
                Kirjaudu
              </Link>
              <Link href="/rekisteroidy" className="btn btn-primary">
                Aloita ilmaiseksi
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
