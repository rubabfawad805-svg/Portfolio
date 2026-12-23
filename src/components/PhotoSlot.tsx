import React, { useState } from 'react';
import { Maximize2 } from 'lucide-react';
import { MolecularMotif } from './MolecularMotif';

interface PhotoSlotProps {
  storageKey: string;
  alt: string;
  variant: 'portrait' | 'abstract' | 'hexagon' | 'biphenyl' | 'network' | 'reading' | 'design' | 'puzzles';
  aspectClass?: string;
  label?: string;
  grayscale?: boolean;
  fit?: 'cover' | 'contain';
  defaultSrc?: string;
  value?: string | null;
  onImageChange?: (dataUrl: string | null) => void;
  onOpenLightbox?: () => void;
}

export const PhotoSlot: React.FC<PhotoSlotProps> = ({
  alt,
  variant,
  aspectClass = 'aspect-[4/3]',
  grayscale = false,
  fit = 'cover',
  defaultSrc,
  value,
  onOpenLightbox,
}) => {
  const [imgFailed, setImgFailed] = useState(false);
  const displayedSrc = value ?? (!imgFailed ? defaultSrc ?? null : null);

  return (
    <div
      className={`group relative w-full overflow-hidden ${fit === 'contain' ? 'bg-white' : 'bg-surface-muted'} ${aspectClass} ${
        onOpenLightbox && displayedSrc
          ? 'cursor-zoom-in transition-shadow duration-300 hover:ring-2 hover:ring-accent/45'
          : ''
      }`}
      onClick={() => {
        if (onOpenLightbox && displayedSrc) onOpenLightbox();
      }}
    >
      {displayedSrc ? (
        <>
          <img
            src={displayedSrc}
            alt={alt}
            referrerPolicy="no-referrer"
            onError={() => {
              if (!value) setImgFailed(true);
            }}
            className={`h-full w-full ${fit === 'contain' ? 'object-contain' : 'object-cover'} object-center ${
              grayscale ? 'grayscale contrast-[1.03]' : ''
            } ${
              onOpenLightbox
                ? 'transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.035]'
                : ''
            }`}
          />
          {onOpenLightbox && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-2 right-2 inline-flex h-7 w-7 items-center justify-center rounded-full bg-ink/80 text-white opacity-0 translate-y-1 transition-all duration-200 group-hover:opacity-100 group-hover:translate-y-0"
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
