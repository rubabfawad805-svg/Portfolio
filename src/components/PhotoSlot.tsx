import React, { useRef, useState } from 'react';
import { Camera, X } from 'lucide-react';
import { MolecularMotif } from './MolecularMotif';
import { deleteStoredPhoto, readAndOptimizeImage, saveStoredPhoto } from '../lib/photoStore';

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
  storageKey,
  alt,
  variant,
  aspectClass = 'aspect-[4/3]',
  label = 'Upload photo',
  grayscale = false,
  fit = 'cover',
  defaultSrc,
  value,
  onImageChange,
  onOpenLightbox,
}) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [error, setError] = useState<string | null>(null);
  const [imgFailed, setImgFailed] = useState(false);
  const [saving, setSaving] = useState(false);

  const displayedSrc = value ?? (!imgFailed ? defaultSrc ?? null : null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setError('Please choose an image file.');
      return;
    }
    if (file.size > 15 * 1024 * 1024) {
      setError('Image must be smaller than 15 MB.');
      return;
    }
    setError(null);
    setImgFailed(false);
    setSaving(true);
    try {
      const optimized = await readAndOptimizeImage(file);
      const savedTarget = await saveStoredPhoto(storageKey, optimized);
      if (savedTarget === 'none') {
        setError('Could not save this image in browser storage.');
      }
      onImageChange?.(optimized);
    } catch {
      setError('Could not load this image file.');
    } finally {
      setSaving(false);
    }
  };

  const handleRemove = async (e: React.MouseEvent) => {
    e.stopPropagation();
    await deleteStoredPhoto(storageKey);
    onImageChange?.(null);
  };

  return (
    <div className="relative group">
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
            className={`h-full w-full ${fit === 'contain' ? 'object-contain' : 'object-cover'} object-center ${grayscale ? 'grayscale contrast-[1.03]' : ''}`}
          />
        ) : (
          <MolecularMotif variant={variant} className="h-full w-full object-cover" />
        )}

        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          className="sr-only"
          onChange={handleFileChange}
          aria-label={`Upload ${alt}`}
        />

        <div
          className="absolute inset-x-0 bottom-0 flex items-center justify-end gap-2 p-3 opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity duration-200 bg-gradient-to-t from-black/35 to-transparent"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            type="button"
            disabled={saving}
            onClick={() => inputRef.current?.click()}
            className="inline-flex items-center gap-1.5 bg-white/95 px-3 py-1.5 font-sans text-[11px] font-medium text-ink hover:bg-white transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
          >
            <Camera className="w-3.5 h-3.5" aria-hidden="true" />
            {saving ? 'Saving…' : displayedSrc ? 'Replace' : label}
          </button>
          {value && (
            <button
              type="button"
              onClick={handleRemove}
              aria-label={`Remove ${alt}`}
              className="inline-flex items-center justify-center bg-white/95 p-1.5 text-ink hover:bg-white transition-colors cursor-pointer"
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {error && (
        <p className="mt-1.5 font-sans text-xs text-red-700" role="alert">
          {error}
        </p>
      )}
    </div>
  );
};
