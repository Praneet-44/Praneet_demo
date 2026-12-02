import { GraduationCap, Languages, Sparkles, UserCheck } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import { ShinyText } from './ShinyText';

export function AboutSection() {
  const { ref, revealClass } = useRevealOnScroll<HTMLElement>();

  return (
    <section
      id="about"
      ref={ref}
      className={`mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 ${revealClass}`}
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-700 dark:text-cyan-300">
            01 // About Me
          </span>
          <h2 className="mt-2 text-3xl font-bold tracking-[-0.03em] sm:text-4xl">
            <ShinyText durationSeconds={3.4}>Engineering Mindset &amp; Background</ShinyText>
          </h2>
        </div>
        <p className="max-w-md text-sm text-slate-700 dark:text-slate-200">
          Combining full-stack execution with clear communication and a continuous focus on accessibility and security.
        </p>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {/* Objective */}
        <article className="rounded-2xl border border-slate-200/90 dark:border-cyan-400/20 bg-white/88 dark:bg-[#090f1d]/76 backdrop-blur-md p-6 shadow-sm">
          <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-600 dark:text-cyan-400">
            <UserCheck className="h-5 w-5" />
          </div>
          <h3 className="mt-4 text-lg font-semibold text-slate-950 dark:text-white">
            Career Objective
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            {PORTFOLIO_DATA.owner.objective}
          </p>
        </article>

        {/* Languages & Soft Skills */}
        <article className="rounded-2xl border border-slate-200/90 dark:border-cyan-400/20 bg-white/88 dark:bg-[#090f1d]/76 backdrop-blur-md p-6 shadow-sm">
          <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
            <Languages className="h-5 w-5" />
          </div>
          <h3 className="mt-4 text-lg font-semibold text-slate-950 dark:text-white">
            Languages & Soft Skills
          </h3>

          <div className="mt-3 space-y-2">
            {PORTFOLIO_DATA.about.languages.map((lang) => (
              <div
                key={lang.name}
                className="flex items-center justify-between rounded-xl bg-slate-100 dark:bg-slate-900/80 px-3 py-2 text-xs"
              >
                <span className="font-semibold text-slate-900 dark:text-white">{lang.name}</span>
                <span className="text-slate-500 dark:text-slate-400">{lang.proficiency}</span>
              </div>
            ))}
          </div>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {PORTFOLIO_DATA.about.softSkills.map((skill) => (
              <span
                key={skill}
                className="inline-flex items-center gap-1 rounded-full border border-slate-200 dark:border-slate-700/80 bg-slate-50 dark:bg-slate-900 px-2.5 py-1 text-[11px] font-medium text-slate-700 dark:text-slate-300"
              >
                <Sparkles className="h-3 w-3 text-cyan-500" />
                {skill}
              </span>
            ))}
          </div>
        </article>

        {/* Education */}
        <article className="rounded-2xl border border-slate-200/90 dark:border-cyan-400/20 bg-white/88 dark:bg-[#090f1d]/76 backdrop-blur-md p-6 shadow-sm md:col-span-2 lg:col-span-1">
          <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400">
            <GraduationCap className="h-5 w-5" />
          </div>
          <h3 className="mt-4 text-lg font-semibold text-slate-950 dark:text-white">
            Education & Foundations
          </h3>
          {PORTFOLIO_DATA.about.education.map((edu) => (
            <div key={edu.degree} className="mt-3 space-y-2">
              <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                {edu.degree}
              </p>
              <p className="font-mono text-xs text-cyan-700 dark:text-cyan-400">
                {edu.institution} • {edu.period}
              </p>
              <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                Focus Areas: {edu.focus}
              </p>
            </div>
          ))}
        </article>
      </div>
    </section>
  );
}
