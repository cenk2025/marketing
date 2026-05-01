import Link from 'next/link';
import { cn } from '@/lib/utils';

export function Logo({
  className,
  href = '/',
}: {
  className?: string;
  href?: string | null;
}) {
  const inner = (
    <span className={cn('inline-flex items-center gap-2 font-display font-extrabold text-lg tracking-tight', className)}>
      <span className="relative inline-flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-brand text-ink shadow-glow-cyan">
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 4l8 16 8-16" />
          <path d="M9 12h6" />
        </svg>
      </span>
      <span>
        Voon<span className="accent">IQ</span>
      </span>
    </span>
  );
  if (!href) return inner;
  return <Link href={href}>{inner}</Link>;
}
