import { ArrowUp, Github, Mail } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export function Footer() {
  return (
    <footer className="border-t border-slate-200/70 dark:border-cyan-500/20 bg-slate-50/75 dark:bg-[#05080f]/60 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 text-xs text-slate-700 dark:text-slate-200 sm:flex-row sm:px-6">
        <p>
          &copy; {new Date().getFullYear()} {PORTFOLIO_DATA.owner.name}. Built with React, TypeScript &amp; Tailwind CSS.
        </p>
        <div className="flex items-center gap-4">
          <a
            href={PORTFOLIO_DATA.owner.portfolioRepo}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 hover:text-cyan-600 dark:hover:text-cyan-400"
          >
            <Github className="h-3.5 w-3.5" />
            <span>Source Repo</span>
          </a>
          <a
            href={`mailto:${PORTFOLIO_DATA.owner.email}`}
            className="inline-flex items-center gap-1 hover:text-cyan-600 dark:hover:text-cyan-400"
          >
            <Mail className="h-3.5 w-3.5" />
            <span>Email</span>
          </a>
          <a
            href="#top"
            className="inline-flex items-center gap-1 font-medium text-slate-800 dark:text-slate-200 hover:text-cyan-600 dark:hover:text-cyan-400"
          >
            <ArrowUp className="h-3.5 w-3.5" />
            <span>Top</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
