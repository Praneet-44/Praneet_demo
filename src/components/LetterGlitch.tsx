'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';

export interface LetterGlitchProps {
  /** Palette used for glitched/active characters */
  glitchColors?: string[];
  /** Milliseconds between glitch mutation waves */
  glitchSpeed?: number;
  /** Smooth color interpolation between character states */
  smooth?: boolean;
  /** Dark radial edge vignette for editorial depth and text contrast */
  outerVignette?: boolean;
  /** Subtle center radial scrim when overlaid with foreground typography */
  centerVignette?: boolean;
  /** Render lightweight mode (auto-enabled when ?card is in URL) */
  cardMode?: boolean;
  /** Show restrained Kexsio editorial stage chrome (e.g. for standalone ?card gallery view) */
  showStageChrome?: boolean;
  /** Pause canvas motion while keeping the rendered frame */
  paused?: boolean;
  /** Theme surface adaptation */
  variant?: 'dark' | 'light';
  /** Optional custom glyph set */
  characters?: string;
  className?: string;
}

interface GlyphCell {
  char: string;
  color: string;
  startColor: string;
  targetColor: string;
  colorProgress: number;
  alpha: number;
  targetAlpha: number;
}

interface RgbColor {
  r: number;
  g: number;
  b: number;
}

const DEFAULT_CHARACTERS =
  'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789$#@%&*+=<>[]{}/\\|~^';

const DEFAULT_DARK_COLORS = ['#0F172A', '#1E293B', '#0E7490', '#22D3EE', '#10B981'];
const DEFAULT_LIGHT_COLORS = ['#CBD5E1', '#94A3B8', '#0891B2', '#0284C7', '#059669'];

function parseHexToRgb(hex: string): RgbColor | null {
  const normalized = hex.replace('#', '').trim();
  const full =
    normalized.length === 3
      ? normalized
          .split('')
          .map((ch) => ch + ch)
          .join('')
      : normalized;

  if (full.length !== 6) return null;
  const num = Number.parseInt(full, 16);
  if (Number.isNaN(num)) return null;

  return {
    r: (num >> 16) & 255,
    g: (num >> 8) & 255,
    b: num & 255,
  };
}

function interpolateRgb(start: RgbColor, end: RgbColor, factor: number): string {
  const t = Math.max(0, Math.min(1, factor));
  const r = Math.round(start.r + (end.r - start.r) * t);
  const g = Math.round(start.g + (end.g - start.g) * t);
  const b = Math.round(start.b + (end.b - start.b) * t);
  return `rgb(${r}, ${g}, ${b})`;
}

export function isCardQueryActive(): boolean {
  if (typeof window === 'undefined') return false;
  const params = new URLSearchParams(window.location.search);
  return params.has('card');
}

export function LetterGlitch({
  glitchColors,
  glitchSpeed = 55,
  smooth = true,
  outerVignette = true,
  centerVignette = false,
  cardMode,
  showStageChrome = false,
  paused = false,
  variant = 'dark',
  characters = DEFAULT_CHARACTERS,
  className = '',
}: LetterGlitchProps) {
  const reducedMotion = useReducedMotion();
  const [detectedCardMode] = useState<boolean>(() =>
    cardMode !== undefined ? cardMode : isCardQueryActive()
  );
  const isCard = cardMode ?? detectedCardMode;

  const palette = useMemo(() => {
    if (glitchColors && glitchColors.length > 0) return glitchColors;
    return variant === 'light' ? DEFAULT_LIGHT_COLORS : DEFAULT_DARK_COLORS;
  }, [glitchColors, variant]);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const cellsRef = useRef<GlyphCell[]>([]);
  const gridRef = useRef({ columns: 0, rows: 0, cellWidth: 14, cellHeight: 22 });
  const rafRef = useRef<number | null>(null);
  const lastGlitchTimeRef = useRef<number>(0);
  const lastFrameTimeRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let ctx: CanvasRenderingContext2D | null = null;
    try {
      ctx = canvas.getContext('2d');
    } catch {
      ctx = null;
    }
    if (!ctx) return;

    const glyphList = Array.from(characters);
    const pickChar = () =>
      glyphList[Math.floor(Math.random() * glyphList.length)] ?? '0';

    const pickColor = () => {
      // Bias slightly toward deeper muted tones for an editorial, non-noisy stage
      const roll = Math.random();
      if (roll < 0.56) return palette[0] ?? '#1E293B';
      if (roll < 0.8) return palette[1] ?? palette[0] ?? '#1E293B';
      return palette[Math.floor(Math.random() * palette.length)] ?? '#22D3EE';
    };

    const pickAlpha = () => {
      if (variant === 'light') {
        return 0.14 + Math.random() * 0.24;
      }
      return 0.18 + Math.random() * 0.54;
    };

    const fontSize = isCard ? 14 : 15;
    const cellWidth = isCard ? 15 : 13;
    const cellHeight = isCard ? 22 : 21;

    const buildGrid = (width: number, height: number) => {
      const columns = Math.max(1, Math.ceil(width / cellWidth));
      const rows = Math.max(1, Math.ceil(height / cellHeight));
      gridRef.current = { columns, rows, cellWidth, cellHeight };

      const total = columns * rows;
      cellsRef.current = Array.from({ length: total }, () => {
        const initialColor = pickColor();
        const initialAlpha = pickAlpha();
        return {
          char: pickChar(),
          color: initialColor,
          startColor: initialColor,
          targetColor: initialColor,
          colorProgress: 1,
          alpha: initialAlpha,
          targetAlpha: initialAlpha,
        };
      });
    };

    const drawGrid = (width: number, height: number) => {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);
      ctx.font = `500 ${fontSize}px "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace`;
      ctx.textBaseline = 'top';

      const { columns, cellWidth: cw, cellHeight: ch } = gridRef.current;
      const cells = cellsRef.current;

      for (let i = 0; i < cells.length; i++) {
        const cell = cells[i];
        if (!cell) continue;
        const x = (i % columns) * cw;
        const y = Math.floor(i / columns) * ch;

        ctx.globalAlpha = cell.alpha;
        ctx.fillStyle = cell.color;
        ctx.fillText(cell.char, x, y);
      }
      ctx.globalAlpha = 1;
    };

    const resizeCanvas = () => {
      const parent = canvas.parentElement;
      if (!parent) return;

      const rect = parent.getBoundingClientRect();
      const width = Math.max(1, Math.floor(rect.width || window.innerWidth));
      const height = Math.max(1, Math.floor(rect.height || window.innerHeight));
      const dpr = isCard ? 1 : Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildGrid(width, height);
      drawGrid(width, height);
    };

    const mutateCells = () => {
      const cells = cellsRef.current;
      if (cells.length === 0) return;

      const ratio = isCard ? 0.025 : 0.04;
      const updateCount = Math.max(1, Math.floor(cells.length * ratio));

      for (let i = 0; i < updateCount; i++) {
        const index = Math.floor(Math.random() * cells.length);
        const cell = cells[index];
        if (!cell) continue;

        cell.char = pickChar();
        cell.startColor = cell.targetColor;
        cell.targetColor = pickColor();
        cell.targetAlpha = pickAlpha();

        if (!smooth) {
          cell.color = cell.targetColor;
          cell.startColor = cell.targetColor;
          cell.alpha = cell.targetAlpha;
          cell.colorProgress = 1;
        } else {
          cell.colorProgress = 0;
        }
      }
    };

    const stepSmoothTransitions = () => {
      let changed = false;
      const cells = cellsRef.current;
      const step = isCard ? 0.1 : 0.07;

      for (let i = 0; i < cells.length; i++) {
        const cell = cells[i];
        if (!cell || cell.colorProgress >= 1) continue;

        cell.colorProgress = Math.min(1, cell.colorProgress + step);
        const startRgb = parseHexToRgb(cell.startColor);
        const endRgb = parseHexToRgb(cell.targetColor);

        if (startRgb && endRgb) {
          cell.color = interpolateRgb(startRgb, endRgb, cell.colorProgress);
        } else if (cell.colorProgress >= 1) {
          cell.color = cell.targetColor;
        }
        cell.alpha += (cell.targetAlpha - cell.alpha) * step;
        changed = true;
      }

      return changed;
    };

    resizeCanvas();

    let resizeTimer: number | undefined;
    const handleResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(resizeCanvas, 120);
    };
    window.addEventListener('resize', handleResize);

    if (paused || reducedMotion) {
      return () => {
        window.removeEventListener('resize', handleResize);
        window.clearTimeout(resizeTimer);
      };
    }

    const effectiveSpeed = isCard ? Math.max(glitchSpeed, 85) : glitchSpeed;
    const minFrameGap = isCard ? 42 : 16; // ~24fps in ?card iframe mode, 60fps in full mode

    const tick = (now: number) => {
      if (now - lastFrameTimeRef.current >= minFrameGap) {
        lastFrameTimeRef.current = now;
        let dirty = false;

        if (now - lastGlitchTimeRef.current >= effectiveSpeed) {
          mutateCells();
          lastGlitchTimeRef.current = now;
          dirty = true;
        }

        if (smooth && stepSmoothTransitions()) {
          dirty = true;
        }

        if (dirty) {
          const parent = canvas.parentElement;
          const width = parent ? parent.clientWidth || window.innerWidth : window.innerWidth;
          const height = parent ? parent.clientHeight || window.innerHeight : window.innerHeight;
          drawGrid(width, height);
        }
      }

      rafRef.current = window.requestAnimationFrame(tick);
    };

    rafRef.current = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.clearTimeout(resizeTimer);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, [characters, glitchSpeed, isCard, palette, paused, reducedMotion, smooth, variant]);

  const stageBgClass =
    variant === 'light' ? 'bg-[#f8fafc]' : 'bg-[#05070c]';

  return (
    <div
      data-testid="letter-glitch-stage"
      data-card-mode={isCard ? 'true' : 'false'}
      className={`relative h-full w-full overflow-hidden select-none ${stageBgClass} ${className}`}
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="block h-full w-full"
      />

      {outerVignette && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              variant === 'light'
                ? 'radial-gradient(circle at 50% 45%, rgba(248,250,252,0.18) 25%, rgba(248,250,252,0.88) 100%)'
                : 'radial-gradient(circle at 50% 45%, rgba(5,7,12,0.12) 22%, rgba(5,7,12,0.9) 100%)',
          }}
        />
      )}

      {centerVignette && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              variant === 'light'
                ? 'radial-gradient(circle at 50% 50%, rgba(248,250,252,0.72) 0%, rgba(248,250,252,0) 64%)'
                : 'radial-gradient(circle at 50% 50%, rgba(5,7,12,0.78) 0%, rgba(5,7,12,0) 64%)',
          }}
        />
      )}

      {showStageChrome && (
        <div className="pointer-events-none absolute inset-0 flex flex-col justify-between p-5 sm:p-8">
          <div className="flex items-center justify-between">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/50 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-slate-300 backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
              <span>Kexsio // Letter Glitch</span>
            </div>
            {!isCard && (
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-500">
                Canvas Stage
              </span>
            )}
          </div>

          <div className="flex items-end justify-between">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-cyan-400/80">
                Editorial Motion Primitive
              </p>
              <h1 className="mt-1 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                Letter Glitch
              </h1>
            </div>
            <span className="font-mono text-[10px] text-slate-500">
              {isCard ? 'card-mode' : 'full-stage'}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
