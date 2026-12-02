import { useEffect, useRef, useState } from 'react';
import {
  Award,
  Bookmark,
  Download,
  Home,
  Layers,
  Mail,
  Moon,
  MousePointer2,
  Settings,
  Sparkles,
  Sun,
  Terminal,
  User,
  type LucideIcon,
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

interface DockLink {
  id: string;
  label: string;
  href: string;
  icon: LucideIcon;
}

const DOCK_LINKS: DockLink[] = [
  { id: 'top', label: 'Home', href: '#top', icon: Home },
  { id: 'about', label: 'About', href: '#about', icon: User },
  { id: 'skills', label: 'Skills', href: '#skills', icon: Bookmark },
  { id: 'projects', label: 'Projects', href: '#projects', icon: Layers },
  { id: 'experience', label: 'Experience', href: '#experience', icon: Award },
  { id: 'terminal', label: 'Terminal', href: '#terminal', icon: Terminal },
  { id: 'contact', label: 'Contact', href: '#contact', icon: Mail },
];

const TOTAL_SLOTS = DOCK_LINKS.length + 1; // +1 for Settings menu button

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
  const [activeId, setActiveId] = useState<string>('top');
  const [settingsOpen, setSettingsOpen] = useState(false);
  const dockRef = useRef<HTMLDivElement | null>(null);

  // Sync active spotlight item as user scrolls through sections
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const handleScroll = () => {
      const scrollY = window.scrollY + 180;
      let current = 'top';
      for (const item of DOCK_LINKS) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= scrollY) {
          current = item.id;
        }
      }
      setActiveId(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close settings menu on outside click or Escape
  useEffect(() => {
    if (!settingsOpen) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSettingsOpen(false);
    };
    const handleClickOutside = (e: MouseEvent) => {
      if (dockRef.current && !dockRef.current.contains(e.target as Node)) {
        setSettingsOpen(false);
      }
    };

    window.addEventListener('keydown', handleKey);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [settingsOpen]);

  const activeLinkIndex = DOCK_LINKS.findIndex((item) => item.id === activeId);
  const activeSlot = settingsOpen
    ? DOCK_LINKS.length
    : activeLinkIndex >= 0
      ? activeLinkIndex
      : 0;

  return (
    <header className="sticky top-4 z-50 flex justify-center px-3 sm:px-6 pointer-events-none">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only pointer-events-auto focus:fixed focus:left-4 focus:top-4 focus:z-50 rounded-lg bg-cyan-600 px-3 py-2 text-xs font-semibold text-white"
      >
        Skip to main content
      </a>

      <div ref={dockRef} className="pointer-events-auto relative">
        {/* Floating Spotlight Dock */}
        <nav
          aria-label="Primary navigation"
          className="relative overflow-hidden rounded-[20px] border border-slate-300/25 dark:border-white/[0.06] bg-white/10 dark:bg-[#05070c]/20 backdrop-blur-[1.5px]"
        >
          {/* Sliding Top Lamp + Downward Spotlight Cone */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 transition-transform duration-300 ease-out"
            style={{
              width: `${100 / TOTAL_SLOTS}%`,
              transform: `translateX(${activeSlot * 100}%)`,
            }}
          >
            {/* Top light bar */}
            <div className="mx-auto h-[3.5px] w-8 sm:w-10 rounded-b-full bg-emerald-500 dark:bg-green-300 shadow-[0_0_12px_rgba(16,185,129,0.55)] dark:shadow-[0_0_16px_rgba(134,239,172,0.95)]" />

            {/* Soft trapezoidal downward spotlight beam */}
            <div
              className="mx-auto h-full w-full opacity-90 dark:hidden"
              style={{
                clipPath: 'polygon(22% 0%, 78% 0%, 100% 100%, 0% 100%)',
                background:
                  'linear-gradient(180deg, rgba(16,185,129,0.2) 0%, rgba(16,185,129,0.04) 72%, transparent 100%)',
              }}
            />
            <div
              className="mx-auto hidden h-full w-full dark:block"
              style={{
                clipPath: 'polygon(22% 0%, 78% 0%, 100% 100%, 0% 100%)',
                background:
                  'linear-gradient(180deg, rgba(134,239,172,0.28) 0%, rgba(74,222,128,0.06) 70%, transparent 100%)',
              }}
            />
          </div>

          {/* Icon Slots */}
          <div
            className="relative z-10 grid items-center"
            style={{ gridTemplateColumns: `repeat(${TOTAL_SLOTS}, minmax(0, 1fr))` }}
          >
            {DOCK_LINKS.map((item) => {
              const Icon = item.icon;
              const isActive = !settingsOpen && activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  aria-label={item.label}
                  title={item.label}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => {
                    setActiveId(item.id);
                    setSettingsOpen(false);
                  }}
                  data-cursor="pointer"
                  data-cursor-label={item.label.toUpperCase()}
                  className={`group relative flex h-12 w-[38px] items-center justify-center sm:h-14 sm:w-14 transition-colors duration-200 ${
                    isActive
                      ? 'text-emerald-700 dark:text-green-200 dark:drop-shadow-[0_0_10px_rgba(134,239,172,0.7)]'
                      : 'text-slate-600 hover:text-slate-950 dark:text-slate-300/65 dark:hover:text-green-100'
                  }`}
                >
                  <Icon className="h-[18px] w-[18px] sm:h-5 sm:w-5 stroke-[1.9]" />
                </a>
              );
            })}

            {/* Settings / Controls Trigger */}
            <button
              type="button"
              onClick={() => setSettingsOpen((prev) => !prev)}
              aria-expanded={settingsOpen}
              aria-haspopup="menu"
              aria-label="Open menu and settings"
              title="Menu & Settings"
              className={`relative flex h-12 w-[38px] items-center justify-center sm:h-14 sm:w-14 transition-colors duration-200 ${
                settingsOpen
                  ? 'text-emerald-700 dark:text-green-200 dark:drop-shadow-[0_0_10px_rgba(134,239,172,0.7)]'
                  : 'text-slate-600 hover:text-slate-950 dark:text-slate-300/65 dark:hover:text-green-100'
              }`}
            >
              <Settings
                className={`h-[18px] w-[18px] sm:h-5 sm:w-5 stroke-[1.9] transition-transform duration-300 ${
                  settingsOpen ? 'rotate-45' : ''
                }`}
              />
            </button>
          </div>
        </nav>

        {/* Sleek Floating Controls Menu */}
        {settingsOpen && (
          <div
            role="menu"
            aria-label="Site controls and quick actions"
            className="absolute right-0 mt-3 w-64 rounded-2xl border border-slate-200/40 dark:border-white/[0.08] bg-white/55 dark:bg-[#05070c]/55 p-3 shadow-lg backdrop-blur-md"
          >
            <div className="border-b border-slate-200 dark:border-white/[0.08] px-2 pb-2.5">
              <p className="text-xs font-semibold text-slate-950 dark:text-white">
                {PORTFOLIO_DATA.owner.name}
              </p>
              <p className="font-mono text-[10px] text-slate-500 dark:text-zinc-400">
                v2.0 // interface controls
              </p>
            </div>

            <div className="mt-2 space-y-1">
              <button
                type="button"
                role="menuitem"
                onClick={onToggleTheme}
                aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
                className="flex w-full items-center justify-between rounded-xl px-2.5 py-2 text-xs font-medium text-slate-700 dark:text-zinc-200 hover:bg-slate-100 dark:hover:bg-white/[0.06] transition-colors"
              >
                <span className="inline-flex items-center gap-2">
                  {theme === 'dark' ? (
                    <Sun className="h-3.5 w-3.5 text-amber-400" />
                  ) : (
                    <Moon className="h-3.5 w-3.5 text-slate-700" />
                  )}
                  <span>Theme</span>
                </span>
                <span className="font-mono text-[10px] uppercase text-slate-500 dark:text-zinc-400">
                  {theme}
                </span>
              </button>

              <button
                type="button"
                role="menuitem"
                onClick={onToggleGlitchBg}
                aria-pressed={glitchBgEnabled}
                aria-label={glitchBgEnabled ? 'Pause glitch background' : 'Enable glitch background'}
                className="flex w-full items-center justify-between rounded-xl px-2.5 py-2 text-xs font-medium text-slate-700 dark:text-zinc-200 hover:bg-slate-100 dark:hover:bg-white/[0.06] transition-colors"
              >
                <span className="inline-flex items-center gap-2">
                  <Sparkles className="h-3.5 w-3.5 text-emerald-500" />
                  <span>Glitch Background</span>
                </span>
                <span className="font-mono text-[10px] uppercase text-emerald-600 dark:text-emerald-400">
                  {glitchBgEnabled ? 'On' : 'Off'}
                </span>
              </button>

              <button
                type="button"
                role="menuitem"
                onClick={onToggleCursor}
                aria-pressed={cursorEnabled}
                aria-label={cursorEnabled ? 'Disable custom cursor' : 'Enable custom cursor'}
                className="flex w-full items-center justify-between rounded-xl px-2.5 py-2 text-xs font-medium text-slate-700 dark:text-zinc-200 hover:bg-slate-100 dark:hover:bg-white/[0.06] transition-colors"
              >
                <span className="inline-flex items-center gap-2">
                  <MousePointer2 className="h-3.5 w-3.5 text-cyan-500" />
                  <span>Custom Cursor</span>
                </span>
                <span className="font-mono text-[10px] uppercase text-slate-500 dark:text-zinc-400">
                  {cursorEnabled ? 'On' : 'Off'}
                </span>
              </button>

              <button
                type="button"
                role="menuitem"
                onClick={onToggleTerminal}
                aria-pressed={terminalVisible}
                aria-label={terminalVisible ? 'Hide interactive terminal' : 'Show interactive terminal'}
                className="flex w-full items-center justify-between rounded-xl px-2.5 py-2 text-xs font-medium text-slate-700 dark:text-zinc-200 hover:bg-slate-100 dark:hover:bg-white/[0.06] transition-colors"
              >
                <span className="inline-flex items-center gap-2">
                  <Terminal className="h-3.5 w-3.5 text-cyan-500" />
                  <span>Developer CLI</span>
                </span>
                <span className="font-mono text-[10px] uppercase text-slate-500 dark:text-zinc-400">
                  {terminalVisible ? 'On' : 'Off'}
                </span>
              </button>
            </div>

            <div className="mt-2 border-t border-slate-200 dark:border-white/[0.08] pt-2">
              <a
                href={PORTFOLIO_DATA.owner.resumePath}
                download={PORTFOLIO_DATA.owner.resumeFileName}
                onClick={() => setSettingsOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 dark:bg-white px-3 py-2 text-xs font-semibold text-white dark:text-black hover:bg-slate-800 dark:hover:bg-zinc-200 transition-colors"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Download Resume</span>
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
