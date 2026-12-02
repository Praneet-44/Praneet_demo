import { useMemo, useState } from 'react';
import { ArrowUpRight, ExternalLink, Github, Layers } from 'lucide-react';
import { PORTFOLIO_DATA, type ProjectItem } from '../data/portfolioData';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import { CoverflowCarousel } from './CoverflowCarousel';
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
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const { ref, revealClass } = useRevealOnScroll<HTMLElement>();

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') return PORTFOLIO_DATA.projects;
    const needle = activeFilter.toLowerCase();
    return PORTFOLIO_DATA.projects.filter((project) =>
      project.techStack.some((tech) => tech.toLowerCase().includes(needle))
    );
  }, [activeFilter]);

  const handleFilterChange = (filter: string) => {
    setActiveFilter(filter);
    setActiveIndex(0);
  };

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
          Browse the coverflow carousel, filter by stack, or open any project for its problem statement and architecture.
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
              onClick={() => handleFilterChange(filter)}
              aria-pressed={isActive}
              className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-all ${
                isActive
                  ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-950 shadow-sm'
                  : 'border border-slate-300 dark:border-white/15 bg-white/80 dark:bg-black/45 text-slate-700 dark:text-slate-300 hover:border-emerald-400/60 backdrop-blur-sm'
              }`}
            >
              {filter}
            </button>
          );
        })}
      </div>

      {/* Horizontal Coverflow Carousel */}
      {filteredProjects.length > 0 ? (
        <div className="mt-10">
          <CoverflowCarousel
            items={filteredProjects}
            activeIndex={activeIndex}
            onChangeIndex={setActiveIndex}
            getKey={(project) => project.id}
            ariaLabel="Projects coverflow"
            renderCenterCard={(project) => (
              <article
                data-cursor="card"
                data-cursor-label="VIEW"
                className="group relative flex h-[410px] sm:h-[430px] flex-col justify-between overflow-hidden rounded-3xl border border-slate-300/70 dark:border-white/15 bg-[#090d16] shadow-[0_24px_60px_rgba(0,0,0,0.45)]"
              >
                {/* Full-bleed Preview Artwork Backdrop */}
                <div className="absolute inset-0">
                  <ProjectArtwork type={project.previewType} />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#05070c] via-[#05070c]/82 to-[#05070c]/20" />
                </div>

                {/* Top Meta Row */}
                <div className="relative z-10 flex items-center justify-between p-5 sm:p-6">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/55 px-3 py-1 font-mono text-[11px] font-medium text-white/90 backdrop-blur-md">
                    <Layers className="h-3 w-3 text-emerald-400" />
                    <span>
                      {project.category} • {project.year}
                    </span>
                  </span>
                  <span
                    className={`rounded-full px-3 py-1 font-mono text-[11px] font-semibold backdrop-blur-md ${
                      project.status === 'v1 Archive'
                        ? 'border border-amber-400/35 bg-amber-500/20 text-amber-200'
                        : 'border border-emerald-400/35 bg-emerald-500/20 text-emerald-200'
                    }`}
                  >
                    {project.status}
                  </span>
                </div>

                {/* Bottom Editorial Overlay */}
                <div className="relative z-10 p-5 sm:p-7">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-emerald-300/90">
                    Project {project.number}
                  </p>
                  <h3 className="mt-1.5 text-2xl font-bold leading-tight tracking-tight text-white sm:text-3xl">
                    {project.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-300 sm:text-sm">
                    {project.tagline}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.techStack.slice(0, 5).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-white/15 bg-white/10 px-2 py-0.5 font-mono text-[11px] text-white/90 backdrop-blur-sm"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.techStack.length > 5 && (
                      <span className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 font-mono text-[11px] text-slate-300">
                        +{project.techStack.length - 5}
                      </span>
                    )}
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-emerald-200 transition-colors"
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
                        className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-black/50 text-white hover:border-emerald-400/60 hover:text-emerald-300"
                      >
                        <Github className="h-4 w-4" />
                      </a>
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${project.title} live site`}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-black/50 text-white hover:border-emerald-400/60 hover:text-emerald-300"
                        >
                          <ExternalLink className="h-4 w-4" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            )}
            renderSideCard={(project) => (
              <div className="relative flex h-full w-full flex-col justify-between p-3.5">
                <div className="absolute inset-0">
                  <ProjectArtwork type={project.previewType} />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#05070c]/95 via-[#05070c]/55 to-[#05070c]/35" />
                </div>

                <span className="relative z-10 w-fit rounded-full bg-black/65 px-2 py-0.5 font-mono text-[10px] font-semibold text-white/85">
                  #{project.number}
                </span>

                <div className="relative z-10">
                  <h3 className="line-clamp-3 text-xs font-semibold leading-snug text-white/90">
                    {project.title}
                  </h3>
                </div>
              </div>
            )}
          />
        </div>
      ) : (
        <div className="mt-8 rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 p-8 text-center">
          <p className="text-sm text-slate-600 dark:text-slate-400">
            No projects matched &ldquo;{activeFilter}&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => handleFilterChange('All')}
            className="mt-3 rounded-lg bg-slate-900 dark:bg-white px-4 py-2 text-xs font-semibold text-white dark:text-slate-950"
          >
            Reset Filter
          </button>
        </div>
      )}
    </section>
  );
}
