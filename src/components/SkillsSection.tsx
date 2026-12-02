import { useState } from 'react';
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
import { CoverflowCarousel } from './CoverflowCarousel';
import { ShinyText } from './ShinyText';

const CATEGORY_ICONS: Record<string, LucideIcon> = {
  languages: Code2,
  web: Globe,
  databases: Database,
  testing: ShieldCheck,
  tools: Wrench,
};

const LAYER_ACCENTS: Record<string, string> = {
  languages: 'from-emerald-500/20 via-cyan-500/10 to-transparent',
  web: 'from-cyan-500/20 via-sky-500/10 to-transparent',
  databases: 'from-sky-500/20 via-emerald-500/10 to-transparent',
  testing: 'from-emerald-400/20 via-teal-500/10 to-transparent',
  tools: 'from-cyan-400/20 via-emerald-500/10 to-transparent',
};

export function SkillsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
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
            Navigate each stack layer across frontend, backend, databases, testing, and deployment platforms.
          </p>
        </div>

        <div className="mt-10">
          <CoverflowCarousel
            items={PORTFOLIO_DATA.skillCategories}
            activeIndex={activeIndex}
            onChangeIndex={setActiveIndex}
            getKey={(cat) => cat.id}
            ariaLabel="Technical skills coverflow"
            renderCenterCard={(category, index) => {
              const Icon = CATEGORY_ICONS[category.id] ?? Code2;
              const accent = LAYER_ACCENTS[category.id] ?? LAYER_ACCENTS.languages;
              return (
                <article className="relative flex h-[410px] sm:h-[430px] flex-col justify-between overflow-hidden rounded-3xl border border-slate-300/70 dark:border-white/15 bg-[#080c15]/95 p-6 sm:p-8 shadow-[0_24px_60px_rgba(0,0,0,0.45)] backdrop-blur-md">
                  {/* Subtle Editorial Glow */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${accent}`}
                  />
                  <div aria-hidden="true" className="bg-tech-grid-fade pointer-events-none absolute inset-0 opacity-60" />

                  <div className="relative z-10 flex items-center justify-between">
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-emerald-300/90">
                      Layer {String(index + 1).padStart(2, '0')}
                    </span>
                    <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-white/15 bg-white/5 text-emerald-300">
                      <Icon className="h-5 w-5" />
                    </div>
                  </div>

                  <div className="relative z-10 my-auto py-3">
                    <h3 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                      {category.name}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-slate-300 sm:text-sm">
                      {category.summary}
                    </p>

                    <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                      {category.items.map((item) => (
                        <li
                          key={item.name}
                          className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.06] px-3 py-2 text-xs backdrop-blur-sm"
                        >
                          <span className="inline-flex items-center gap-2 font-medium text-white">
                            <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                            <span>{item.name}</span>
                          </span>
                          <span className="font-mono text-[10px] uppercase tracking-wider text-emerald-300/85">
                            {item.level}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="relative z-10 flex items-center justify-between border-t border-white/10 pt-3 font-mono text-[11px] text-slate-400">
                    <span>{category.items.length} Technologies</span>
                    <span>Use arrows or click side cards</span>
                  </div>
                </article>
              );
            }}
            renderSideCard={(category, index) => {
              const Icon = CATEGORY_ICONS[category.id] ?? Code2;
              const accent = LAYER_ACCENTS[category.id] ?? LAYER_ACCENTS.languages;
              return (
                <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#080c15]/90 p-3.5">
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 bg-gradient-to-b ${accent}`}
                  />
                  <div className="relative z-10 flex items-center justify-between">
                    <span className="font-mono text-[10px] font-semibold text-white/75">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <Icon className="h-4 w-4 text-emerald-300/85" />
                  </div>

                  <div className="relative z-10">
                    <h3 className="text-xs font-semibold leading-snug text-white/90">
                      {category.name}
                    </h3>
                    <p className="mt-1 font-mono text-[10px] text-slate-400">
                      {category.items.length} tools
                    </p>
                  </div>
                </div>
              );
            }}
          />
        </div>
      </div>
    </section>
  );
}
