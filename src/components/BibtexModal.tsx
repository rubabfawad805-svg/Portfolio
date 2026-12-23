import React, { useEffect, useState } from 'react';
import { Check, Copy, X } from 'lucide-react';
import { PublicationItem } from '../data/portfolioData';

interface BibtexModalProps {
  publication: PublicationItem | null;
  onClose: () => void;
}

export const BibtexModal: React.FC<BibtexModalProps> = ({ publication, onClose }) => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!publication) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [publication, onClose]);

  if (!publication) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(publication.bibtex);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="bibtex-modal-title"
    >
      <div
        className="w-full max-w-2xl bg-white border border-rule p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-rule">
          <div>
            <h3 id="bibtex-modal-title" className="text-xl font-semibold text-ink">
              BibTeX Citation
            </h3>
            <p className="text-sm italic text-ink-secondary mt-0.5">{publication.title}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close BibTeX dialog"
            className="p-1.5 text-ink-muted hover:text-ink transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <pre className="mt-5 bg-surface-muted p-4 overflow-x-auto text-xs font-mono leading-relaxed text-ink">
          {publication.bibtex}
        </pre>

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
                Copy BibTeX
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
