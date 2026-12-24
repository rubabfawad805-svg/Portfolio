import React, { useState } from 'react';
import { Maximize2 } from 'lucide-react';
import { MolecularMotif } from './MolecularMotif';

interface PhotoSlotProps {
  alt: string;
  variant: 'portrait' | 'abstract' | 'hexagon' | 'biphenyl' | 'network' | 'reading' | 'design' | 'puzzles';
  aspectClass?: string;
  grayscale?: boolean;
  fit?: 'cover' | 'contain';
  priority?: boolean;
  defaultSrc?: string;
  onOpenLightbox?: () => void;
}

export const PhotoSlot: React.FC<PhotoSlotProps> = ({
  alt,
  variant,
  aspectClass = 'aspect-[4/3]',
  grayscale = false,
  fit = 'cover',
  priority = false,
  defaultSrc,
  onOpenLightbox,
}) => {
  const [imgFailed, setImgFailed] = useState(false);
  const displayedSrc = !imgFailed ? defaultSrc ?? null : null;
  const isInteractive = Boolean(onOpenLightbox && displayedSrc);

  const handleActivate = () => {
    if (isInteractive && onOpenLightbox) onOpenLightbox();
  };

  return (
    <div
      role={isInteractive ? 'button' : undefined}
      tabIndex={isInteractive ? 0 : undefined}
      aria-label={isInteractive ? `View larger: ${alt}` : undefined}
      className={`group relative w-full overflow-hidden border border-rule/90 ${
        fit === 'contain' ? 'bg-white' : 'bg-surface-muted'
      } ${aspectClass} ${
        isInteractive
          ? 'cursor-zoom-in transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-accent/60 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent'
          : ''
      }`}
      onClick={handleActivate}
      onContextMenu={(e) => e.preventDefault()}
      onDragStart={(e) => e.preventDefault()}
      onKeyDown={(e) => {
        if (isInteractive && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault();
          handleActivate();
        }
      }}
    >
      {displayedSrc ? (
        <>
          <img
            src={displayedSrc}
            alt={alt}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            draggable={false}
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            onContextMenu={(e) => e.preventDefault()}
            onDragStart={(e) => e.preventDefault()}
            className={`print-protected-media pointer-events-none select-none h-full w-full ${fit === 'contain' ? 'object-contain' : 'object-cover'} object-center ${
              grayscale ? 'grayscale contrast-[1.03]' : ''
            } ${
              isInteractive
                ? 'transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]'
                : ''
            }`}
          />
          <span
            aria-hidden="true"
            className={`pointer-events-none select-none absolute bottom-1.5 left-2.5 font-times text-[10.5px] tracking-[0.04em] ${
              fit === 'contain'
                ? 'text-ink/45'
                : 'text-white/80 [text-shadow:0_1px_3px_rgba(0,0,0,0.72)]'
            }`}
          >
            © Rubab Fawad
          </span>
          {isInteractive && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-2.5 right-2.5 inline-flex h-8 w-8 items-center justify-center rounded-full bg-ink/90 text-white ring-1 ring-white/40 shadow-md opacity-0 translate-y-1.5 scale-90 transition-all duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:opacity-100 group-hover:translate-y-0 group-hover:scale-100 group-focus-visible:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:scale-100"
            >
              <Maximize2 className="w-3.5 h-3.5" />
            </span>
          )}
        </>
      ) : (
        <MolecularMotif variant={variant} className="h-full w-full object-cover" />
      )}
    </div>
  );
};
