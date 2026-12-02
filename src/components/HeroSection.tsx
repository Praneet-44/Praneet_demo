import { ArrowRight, Download, Github, Mail, Terminal } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { ShinyPill, ShinyText } from './ShinyText';

interface HeroSectionProps {
  onFocusTerminal: () => void;
}

export function HeroSection({ onFocusTerminal }: HeroSectionProps) {
  return (
    <section
      id="top"
      className="relative flex min-h-[calc(100vh-6rem)] items-center justify-center overflow-hidden border-b border-slate-200/70 dark:border-white/[0.08]"
    >
      {/* Subtle central emerald ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[30rem] w-[30rem] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(34,197,94,0.12) 0%, rgba(16,185,129,0.04) 48%, transparent 74%)',
        }}
      />

      <div className="relative mx-auto flex max-w-4xl flex-col items-center px-4 py-20 text-center sm:px-6 sm:py-28">
        <p className="font-mono text-[11px] font-medium uppercase tracking-[0.3em] text-slate-600 dark:text-white/60">
          {PORTFOLIO_DATA.owner.role}
        </p>

        <div className="mt-5">
          <ShinyPill durationSeconds={2}>
            {PORTFOLIO_DATA.owner.availability}
          </ShinyPill>
        </div>

        <h1 className="mt-8 text-[clamp(3.25rem,9vw,6.5rem)] font-bold leading-[0.95] tracking-[-0.045em] text-slate-950 dark:text-white">
          <ShinyText
            durationSeconds={3}
            baseClassName="text-slate-950/90 dark:text-white/85"
          >
            {PORTFOLIO_DATA.owner.name}
          </ShinyText>
        </h1>

        <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-700 dark:text-slate-300 sm:text-lg">
          {PORTFOLIO_DATA.owner.headline}
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
          <a
            href="#projects"
            data-cursor="button"
            className="inline-flex items-center gap-2 rounded-full bg-slate-950 dark:bg-white px-6 py-3 text-sm font-semibold text-white dark:text-slate-950 shadow-[0_10px_30px_rgba(0,0,0,0.25)] hover:bg-slate-800 dark:hover:bg-zinc-200 transition-all"
          >
            <span>Explore Projects</span>
            <ArrowRight className="h-4 w-4" />
          </a>

          <a
            href={PORTFOLIO_DATA.owner.resumePath}
            download={PORTFOLIO_DATA.owner.resumeFileName}
            data-cursor="button"
            className="inline-flex items-center gap-2 rounded-full border border-slate-300 dark:border-white/15 bg-white/80 dark:bg-black/65 px-6 py-3 text-sm font-semibold text-slate-800 dark:text-white/90 backdrop-blur-md hover:border-emerald-500/50 transition-all"
          >
            <Download className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
            <span>Download Resume</span>
          </a>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-6 font-mono text-xs text-slate-600 dark:text-white/55">
          <a
            href={PORTFOLIO_DATA.owner.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-slate-950 dark:hover:text-white transition-colors"
          >
            <Github className="h-3.5 w-3.5" />
            <span>GitHub</span>
          </a>
          <span aria-hidden="true" className="text-slate-300 dark:text-white/20">
            /
          </span>
          <a
            href={`mailto:${PORTFOLIO_DATA.owner.email}`}
            className="inline-flex items-center gap-1.5 hover:text-slate-950 dark:hover:text-white transition-colors"
          >
            <Mail className="h-3.5 w-3.5" />
            <span>{PORTFOLIO_DATA.owner.email}</span>
          </a>
          <span aria-hidden="true" className="text-slate-300 dark:text-white/20">
            /
          </span>
          <button
            type="button"
            onClick={onFocusTerminal}
            className="inline-flex items-center gap-1.5 hover:text-slate-950 dark:hover:text-white transition-colors"
          >
            <Terminal className="h-3.5 w-3.5" />
            <span>Launch CLI</span>
          </button>
        </div>
      </div>
    </section>
  );
}
