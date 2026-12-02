import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { ReactNode } from 'react';

interface CoverflowCarouselProps<T> {
  items: T[];
  activeIndex: number;
  onChangeIndex: (nextIndex: number) => void;
  getKey: (item: T, index: number) => string;
  renderCenterCard: (item: T, index: number) => ReactNode;
  renderSideCard: (item: T, index: number, offset: number) => ReactNode;
  ariaLabel: string;
}

function getSlotOffsets(count: number): number[] {
  if (count <= 0) return [];
  if (count === 1) return [0];
  if (count === 2) return [0, 1];
  if (count === 3) return [-1, 0, 1];
  if (count === 4) return [-1, 0, 1, 2];
  return [-2, -1, 0, 1, 2];
}

function formatCounter(num: number): string {
  return String(num).padStart(2, '0');
}

export function CoverflowCarousel<T>({
  items,
  activeIndex,
  onChangeIndex,
  getKey,
  renderCenterCard,
  renderSideCard,
  ariaLabel,
}: CoverflowCarouselProps<T>) {
  const count = items.length;
  if (count === 0) return null;

  const safeIndex = ((activeIndex % count) + count) % count;
  const offsets = getSlotOffsets(count);

  const goPrev = () => onChangeIndex((safeIndex - 1 + count) % count);
  const goNext = () => onChangeIndex((safeIndex + 1) % count);

  const progressPercent = ((safeIndex + 1) / count) * 100;

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={ariaLabel}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') {
          e.preventDefault();
          goPrev();
        } else if (e.key === 'ArrowRight') {
          e.preventDefault();
          goNext();
        }
      }}
      className="relative focus:outline-none"
    >
      {/* Coverflow Stage */}
      <div className="relative flex items-center justify-center gap-3 sm:gap-4 py-2">
        {offsets.map((offset) => {
          const itemIndex = (safeIndex + offset + count) % count;
          const item = items[itemIndex]!;
          const key = getKey(item, itemIndex);

          if (offset === 0) {
            return (
              <div
                key={key}
                className="relative z-20 w-full sm:flex-1 max-w-[580px] transition-all duration-300 ease-out"
              >
                {renderCenterCard(item, itemIndex)}
              </div>
            );
          }

          const absOffset = Math.abs(offset);
          const visibilityClass =
            absOffset === 2 ? 'hidden lg:block lg:w-24 xl:w-28' : 'hidden sm:block sm:w-28 md:w-36';
          const heightClass = absOffset === 2 ? 'h-[330px] sm:h-[360px]' : 'h-[370px] sm:h-[395px]';
          const opacityClass = absOffset === 2 ? 'opacity-50 hover:opacity-80' : 'opacity-72 hover:opacity-95';

          return (
            <button
              key={key}
              type="button"
              onClick={() => onChangeIndex(itemIndex)}
              aria-label={`Focus item ${itemIndex + 1}`}
              data-cursor="card"
              data-cursor-label="FOCUS"
              className={`group relative shrink-0 overflow-hidden rounded-2xl border border-slate-300/60 dark:border-white/[0.1] bg-slate-900/70 text-left transition-all duration-300 hover:-translate-y-0.5 ${visibilityClass} ${heightClass} ${opacityClass}`}
            >
              {renderSideCard(item, itemIndex, offset)}
            </button>
          );
        })}

        {/* Floating Left & Right Circular Arrow Buttons */}
        {count > 1 && (
          <>
            <button
              type="button"
              onClick={goPrev}
              aria-label={`Previous in ${ariaLabel}`}
              data-cursor="button"
              className="absolute left-2 sm:left-4 z-30 flex h-10 w-10 items-center justify-center rounded-full bg-white text-slate-950 shadow-[0_8px_24px_rgba(0,0,0,0.45)] transition-transform hover:scale-105 active:scale-95"
            >
              <ChevronLeft className="h-5 w-5 stroke-[2.2]" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label={`Next in ${ariaLabel}`}
              data-cursor="button"
              className="absolute right-2 sm:right-4 z-30 flex h-10 w-10 items-center justify-center rounded-full bg-white text-slate-950 shadow-[0_8px_24px_rgba(0,0,0,0.45)] transition-transform hover:scale-105 active:scale-95"
            >
              <ChevronRight className="h-5 w-5 stroke-[2.2]" />
            </button>
          </>
        )}
      </div>

      {/* Minimal Bottom Progress Counter (01 ——— 05) */}
      {count > 1 && (
        <div className="mt-6 flex items-center justify-center gap-3 font-mono text-[11px] tracking-widest text-slate-600 dark:text-slate-400">
          <span className="font-semibold text-slate-900 dark:text-white">
            {formatCounter(safeIndex + 1)}
          </span>
          <div className="relative h-[2px] w-16 overflow-hidden rounded-full bg-slate-300 dark:bg-white/15">
            <div
              className="absolute inset-y-0 left-0 rounded-full bg-slate-900 dark:bg-green-400 transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          <span>{formatCounter(count)}</span>
        </div>
      )}
    </div>
  );
}
