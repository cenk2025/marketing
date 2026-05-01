import Link from 'next/link';
import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { Logo } from '@/components/logo';
import { Sidebar } from './sidebar';
import { logoutAction } from '../(auth)/actions';

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect('/kirjaudu');

  const { data: profile } = await supabase
    .from('profiles')
    .select('full_name, company')
    .eq('id', user.id)
    .maybeSingle();

  const displayName = profile?.full_name || user.email?.split('@')[0] || 'Käyttäjä';
  const initials = displayName.slice(0, 2).toUpperCase();

  return (
    <div className="min-h-screen flex">
      {/* Sidebar */}
      <aside className="hidden lg:flex w-72 flex-col bg-ink-1/60 border-r border-border sticky top-0 h-screen">
        <div className="p-6 border-b border-border">
          <Logo />
        </div>
        <Sidebar />
        <div className="p-4 border-t border-border">
          <div className="flex items-center gap-3 mb-3">
            <div className="h-9 w-9 rounded-full bg-gradient-brand text-ink font-bold text-sm flex items-center justify-center">
              {initials}
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold truncate">{displayName}</p>
              <p className="text-xs text-text-3 truncate">{user.email}</p>
            </div>
          </div>
          <form action={logoutAction}>
            <button type="submit" className="btn btn-ghost w-full justify-start text-sm">
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
              Kirjaudu ulos
            </button>
          </form>
        </div>
      </aside>

      {/* Mobile top bar */}
      <div className="lg:hidden fixed top-0 inset-x-0 z-30 h-14 bg-ink/80 backdrop-blur-xl border-b border-border flex items-center justify-between px-5">
        <Logo />
        <Link href="/kojelauta" className="text-xs text-text-2 hover:text-text">
          Kojelauta
        </Link>
      </div>

      <main className="flex-1 lg:ml-0 pt-14 lg:pt-0 min-w-0">
        <div className="container-app py-8 lg:py-12">{children}</div>
      </main>
    </div>
  );
}
