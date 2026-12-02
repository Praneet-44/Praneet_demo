import { Award, BookOpen, Briefcase, Calendar, CheckCircle2, FileText } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import { ShinyText } from './ShinyText';

export function ExperienceSection() {
  const { ref, revealClass } = useRevealOnScroll<HTMLElement>();

  return (
    <section
      id="experience"
      ref={ref}
      className={`border-y border-slate-200/60 dark:border-cyan-500/15 bg-transparent ${revealClass}`}
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div>
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-700 dark:text-cyan-300">
            04 // Experience, Research & Credentials
          </span>
          <h2 className="mt-2 text-3xl font-bold tracking-[-0.03em] sm:text-4xl">
            <ShinyText durationSeconds={3.6}>Internship, Publications &amp; Certifications</ShinyText>
          </h2>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          {/* Experience + Publication */}
          <div className="space-y-6 lg:col-span-7">
            {PORTFOLIO_DATA.experiences.map((exp) => (
              <article
                key={exp.organization}
                className="rounded-2xl border border-slate-200/90 dark:border-cyan-400/20 bg-white/88 dark:bg-[#090f1d]/76 backdrop-blur-md p-6 shadow-sm"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-600 dark:text-cyan-400">
                      <Briefcase className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-slate-950 dark:text-white">
                        {exp.role}
                      </h3>
                      <p className="text-sm font-medium text-cyan-700 dark:text-cyan-400">
                        {exp.organization}
                      </p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 dark:border-slate-700 px-3 py-1 font-mono text-xs text-slate-600 dark:text-slate-300">
                    <Calendar className="h-3.5 w-3.5" />
                    {exp.period}
                  </span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {exp.summary}
                </p>

                <ul className="mt-4 space-y-2">
                  {exp.highlights.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300"
                    >
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-500" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}

            {/* Publication */}
            {PORTFOLIO_DATA.publications.map((pub) => (
              <article
                key={pub.title}
                className="rounded-2xl border border-slate-200/90 dark:border-cyan-400/20 bg-white/88 dark:bg-[#090f1d]/76 backdrop-blur-md p-6 shadow-sm"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                    <BookOpen className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                      {pub.topic}
                    </span>
                    <h3 className="text-lg font-bold text-slate-950 dark:text-white">
                      {pub.title}
                    </h3>
                  </div>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {pub.abstract}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {pub.keywords.map((kw) => (
                    <span
                      key={kw}
                      className="rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-2.5 py-0.5 font-mono text-[11px] text-slate-700 dark:text-slate-300"
                    >
                      {kw}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>

          {/* Certifications & Achievements */}
          <div className="lg:col-span-5">
            <article className="h-full rounded-2xl border border-slate-200/90 dark:border-cyan-400/20 bg-white/88 dark:bg-[#090f1d]/76 backdrop-blur-md p-6 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400">
                  <Award className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-950 dark:text-white">
                    Certifications & Events
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Verified training, scores, and technical participation
                  </p>
                </div>
              </div>

              <div className="mt-5 space-y-3.5">
                {PORTFOLIO_DATA.certifications.map((cert) => (
                  <div
                    key={cert.title}
                    className="rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-900/60 p-4"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-cyan-700 dark:text-cyan-400">
                        <FileText className="h-3 w-3" />
                        {cert.kind}
                      </span>
                      <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                        {cert.date}
                      </span>
                    </div>
                    <h4 className="mt-1.5 text-sm font-semibold text-slate-900 dark:text-slate-100">
                      {cert.title}
                    </h4>
                    <div className="mt-1 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 dark:text-slate-400">
                      <span>{cert.issuer}</span>
                      {cert.score && (
                        <span className="rounded bg-emerald-500/15 px-2 py-0.5 font-mono text-[11px] font-medium text-emerald-700 dark:text-emerald-300">
                          {cert.score}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
