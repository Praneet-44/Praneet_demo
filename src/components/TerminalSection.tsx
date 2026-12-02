import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from 'react';
import { EyeOff, Terminal as TerminalIcon } from 'lucide-react';
import { PORTFOLIO_DATA, type ThemeMode } from '../data/portfolioData';
import { ShinyText } from './ShinyText';

interface TerminalLine {
  id: number;
  kind: 'input' | 'output' | 'error' | 'accent';
  text: string;
}

interface TerminalSectionProps {
  visible: boolean;
  onToggleVisible: () => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
  cursorEnabled: boolean;
  onToggleCursor: () => void;
  glitchBgEnabled: boolean;
  onToggleGlitchBg: () => void;
  inputRef: React.RefObject<HTMLInputElement>;
}

const AVAILABLE_COMMANDS = [
  'help',
  'about',
  'projects',
  'skills',
  'experience',
  'publications',
  'contact',
  'resume',
  'theme',
  'cursor',
  'glitch',
  'whoami',
  'ls',
  'clear',
];

const INITIAL_LINES: TerminalLine[] = [
  {
    id: 1,
    kind: 'accent',
    text: 'Praneet OS v2.0 — Interactive Portfolio CLI',
  },
  {
    id: 2,
    kind: 'output',
    text: 'Type "help" to list commands, or click a quick command chip below.',
  },
];

export function TerminalSection({
  visible,
  onToggleVisible,
  theme,
  onToggleTheme,
  cursorEnabled,
  onToggleCursor,
  glitchBgEnabled,
  onToggleGlitchBg,
  inputRef,
}: TerminalSectionProps) {
  const [lines, setLines] = useState<TerminalLine[]>(INITIAL_LINES);
  const [command, setCommand] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const outputContainerRef = useRef<HTMLDivElement | null>(null);
  const nextId = useRef(10);

  useEffect(() => {
    const el = outputContainerRef.current;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  }, [lines]);

  const appendLines = (newLines: Omit<TerminalLine, 'id'>[]) => {
    setLines((prev) => [
      ...prev,
      ...newLines.map((item) => ({ ...item, id: ++nextId.current })),
    ]);
  };

  const runCommand = (rawInput: string) => {
    const trimmed = rawInput.trim();
    if (!trimmed) return;

    const [cmd, ...args] = trimmed.toLowerCase().split(/\s+/);
    setHistory((prev) => [trimmed, ...prev]);
    setHistoryIndex(-1);

    if (cmd === 'clear') {
      setLines([]);
      return;
    }

    const entries: Omit<TerminalLine, 'id'>[] = [
      { kind: 'input', text: `visitor@praneet:~$ ${trimmed}` },
    ];

    switch (cmd) {
      case 'help':
        entries.push(
          { kind: 'accent', text: 'Available commands:' },
          { kind: 'output', text: '  about         - Summary, languages (English, Tamil), and objective' },
          { kind: 'output', text: '  projects      - List all 5 projects (use "project 1..5" for details)' },
          { kind: 'output', text: '  skills        - Grouped technical skills across stack layers' },
          { kind: 'output', text: '  experience    - Internship at Live Stream Technologies' },
          { kind: 'output', text: '  publications  - Cybersecurity research paper summary' },
          { kind: 'output', text: '  contact       - Email, GitHub, and contact section shortcut' },
          { kind: 'output', text: '  resume        - Trigger PDF resume download' },
          { kind: 'output', text: '  theme         - Toggle light / dark theme' },
          { kind: 'output', text: '  cursor        - Toggle custom cursor effect' },
          { kind: 'output', text: '  glitch        - Toggle Letter Glitch canvas background' },
          { kind: 'output', text: '  whoami | ls   - Quick environment info' },
          { kind: 'output', text: '  clear         - Clear terminal output' }
        );
        break;

      case 'about':
        entries.push(
          { kind: 'accent', text: `${PORTFOLIO_DATA.owner.name} — ${PORTFOLIO_DATA.owner.role}` },
          { kind: 'output', text: PORTFOLIO_DATA.owner.objective },
          { kind: 'output', text: 'Languages: English, Tamil' }
        );
        break;

      case 'projects':
        entries.push({ kind: 'accent', text: 'Projects (5):' });
        for (const p of PORTFOLIO_DATA.projects) {
          entries.push({
            kind: 'output',
            text: `  [${p.number}] ${p.title} (${p.techStack.join(', ')})`,
          });
        }
        entries.push({
          kind: 'output',
          text: 'Tip: run "project 3" to inspect a specific project.',
        });
        break;

      case 'project': {
        const index = Number(args[0]) - 1;
        const proj = PORTFOLIO_DATA.projects[index];
        if (!proj) {
          entries.push({
            kind: 'error',
            text: `Project not found. Try "project 1" through "project ${PORTFOLIO_DATA.projects.length}".`,
          });
        } else {
          entries.push(
            { kind: 'accent', text: `[${proj.number}] ${proj.title}` },
            { kind: 'output', text: proj.description },
            { kind: 'output', text: `Stack: ${proj.techStack.join(' • ')}` },
            { kind: 'output', text: `GitHub: ${proj.githubUrl}` }
          );
        }
        break;
      }

      case 'skills':
        entries.push({ kind: 'accent', text: 'Technical Skills:' });
        for (const cat of PORTFOLIO_DATA.skillCategories) {
          entries.push({
            kind: 'output',
            text: `  ${cat.name}: ${cat.items.map((i) => i.name).join(', ')}`,
          });
        }
        break;

      case 'experience':
        for (const exp of PORTFOLIO_DATA.experiences) {
          entries.push(
            { kind: 'accent', text: `${exp.role} @ ${exp.organization}` },
            { kind: 'output', text: exp.summary }
          );
        }
        break;

      case 'publications':
        for (const pub of PORTFOLIO_DATA.publications) {
          entries.push(
            { kind: 'accent', text: `${pub.topic}: ${pub.title}` },
            { kind: 'output', text: pub.abstract }
          );
        }
        break;

      case 'contact':
        entries.push(
          { kind: 'accent', text: 'Contact Channels:' },
          { kind: 'output', text: `  Email:  ${PORTFOLIO_DATA.owner.email}` },
          { kind: 'output', text: `  GitHub: ${PORTFOLIO_DATA.owner.github}` },
          { kind: 'output', text: '  Form:   Scroll to #contact below to send a direct message.' }
        );
        break;

      case 'resume': {
        const link = document.createElement('a');
        link.href = PORTFOLIO_DATA.owner.resumePath;
        link.download = PORTFOLIO_DATA.owner.resumeFileName;
        document.body.appendChild(link);
        link.click();
        link.remove();
        entries.push({
          kind: 'accent',
          text: `Downloading ${PORTFOLIO_DATA.owner.resumeFileName}...`,
        });
        break;
      }

      case 'theme':
        onToggleTheme();
        entries.push({
          kind: 'accent',
          text: `Switched theme to ${theme === 'dark' ? 'light' : 'dark'} mode.`,
        });
        break;

      case 'cursor':
        onToggleCursor();
        entries.push({
          kind: 'accent',
          text: `Custom cursor ${cursorEnabled ? 'disabled' : 'enabled'}.`,
        });
        break;

      case 'glitch':
      case 'bg':
        onToggleGlitchBg();
        entries.push({
          kind: 'accent',
          text: `Letter Glitch background ${glitchBgEnabled ? 'paused' : 'enabled'}.`,
        });
        break;

      case 'whoami':
        entries.push({
          kind: 'output',
          text: 'guest — welcome to Praneet K’s interactive developer portfolio.',
        });
        break;

      case 'ls':
        entries.push({
          kind: 'output',
          text: 'about.md  skills.json  projects/  experience.log  publication.pdf  contact.sh',
        });
        break;

      default:
        entries.push({
          kind: 'error',
          text: `Command "${trimmed}" not recognized. Type "help" to see all available commands.`,
        });
    }

    appendLines(entries);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    runCommand(command);
    setCommand('');
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (history.length === 0) return;
      const next = Math.min(historyIndex + 1, history.length - 1);
      setHistoryIndex(next);
      setCommand(history[next] ?? '');
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex <= 0) {
        setHistoryIndex(-1);
        setCommand('');
      } else {
        const next = historyIndex - 1;
        setHistoryIndex(next);
        setCommand(history[next] ?? '');
      }
    } else if (e.key === 'Tab') {
      const current = command.trim().toLowerCase();
      if (!current) return;
      const match = AVAILABLE_COMMANDS.find((c) => c.startsWith(current));
      if (match) {
        e.preventDefault();
        setCommand(match);
      }
    }
  };

  return (
    <section id="terminal" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-700 dark:text-cyan-300">
            05 // Interactive CLI
          </span>
          <h2 className="mt-2 text-3xl font-bold tracking-[-0.03em] sm:text-4xl">
            <ShinyText durationSeconds={3.1}>Developer Terminal</ShinyText>
          </h2>
        </div>
        <button
          type="button"
          onClick={onToggleVisible}
          className="inline-flex w-fit items-center gap-1.5 rounded-lg border border-slate-300 dark:border-cyan-400/25 bg-white/80 dark:bg-[#090f1d]/75 backdrop-blur-sm px-3 py-1.5 text-xs font-medium text-slate-800 dark:text-slate-200 hover:border-cyan-500/50"
        >
          <EyeOff className="h-3.5 w-3.5" />
          <span>{visible ? 'Hide Terminal' : 'Show Terminal'}</span>
        </button>
      </div>

      {visible ? (
        <div className="mt-8 overflow-hidden rounded-2xl border border-slate-300 dark:border-cyan-400/25 bg-[#090f1d]/88 backdrop-blur-md text-slate-100 shadow-2xl">
          {/* Terminal Window Chrome */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-[#0f1626] px-4 py-3">
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-rose-500/80" />
              <span className="h-3 w-3 rounded-full bg-amber-400/80" />
              <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
              <span className="ml-2 inline-flex items-center gap-1.5 font-mono text-xs text-slate-400">
                <TerminalIcon className="h-3.5 w-3.5 text-cyan-400" />
                visitor@praneet-portfolio:~
              </span>
            </div>
            <span className="font-mono text-[11px] text-slate-500">
              Tab to autocomplete • ↑/↓ history
            </span>
          </div>

          {/* Output Area */}
          <div
            ref={outputContainerRef}
            aria-live="polite"
            className="h-72 overflow-y-auto px-4 py-4 font-mono text-xs leading-6 sm:px-6 sm:text-sm"
            onClick={() => inputRef.current?.focus()}
          >
            {lines.map((line) => (
              <div
                key={line.id}
                className={
                  line.kind === 'input'
                    ? 'text-cyan-300 font-semibold'
                    : line.kind === 'error'
                      ? 'text-rose-400'
                      : line.kind === 'accent'
                        ? 'text-emerald-300 font-semibold'
                        : 'text-slate-300'
                }
              >
                {line.text}
              </div>
            ))}
          </div>

          {/* Input Form */}
          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-slate-800 bg-[#0d1320] px-4 py-3 sm:px-6"
          >
            <label htmlFor="cli-input" className="font-mono text-xs font-semibold text-cyan-400 sm:text-sm shrink-0">
              visitor@praneet:~$
            </label>
            <input
              id="cli-input"
              ref={inputRef}
              type="text"
              value={command}
              onChange={(e) => setCommand(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder='Type a command (e.g. "help", "projects", "skills")...'
              autoComplete="off"
              spellCheck={false}
              className="w-full bg-transparent font-mono text-xs text-white placeholder-slate-500 focus:outline-none sm:text-sm"
            />
            <button
              type="submit"
              className="rounded-md bg-cyan-500/20 px-3 py-1 font-mono text-xs font-semibold text-cyan-300 hover:bg-cyan-500/30"
            >
              Run
            </button>
          </form>

          {/* Quick Command Chips */}
          <div className="flex flex-wrap items-center gap-2 border-t border-slate-800/80 bg-[#0a0f19] px-4 py-3 sm:px-6">
            <span className="font-mono text-[11px] text-slate-500">Quick run:</span>
            {['help', 'about', 'projects', 'skills', 'experience', 'contact', 'clear'].map((quick) => (
              <button
                key={quick}
                type="button"
                onClick={() => runCommand(quick)}
                className="rounded-md border border-slate-700/80 bg-slate-900 px-2.5 py-1 font-mono text-[11px] text-slate-300 hover:border-cyan-400/60 hover:text-cyan-300 transition-colors"
              >
                {quick}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="mt-6 rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 p-6 text-sm text-slate-600 dark:text-slate-400">
          Interactive terminal is hidden for focused reading. Click &ldquo;Show Terminal&rdquo; anytime to explore via CLI.
        </div>
      )}
    </section>
  );
}
