import Link from 'next/link';
import { CATEGORY_LABELS, toolsByCategory } from '@/lib/tools/registry';

export const metadata = { title: 'Työkalut · VoonIQ' };

export default function ToolsIndex() {
  const grouped = toolsByCategory();
  const categories = Object.keys(grouped) as Array<keyof typeof grouped>;

  return (
    <div className="space-y-8">
      <div>
        <p className="text-xs uppercase tracking-wider text-text-3 mb-2">Työkalut</p>
        <h1 className="text-3xl sm:text-4xl font-extrabold mb-3">Markkinointityökalut</h1>
        <p className="text-text-2 max-w-2xl">
          Valitse työkalu kategorian mukaan. Jokainen tuottaa valmista, julkaisukelpoista sisältöä.
        </p>
      </div>

      <div className="space-y-10">
        {categories.map((cat) => (
          <div key={cat}>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-text-3 mb-3">
              {CATEGORY_LABELS[cat]}
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {grouped[cat].map((tool) => (
                <Link
                  key={tool.slug}
                  href={`/kojelauta/tyokalut/${tool.slug}`}
                  className="glass-card glass-card-hover p-5 group"
                >
                  <div className="flex items-start gap-3">
                    <div className="h-10 w-10 flex-shrink-0 rounded-xl bg-cyan-soft border border-cyan-border flex items-center justify-center text-cyan">
                      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d={tool.icon} />
                      </svg>
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-display font-bold mb-1 group-hover:text-cyan transition-colors">
                        {tool.name}
                      </h3>
                      <p className="text-sm text-text-2 leading-relaxed">{tool.description}</p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
