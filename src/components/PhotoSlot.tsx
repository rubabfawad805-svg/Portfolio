import React, { useState } from 'react';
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
      className={`relative w-full overflow-hidden ${fit === 'contain' ? 'bg-white' : 'bg-surface-muted'} ${aspectClass} ${
        onOpenLightbox && displayedSrc ? 'cursor-zoom-in' : ''
      }`}
      onClick={() => {
        if (onOpenLightbox && displayedSrc) onOpenLightbox();
      }}
    >
      {displayedSrc ? (
        <img
          src={displayedSrc}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => {
            if (!value) setImgFailed(true);
          }}
          className={`h-full w-full ${fit === 'contain' ? 'object-contain' : 'object-cover'} object-center ${
            grayscale ? 'grayscale contrast-[1.03]' : ''
          }`}
        />
      ) : (
        <MolecularMotif variant={variant} className="h-full w-full object-cover" />
      )}
    </div>
  );
};
