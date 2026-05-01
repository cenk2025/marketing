'use client';

import { useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { deleteRunAction } from './actions';

export function DeleteButton({ id }: { id: string }) {
  const [pending, startTransition] = useTransition();
  const router = useRouter();

  return (
    <button
      onClick={() => {
        if (!confirm('Poistetaanko tämä tuotos pysyvästi?')) return;
        startTransition(async () => {
          const res = await deleteRunAction(id);
          if (res.ok) router.push('/kojelauta/historia');
          else alert(res.error ?? 'Poisto epäonnistui.');
        });
      }}
      disabled={pending}
      className="btn btn-ghost text-xs text-red-300 hover:text-red-200 hover:bg-red-500/10"
    >
      {pending ? 'Poistetaan…' : 'Poista'}
    </button>
  );
}
