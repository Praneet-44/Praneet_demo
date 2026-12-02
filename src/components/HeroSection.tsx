import { ArrowRight, Download, Github, Mail, Sparkles, Terminal } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

interface HeroSectionProps {
  onFocusTerminal: () => void;
}

export function HeroSection({ onFocusTerminal }: HeroSectionProps) {
  return (
    <section id="top" className="relative overflow-hidden border-b border-slate-200/70 dark:border-cyan-500/15">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-15" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-0 h-96 w-96 rounded-full bg-cyan-500/15 blur-3xl dark:bg-cyan-400/15"
      />

      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-300">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>{PORTFOLIO_DATA.owner.availability}</span>
            </div>

            <p className="mt-6 font-mono text-sm font-semibold uppercase tracking-widest text-cyan-700 dark:text-cyan-300">
              {PORTFOLIO_DATA.owner.role}
            </p>

            <h1 className="mt-3 text-4xl font-bold tracking-tight text-slate-950 dark:text-white dark:drop-shadow-[0_2px_18px_rgba(34,211,238,0.22)] sm:text-5xl lg:text-6xl">
              Hi, I&apos;m{' '}
              <span className="bg-gradient-to-r from-cyan-600 via-sky-500 to-emerald-500 dark:from-cyan-300 dark:via-sky-300 dark:to-emerald-300 bg-clip-text text-transparent">
                {PORTFOLIO_DATA.owner.name}
              </span>
              .
            </h1>

            <p className="mt-5 max-w-2xl text-base font-medium leading-relaxed text-slate-800 dark:text-slate-100 sm:text-lg">
              {PORTFOLIO_DATA.owner.headline}
            </p>

            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-700 dark:text-slate-200 sm:text-base">
              {PORTFOLIO_DATA.owner.objective}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                data-cursor="button"
                className="inline-flex items-center gap-2 rounded-xl bg-slate-900 dark:bg-cyan-400 px-5 py-3 text-sm font-semibold text-white dark:text-slate-950 shadow-lg shadow-cyan-500/10 hover:bg-slate-800 dark:hover:bg-cyan-300 transition-all"
              >
                <span>Explore Projects</span>
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href={PORTFOLIO_DATA.owner.resumePath}
                download={PORTFOLIO_DATA.owner.resumeFileName}
                data-cursor="button"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white/80 dark:bg-slate-900/80 px-5 py-3 text-sm font-semibold text-slate-800 dark:text-slate-100 hover:border-cyan-500/60 transition-all"
              >
                <Download className="h-4 w-4 text-cyan-600 dark:text-cyan-400" />
                <span>Download Resume</span>
              </a>

              <button
                type="button"
                onClick={onFocusTerminal}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300/80 dark:border-slate-800 bg-slate-100/80 dark:bg-slate-900/50 px-4 py-3 text-sm font-medium text-slate-700 dark:text-slate-300 hover:border-cyan-500/50 transition-colors"
              >
                <Terminal className="h-4 w-4 text-cyan-600 dark:text-cyan-400" />
                <span>Launch CLI</span>
              </button>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-5 text-sm text-slate-600 dark:text-slate-400">
              <a
                href={PORTFOLIO_DATA.owner.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors"
              >
                <Github className="h-4 w-4" />
                <span>github.com/Praneet-44</span>
              </a>
              <a
                href={`mailto:${PORTFOLIO_DATA.owner.email}`}
                className="inline-flex items-center gap-1.5 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors"
              >
                <Mail className="h-4 w-4" />
                <span>{PORTFOLIO_DATA.owner.email}</span>
              </a>
            </div>
          </div>

          {/* Interactive Engineer Snapshot Card */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-slate-200/90 dark:border-cyan-400/25 bg-white/88 dark:bg-[#090f1d]/78 backdrop-blur-md p-5 shadow-xl shadow-slate-900/5 dark:shadow-black/50">
              <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3.5">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                </div>
                <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                  praneet.profile.ts
                </span>
              </div>

              <pre className="mt-4 overflow-x-auto font-mono text-xs leading-6 text-slate-700 dark:text-slate-300">
                <code>{`const developer = {
  name: "Praneet K",
  role: "Full-Stack Developer",
  stack: ["React", "Next.js", "Node.js", "PostgreSQL", "Supabase"],
  internship: "Live Stream Technologies",
  research: "Cybersecurity in Digital Transformation",
  projectsShipped: 5,
  languages: ["English", "Tamil"],
};`}</code>
              </pre>

              <div className="mt-5 grid grid-cols-3 gap-3 border-t border-slate-200 dark:border-slate-800 pt-4">
                <div className="rounded-xl bg-slate-100 dark:bg-slate-900/80 p-3 text-center">
                  <div className="text-xl font-bold text-slate-950 dark:text-white">5</div>
                  <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    Case Studies
                  </div>
                </div>
                <div className="rounded-xl bg-slate-100 dark:bg-slate-900/80 p-3 text-center">
                  <div className="text-xl font-bold text-cyan-600 dark:text-cyan-400">3</div>
                  <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    DB Engines
                  </div>
                </div>
                <div className="rounded-xl bg-slate-100 dark:bg-slate-900/80 p-3 text-center">
                  <div className="inline-flex items-center gap-1 text-xl font-bold text-emerald-600 dark:text-emerald-400">
                    <Sparkles className="h-4 w-4" />
                    v2
                  </div>
                  <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    Upgrade Build
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
