import {
  CheckCircle2,
  Code2,
  Database,
  Globe,
  ShieldCheck,
  Wrench,
  type LucideIcon,
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import { ShinyText } from './ShinyText';

const CATEGORY_ICONS: Record<string, LucideIcon> = {
  languages: Code2,
  web: Globe,
  databases: Database,
  testing: ShieldCheck,
  tools: Wrench,
};

export function SkillsSection() {
  const { ref, revealClass } = useRevealOnScroll<HTMLElement>();

  return (
    <section
      id="skills"
      ref={ref}
      className={`border-y border-slate-200/60 dark:border-cyan-500/15 bg-transparent ${revealClass}`}
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-700 dark:text-cyan-300">
              02 // Technical Arsenal
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-[-0.03em] sm:text-4xl">
              <ShinyText durationSeconds={3.5}>Skills Grouped by Layer</ShinyText>
            </h2>
          </div>
          <p className="max-w-md text-sm text-slate-700 dark:text-slate-200">
            Production-oriented technologies spanning frontend interfaces, API services, databases, testing, and cloud deployment.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PORTFOLIO_DATA.skillCategories.map((category) => {
            const Icon = CATEGORY_ICONS[category.id] ?? Code2;
            return (
              <article
                key={category.id}
                className="group rounded-2xl border border-slate-200/90 dark:border-cyan-400/20 bg-white/88 dark:bg-[#090f1d]/76 backdrop-blur-md p-6 shadow-sm hover:border-cyan-500/50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-600 dark:text-cyan-400">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-semibold text-slate-950 dark:text-white">
                    {category.name}
                  </h3>
                </div>

                <p className="mt-3 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                  {category.summary}
                </p>

                <ul className="mt-4 space-y-2">
                  {category.items.map((item) => (
                    <li
                      key={item.name}
                      className="flex items-center justify-between rounded-xl border border-slate-100 dark:border-slate-800/80 bg-slate-50 dark:bg-slate-900/60 px-3 py-2 text-xs"
                    >
                      <span className="inline-flex items-center gap-2 font-medium text-slate-800 dark:text-slate-200">
                        <CheckCircle2 className="h-3.5 w-3.5 text-cyan-600 dark:text-cyan-400 shrink-0" />
                        {item.name}
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        {item.level}
                      </span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
