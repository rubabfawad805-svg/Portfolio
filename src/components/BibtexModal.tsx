import React, { useEffect, useRef, useState } from 'react';
import { Check, Copy, X } from 'lucide-react';
import { PublicationItem } from '../data/portfolioData';

interface BibtexModalProps {
  publication: PublicationItem | null;
  onClose: () => void;
}

export const BibtexModal: React.FC<BibtexModalProps> = ({ publication, onClose }) => {
  const [format, setFormat] = useState<'bibtex' | 'apa'>('bibtex');
  const [copied, setCopied] = useState(false);
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!publication) return;
    setFormat('bibtex');
    setCopied(false);
    const prevFocused = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (e.key === 'Tab' && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey) {
          if (document.activeElement === first || !dialogRef.current.contains(document.activeElement)) {
            e.preventDefault();
            last.focus();
          }
        } else if (document.activeElement === last || !dialogRef.current.contains(document.activeElement)) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
      prevFocused?.focus?.();
    };
  }, [publication, onClose]);

  if (!publication) return null;

  const activeText = format === 'bibtex' ? publication.bibtex : publication.apa;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(activeText);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="lightbox-backdrop fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="bibtex-modal-title"
    >
      <div
        ref={dialogRef}
        className="lightbox-image-enter w-full max-w-2xl bg-white border border-rule shadow-xl p-6 sm:p-8 font-times"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-rule">
          <div>
            <h3 id="bibtex-modal-title" className="text-[22px] font-bold text-ink">
              Cite Publication
            </h3>
            <p className="text-[14.5px] italic text-ink-secondary mt-0.5 leading-snug">
              {publication.title}
            </p>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close citation dialog"
            className="p-1.5 text-ink-muted hover:text-accent transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="mt-4 flex items-center gap-5 border-b border-rule/80 text-[15px]" role="tablist" aria-label="Citation format">
          <button
            type="button"
            role="tab"
            aria-selected={format === 'bibtex'}
            onClick={() => {
              setFormat('bibtex');
              setCopied(false);
            }}
            className={`pb-2 -mb-px border-b-2 transition-colors cursor-pointer ${
              format === 'bibtex'
                ? 'border-accent text-ink font-bold'
                : 'border-transparent text-ink-muted hover:text-ink'
            }`}
          >
            BibTeX
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={format === 'apa'}
            onClick={() => {
              setFormat('apa');
              setCopied(false);
            }}
            className={`pb-2 -mb-px border-b-2 transition-colors cursor-pointer ${
              format === 'apa'
                ? 'border-accent text-ink font-bold'
                : 'border-transparent text-ink-muted hover:text-ink'
            }`}
          >
            APA Citation
          </button>
        </div>

        {format === 'bibtex' ? (
          <pre
            key="bibtex"
            className="slide-enter mt-4 bg-surface-muted border border-rule/80 p-4 overflow-x-auto text-[12px] font-mono leading-relaxed text-ink"
          >
            {publication.bibtex}
          </pre>
        ) : (
          <p
            key="apa"
            className="slide-enter mt-4 bg-surface-muted border border-rule/80 p-4 text-[16px] leading-relaxed text-ink"
          >
            {publication.apa}
          </p>
        )}

        <div className="mt-5 flex items-center justify-end gap-4 font-times text-[14.5px]">
          <button
            type="button"
            onClick={onClose}
            className="text-ink-secondary hover:text-accent transition-colors cursor-pointer"
          >
            Close
          </button>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 bg-ink px-4 py-2 text-white hover:bg-accent transition-colors cursor-pointer whitespace-nowrap"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5" aria-hidden="true" />
                Copied
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                Copy {format === 'bibtex' ? 'BibTeX' : 'APA'}
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
