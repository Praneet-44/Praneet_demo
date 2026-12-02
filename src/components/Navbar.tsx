import { useState } from 'react';
import {
  Download,
  Menu,
  Moon,
  MousePointer2,
  Sparkles,
  Sun,
  Terminal,
  X,
} from 'lucide-react';
import { PORTFOLIO_DATA, type ThemeMode } from '../data/portfolioData';

interface NavbarProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  cursorEnabled: boolean;
  onToggleCursor: () => void;
  terminalVisible: boolean;
  onToggleTerminal: () => void;
  glitchBgEnabled: boolean;
  onToggleGlitchBg: () => void;
}

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Terminal', href: '#terminal' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar({
  theme,
  onToggleTheme,
  cursorEnabled,
  onToggleCursor,
  terminalVisible,
  onToggleTerminal,
  glitchBgEnabled,
  onToggleGlitchBg,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 dark:border-slate-800/80 bg-slate-50/85 dark:bg-[#07090f]/85 backdrop-blur-md">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 rounded-lg bg-cyan-600 px-3 py-2 text-xs font-semibold text-white"
      >
        Skip to main content
      </a>

      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <a
          href="#top"
          className="group flex items-center gap-2.5 text-slate-900 dark:text-slate-50"
          data-cursor="pointer"
          data-cursor-label="TOP"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-cyan-500/30 bg-slate-900 dark:bg-slate-900 text-sm font-bold text-cyan-400 shadow-sm transition-transform group-hover:scale-105">
            PK
          </span>
          <div className="leading-tight">
            <span className="block font-semibold tracking-tight text-sm sm:text-base">
              {PORTFOLIO_DATA.owner.name}
            </span>
            <span className="block font-mono text-[11px] text-slate-500 dark:text-slate-400">
              v2.0 // full-stack
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              data-cursor="pointer"
              data-cursor-label="GO"
              className="rounded-lg px-3 py-1.5 text-sm font-medium text-slate-600 hover:text-slate-950 hover:bg-slate-200/60 dark:text-slate-300 dark:hover:text-white dark:hover:bg-slate-800/70 transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Controls */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleCursor}
            aria-pressed={cursorEnabled}
            title={cursorEnabled ? 'Disable custom cursor' : 'Enable custom cursor'}
            aria-label={cursorEnabled ? 'Disable custom cursor' : 'Enable custom cursor'}
            className={`hidden sm:inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors ${
              cursorEnabled
                ? 'border-cyan-500/40 bg-cyan-500/10 text-cyan-700 dark:text-cyan-300'
                : 'border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-200/60 dark:hover:bg-slate-800'
            }`}
          >
            <MousePointer2 className="h-3.5 w-3.5" />
            <span className="hidden xl:inline">Cursor</span>
          </button>

          <button
            type="button"
            onClick={onToggleGlitchBg}
            aria-pressed={glitchBgEnabled}
            title={glitchBgEnabled ? 'Pause glitch background' : 'Enable glitch background'}
            aria-label={glitchBgEnabled ? 'Pause glitch background' : 'Enable glitch background'}
            className={`hidden sm:inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors ${
              glitchBgEnabled
                ? 'border-cyan-500/40 bg-cyan-500/10 text-cyan-700 dark:text-cyan-300'
                : 'border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-200/60 dark:hover:bg-slate-800'
            }`}
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span className="hidden xl:inline">Glitch</span>
          </button>

          <button
            type="button"
            onClick={onToggleTerminal}
            aria-pressed={terminalVisible}
            title={terminalVisible ? 'Hide interactive terminal' : 'Show interactive terminal'}
            aria-label={terminalVisible ? 'Hide interactive terminal' : 'Show interactive terminal'}
            className={`hidden sm:inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors ${
              terminalVisible
                ? 'border-cyan-500/40 bg-cyan-500/10 text-cyan-700 dark:text-cyan-300'
                : 'border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-200/60 dark:hover:bg-slate-800'
            }`}
          >
            <Terminal className="h-3.5 w-3.5" />
            <span className="hidden xl:inline">CLI</span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-300 dark:border-slate-700 bg-white/70 dark:bg-slate-900/70 text-slate-700 dark:text-slate-200 hover:border-cyan-500/50 transition-colors"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4 text-slate-700" />}
          </button>

          <a
            href={PORTFOLIO_DATA.owner.resumePath}
            download={PORTFOLIO_DATA.owner.resumeFileName}
            data-cursor="button"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-lg bg-slate-900 dark:bg-cyan-400 px-3.5 py-2 text-xs font-semibold text-white dark:text-slate-950 hover:bg-slate-800 dark:hover:bg-cyan-300 transition-colors shadow-sm"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Resume</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex lg:hidden h-9 w-9 items-center justify-center rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#07090f] px-4 py-4">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-200/70 dark:hover:bg-slate-800/80"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="mt-4 pt-3 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onToggleCursor}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-200"
            >
              <MousePointer2 className="h-3.5 w-3.5" />
              Cursor: {cursorEnabled ? 'On' : 'Off'}
            </button>
            <button
              type="button"
              onClick={onToggleGlitchBg}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-200"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Glitch: {glitchBgEnabled ? 'On' : 'Off'}
            </button>
            <button
              type="button"
              onClick={onToggleTerminal}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-200"
            >
              <Terminal className="h-3.5 w-3.5" />
              CLI: {terminalVisible ? 'On' : 'Off'}
            </button>
            <a
              href={PORTFOLIO_DATA.owner.resumePath}
              download={PORTFOLIO_DATA.owner.resumeFileName}
              className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 dark:bg-cyan-400 px-3.5 py-2 text-xs font-semibold text-white dark:text-slate-950"
            >
              <Download className="h-3.5 w-3.5" />
              Download Resume
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
