import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface CustomCursorProps {
  enabled: boolean;
}

type CursorVariant = 'default' | 'pointer' | 'card' | 'button' | 'text';

export function CustomCursor({ enabled }: CustomCursorProps) {
  const reducedMotion = useReducedMotion();
  const [isFinePointer, setIsFinePointer] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [variant, setVariant] = useState<CursorVariant>('default');
  const [label, setLabel] = useState('');
  const [isPressed, setIsPressed] = useState(false);

  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const mouse = useRef({ x: -100, y: -100 });
  const ringPos = useRef({ x: -100, y: -100 });
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(pointer: fine)');
    const update = () => setIsFinePointer(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const active = enabled && isFinePointer && !reducedMotion;

  useEffect(() => {
    const root = document.documentElement;
    if (active) {
      root.classList.add('custom-cursor-active');
    } else {
      root.classList.remove('custom-cursor-active');
    }
    return () => root.classList.remove('custom-cursor-active');
  }, [active]);

  useEffect(() => {
    if (!active) return;

    const handleMove = (e: MouseEvent) => {
      mouse.current.x = e.clientX;
      mouse.current.y = e.clientY;
      setIsVisible(true);

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      }

      const target = e.target as HTMLElement | null;
      if (!target) return;

      const cursorTarget = target.closest<HTMLElement>('[data-cursor]');
      if (cursorTarget) {
        const type = (cursorTarget.dataset.cursor as CursorVariant) || 'pointer';
        const customLabel = cursorTarget.dataset.cursorLabel || '';
        setVariant(type);
        setLabel(customLabel);
        return;
      }

      if (target.closest('button, [role="button"]')) {
        setVariant('button');
        setLabel('');
        return;
      }

      if (target.closest('a')) {
        setVariant('pointer');
        setLabel('OPEN');
        return;
      }

      if (target.closest('input, textarea')) {
        setVariant('text');
        setLabel('');
        return;
      }

      setVariant('default');
      setLabel('');
    };

    const handleDown = () => setIsPressed(true);
    const handleUp = () => setIsPressed(false);
    const handleLeave = () => setIsVisible(false);

    window.addEventListener('mousemove', handleMove, { passive: true });
    window.addEventListener('mousedown', handleDown);
    window.addEventListener('mouseup', handleUp);
    document.addEventListener('mouseleave', handleLeave);

    const animate = () => {
      ringPos.current.x += (mouse.current.x - ringPos.current.x) * 0.18;
      ringPos.current.y += (mouse.current.y - ringPos.current.y) * 0.18;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringPos.current.x}px, ${ringPos.current.y}px, 0)`;
      }
      rafRef.current = window.requestAnimationFrame(animate);
    };

    rafRef.current = window.requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('mousedown', handleDown);
      window.removeEventListener('mouseup', handleUp);
      document.removeEventListener('mouseleave', handleLeave);
      if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current);
    };
  }, [active]);

  if (!active || !isVisible) return null;

  const ringDimensions =
    variant === 'card'
      ? 'h-16 w-16 border-cyan-400 bg-cyan-400/15 backdrop-blur-[2px]'
      : variant === 'button'
        ? 'h-12 w-12 border-cyan-400 bg-cyan-400/10'
        : variant === 'pointer'
          ? 'h-12 w-12 border-cyan-400/80 bg-cyan-400/10'
          : variant === 'text'
            ? 'h-7 w-1.5 rounded-sm border-cyan-400 bg-cyan-400/30'
            : 'h-8 w-8 border-slate-400/60 dark:border-cyan-300/50';

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden"
    >
      <div
        ref={ringRef}
        className={`fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 rounded-full border transition-[width,height,background-color,border-color,border-radius] duration-150 ease-out flex items-center justify-center ${ringDimensions} ${
          isPressed ? 'scale-90' : 'scale-100'
        }`}
      >
        {label && (
          <span className="font-mono text-[9px] font-semibold tracking-widest text-cyan-600 dark:text-cyan-300 select-none">
            {label}
          </span>
        )}
      </div>
      <div
        ref={dotRef}
        className={`fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-600 dark:bg-cyan-400 transition-transform duration-75 ${
          variant === 'card' || variant === 'text' ? 'h-1.5 w-1.5 opacity-60' : 'h-2 w-2 opacity-100'
        }`}
      />
    </div>
  );
}
