import { useMemo, useState } from 'react';
import { ArrowUpRight, ExternalLink, Github, Layers } from 'lucide-react';
import { PORTFOLIO_DATA, type ProjectItem } from '../data/portfolioData';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import { ProjectArtwork } from './ProjectArtwork';
import { ShinyText } from './ShinyText';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

const FILTER_OPTIONS = [
  'All',
  'React',
  'Node.js',
  'Next.js',
  'PostgreSQL',
  'MongoDB',
  'Supabase',
  'Tailwind CSS',
  'JavaScript',
] as const;

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<string>('All');
  const { ref, revealClass } = useRevealOnScroll<HTMLElement>();

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') return PORTFOLIO_DATA.projects;
    const needle = activeFilter.toLowerCase();
    return PORTFOLIO_DATA.projects.filter((project) =>
      project.techStack.some((tech) => tech.toLowerCase().includes(needle))
    );
  }, [activeFilter]);

  return (
    <section
      id="projects"
      ref={ref}
      className={`mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 ${revealClass}`}
    >
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-700 dark:text-cyan-300">
            03 // Selected Work
          </span>
          <h2 className="mt-2 text-3xl font-bold tracking-[-0.03em] sm:text-4xl">
            <ShinyText durationSeconds={3.2}>Projects &amp; Case Studies</ShinyText>
          </h2>
        </div>
        <p className="max-w-md text-sm text-slate-700 dark:text-slate-200">
          Filter by technology or open any project for its problem statement, architecture, and source links—including the v1 archive for comparison.
        </p>
      </div>

      {/* Filter Bar */}
      <div
        role="group"
        aria-label="Filter projects by technology"
        className="mt-8 flex flex-wrap items-center gap-2"
      >
        {FILTER_OPTIONS.map((filter) => {
          const isActive = activeFilter === filter;
          return (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              aria-pressed={isActive}
              className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-all ${
                isActive
                  ? 'bg-slate-900 dark:bg-cyan-400 text-white dark:text-slate-950 shadow-sm'
                  : 'border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0e131f] text-slate-700 dark:text-slate-300 hover:border-cyan-500/50'
              }`}
            >
              {filter}
            </button>
          );
        })}
      </div>

      {/* Project Grid */}
      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredProjects.map((project) => (
          <article
            key={project.id}
            data-cursor="card"
            data-cursor-label="VIEW"
            className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 dark:border-cyan-400/20 bg-white/88 dark:bg-[#090f1d]/78 backdrop-blur-md shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-cyan-500/50 hover:shadow-xl hover:shadow-cyan-500/10"
          >
            {/* Preview Visual */}
            <div className="relative aspect-[16/9] overflow-hidden border-b border-slate-200 dark:border-slate-800 bg-slate-900">
              <ProjectArtwork type={project.previewType} />

              <div className="absolute left-3 top-3 flex items-center gap-2">
                <span className="rounded-md bg-slate-950/80 px-2 py-0.5 font-mono text-[11px] font-semibold text-white backdrop-blur">
                  #{project.number}
                </span>
                <span
                  className={`rounded-md px-2 py-0.5 font-mono text-[11px] font-semibold backdrop-blur ${
                    project.status === 'v1 Archive'
                      ? 'bg-amber-500/20 text-amber-200 border border-amber-400/30'
                      : 'bg-cyan-500/20 text-cyan-200 border border-cyan-400/30'
                  }`}
                >
                  {project.status}
                </span>
              </div>

              {/* Hover quick preview overlay (IX-04) */}
              <div className="pointer-events-none absolute inset-0 flex items-end bg-gradient-to-t from-slate-950/90 via-slate-950/35 to-transparent p-4 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                <p className="text-xs leading-relaxed text-slate-200">
                  {project.tagline}
                </p>
              </div>
            </div>

            <div className="flex flex-1 flex-col p-5">
              <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                <span className="inline-flex items-center gap-1 font-mono">
                  <Layers className="h-3.5 w-3.5 text-cyan-600 dark:text-cyan-400" />
                  {project.category}
                </span>
                <span className="font-mono">{project.year}</span>
              </div>

              <h3 className="mt-2.5 text-lg font-bold text-slate-950 dark:text-white group-hover:text-cyan-600 dark:group-hover:text-cyan-300 transition-colors">
                {project.title}
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300 line-clamp-3">
                {project.description}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-slate-200 dark:border-slate-700/80 bg-slate-50 dark:bg-slate-900 px-2 py-0.5 font-mono text-[11px] font-medium text-slate-700 dark:text-slate-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-auto pt-5 flex items-center justify-between border-t border-slate-100 dark:border-slate-800/80">
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-700 dark:text-cyan-400 hover:underline"
                >
                  <span>Read Case Study</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>

                <div className="flex items-center gap-2">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${project.title} on GitHub`}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-cyan-500/50 hover:text-cyan-600 dark:hover:text-cyan-400"
                  >
                    <Github className="h-4 w-4" />
                  </a>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${project.title} live site`}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-cyan-500/50 hover:text-cyan-600 dark:hover:text-cyan-400"
                    >
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      {filteredProjects.length === 0 && (
        <div className="mt-8 rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 p-8 text-center">
          <p className="text-sm text-slate-600 dark:text-slate-400">
            No projects matched &ldquo;{activeFilter}&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => setActiveFilter('All')}
            className="mt-3 rounded-lg bg-slate-900 dark:bg-cyan-400 px-4 py-2 text-xs font-semibold text-white dark:text-slate-950"
          >
            Reset Filter
          </button>
        </div>
      )}
    </section>
  );
}
