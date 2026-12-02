'use client';

import type { CSSProperties, ReactNode } from 'react';

interface ShinyTextProps {
  children: ReactNode;
  /** Duration in seconds for one full conveyor pass (approx. 3s for headlines) */
  durationSeconds?: number;
  /** Optional variant: 'headline' uses softer wider sheen; 'pill' uses crisp narrow sheen */
  variant?: 'headline' | 'pill';
  /** Base text color classes so the permanent underlying layer stays legible */
  baseClassName?: string;
  className?: string;
}

export function ShinyText({
  children,
  durationSeconds = 3,
  variant = 'headline',
  baseClassName = 'text-slate-900/90 dark:text-white/85',
  className = '',
}: ShinyTextProps) {
  const style = (
    variant === 'pill'
      ? { '--shiny-pill-duration': `${durationSeconds}s` }
      : { '--shiny-duration': `${durationSeconds}s` }
  ) as unknown as CSSProperties;

  const overlayClass =
    variant === 'pill' ? 'shiny-pill-overlay' : 'shiny-text-overlay';

  return (
    <span className={`relative inline-block ${className}`}>
      <span className={baseClassName}>{children}</span>
      <span
        aria-hidden="true"
        style={style}
        className={`pointer-events-none absolute inset-0 select-none ${overlayClass}`}
      >
        {children}
      </span>
    </span>
  );
}

interface ShinyPillProps {
  children: string;
  durationSeconds?: number;
  className?: string;
}

export function ShinyPill({
  children,
  durationSeconds = 2,
  className = '',
}: ShinyPillProps) {
  return (
    <div
      className={`inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-black/75 px-4 py-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_8px_24px_rgba(0,0,0,0.6)] backdrop-blur-md ${className}`}
    >
      <span
        aria-hidden="true"
        className="shiny-dot-pulse h-2 w-2 shrink-0 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.9)]"
      />
      <ShinyText
        variant="pill"
        durationSeconds={durationSeconds}
        baseClassName="text-white/70"
        className="text-[11px] font-bold uppercase tracking-[0.22em]"
      >
        {children}
      </ShinyText>
    </div>
  );
}

export function isShinyQueryActive(): boolean {
  if (typeof window === 'undefined') return false;
  const params = new URLSearchParams(window.location.search);
  return params.has('shiny') || params.has('text-effect');
}

export function LightInMotionStage() {
  return (
    <main
      data-testid="light-in-motion-stage"
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-black px-6 py-16 text-white selection:bg-emerald-500/30"
    >
      {/* Nearly invisible technical grid faded toward outer edges */}
      <div aria-hidden="true" className="bg-tech-grid-fade pointer-events-none absolute inset-0" />

      {/* Very subtle green glow behind the central content */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[38rem] w-[38rem] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(34,197,94,0.12) 0%, rgba(16,185,129,0.04) 45%, transparent 74%)',
        }}
      />

      {/* Minimal outer-edge metadata */}
      <div className="pointer-events-none absolute inset-x-6 top-6 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.24em] text-white/45 sm:inset-x-10 sm:top-8">
        <span>MICRO INTERACTION SERIES</span>
        <span>LIGHT PASS 06</span>
      </div>

      <div className="pointer-events-none absolute inset-x-6 bottom-6 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.24em] text-white/45 sm:inset-x-10 sm:bottom-8">
        <span>CONTINUOUS SHEEN</span>
        <span className="inline-flex items-center gap-2 text-white/60">
          <span className="shiny-dot-pulse h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(74,222,128,0.9)]" />
          <span>LOOP ACTIVE</span>
        </span>
      </div>

      {/* Central Editorial Content */}
      <div className="relative z-10 mx-auto flex max-w-6xl flex-col items-center text-center">
        <p className="font-mono text-[10px] font-medium uppercase tracking-[0.34em] text-white/55 sm:text-xs">
          CONTINUOUS LUMINOUS TYPOGRAPHY
        </p>

        <div className="mt-5">
          <ShinyPill durationSeconds={2}>NEW MOTION DROP</ShinyPill>
        </div>

        <h1 className="mt-9 text-[clamp(3rem,10vw,9.25rem)] font-bold leading-[0.94] tracking-[-0.045em]">
          <ShinyText durationSeconds={3} baseClassName="text-white/80">
            LIGHT IN MOTION
          </ShinyText>
        </h1>

        <p className="mt-8 max-w-xl text-sm leading-relaxed text-white/55 sm:text-base">
          A continuous reflection moves smoothly across the label and headline without stopping between passes.
        </p>
      </div>
    </main>
  );
}
