'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { TOOLS, CATEGORY_LABELS, toolsByCategory } from '@/lib/tools/registry';

const MAIN_LINKS = [
  {
    href: '/kojelauta',
    label: 'Yleiskatsaus',
    icon: (
      <path d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
    ),
  },
  {
    href: '/kojelauta/yritys',
    label: 'Yritysprofiili',
    icon: <path d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0H5m14 0h2m-2 0v-7a1 1 0 00-1-1h-2m-9 8H3m2 0v-9a1 1 0 011-1h2m0 0V9a1 1 0 011-1h2a1 1 0 011 1v3m0 0h2a1 1 0 011 1v8" />,
  },
  {
    href: '/kojelauta/historia',
    label: 'Tuotosten historia',
    icon: <path d="M12 8v4l3 3M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />,
  },
];

export function Sidebar() {
  const pathname = usePathname();
  const grouped = toolsByCategory();
  const categories = Object.keys(grouped) as Array<keyof typeof grouped>;

  const isActive = (href: string) => {
    if (href === '/kojelauta') return pathname === '/kojelauta';
    return pathname.startsWith(href);
  };

  return (
    <nav className="flex-1 overflow-y-auto p-4 space-y-6">
      <div className="space-y-1">
        {MAIN_LINKS.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={cn(
              'flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors',
              isActive(link.href)
                ? 'bg-cyan-soft text-cyan border border-cyan-border'
                : 'text-text-2 hover:text-text hover:bg-white/5',
            )}
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              {link.icon}
            </svg>
            {link.label}
          </Link>
        ))}
      </div>

      {categories.map((cat) => {
        const tools = grouped[cat];
        if (!tools.length) return null;
        return (
          <div key={cat}>
            <h4 className="text-[10px] font-semibold uppercase tracking-widest text-text-3 mb-2 px-3">
              {CATEGORY_LABELS[cat]}
            </h4>
            <div className="space-y-0.5">
              {tools.map((tool) => {
                const href = `/kojelauta/tyokalut/${tool.slug}`;
                const active = pathname === href;
                return (
                  <Link
                    key={tool.slug}
                    href={href}
                    className={cn(
                      'flex items-center gap-3 rounded-lg px-3 py-1.5 text-sm transition-colors',
                      active
                        ? 'bg-violet-soft text-violet'
                        : 'text-text-2 hover:text-text hover:bg-white/5',
                    )}
                  >
                    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d={tool.icon} />
                    </svg>
                    <span className="truncate">{tool.shortName}</span>
                  </Link>
                );
              })}
            </div>
          </div>
        );
      })}
    </nav>
  );
}
