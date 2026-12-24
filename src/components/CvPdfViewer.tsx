import React, { useEffect, useRef, useState } from 'react';
import * as pdfjsLib from 'pdfjs-dist';
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import { Download, ExternalLink, Loader2, Minus, Plus, RotateCcw } from 'lucide-react';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

interface PdfLinkOverlay {
  id: string;
  url: string;
  leftPct: number;
  topPct: number;
  widthPct: number;
  heightPct: number;
}

interface RenderedPage {
  pageNumber: number;
  dataUrl: string;
  aspectRatio: number;
  links: PdfLinkOverlay[];
}

interface CvPdfViewerProps {
  src: string;
  downloadName?: string;
}

export const CvPdfViewer: React.FC<CvPdfViewerProps> = ({
  src,
  downloadName = 'Rubab_Fawad_CV.pdf',
}) => {
  const [pages, setPages] = useState<RenderedPage[]>([]);
  const [loading, setLoading] = useState(false);
  const [shouldLoad, setShouldLoad] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [zoomPct, setZoomPct] = useState(100);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const activeTaskRef = useRef<pdfjsLib.PDFDocumentLoadingTask | null>(null);

  useEffect(() => {
    if (shouldLoad) return;
    const node = containerRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setShouldLoad(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: '320px 0px', threshold: 0.01 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [shouldLoad]);

  useEffect(() => {
    if (!shouldLoad) return;
    let cancelled = false;

    async function renderPdf() {
      setLoading(true);
      setError(null);
      setPages([]);

      try {
        const loadingTask = pdfjsLib.getDocument({ url: src });
        activeTaskRef.current = loadingTask;
        const pdf = await loadingTask.promise;

        if (cancelled) {
          await loadingTask.destroy().catch(() => {});
          return;
        }

        const rendered: RenderedPage[] = [];
        const renderScale = 2;

        for (let pageNum = 1; pageNum <= pdf.numPages; pageNum += 1) {
          const page = await pdf.getPage(pageNum);
          if (cancelled) break;

          const viewport = page.getViewport({ scale: renderScale });
          const canvas = document.createElement('canvas');
          canvas.width = Math.ceil(viewport.width);
          canvas.height = Math.ceil(viewport.height);

          const renderTask = page.render({ canvas, viewport });
          await renderTask.promise;

          const annotations = await page.getAnnotations();
          const links: PdfLinkOverlay[] = [];

          for (let i = 0; i < annotations.length; i += 1) {
            const annot = annotations[i];
            if (annot.subtype === 'Link' && annot.url && Array.isArray(annot.rect)) {
              const p1 = viewport.convertToViewportPoint(annot.rect[0], annot.rect[1]);
              const p2 = viewport.convertToViewportPoint(annot.rect[2], annot.rect[3]);
              const minX = Math.min(p1[0], p2[0]);
              const maxX = Math.max(p1[0], p2[0]);
              const minY = Math.min(p1[1], p2[1]);
              const maxY = Math.max(p1[1], p2[1]);

              const safeUrl = annot.url.trim();
              if (/^(https?:|mailto:|tel:)/i.test(safeUrl)) {
                links.push({
                  id: `p${pageNum}-l${i}`,
                  url: safeUrl,
                  leftPct: (minX / viewport.width) * 100,
                  topPct: (minY / viewport.height) * 100,
                  widthPct: ((maxX - minX) / viewport.width) * 100,
                  heightPct: ((maxY - minY) / viewport.height) * 100,
                });
              }
            }
          }

          rendered.push({
            pageNumber: pageNum,
            dataUrl: canvas.toDataURL('image/png'),
            aspectRatio: viewport.width / viewport.height,
            links,
          });

          page.cleanup();
        }

        if (!cancelled) {
          setPages(rendered);
          setLoading(false);
        }

        await loadingTask.destroy().catch(() => {});
      } catch (err) {
        if (!cancelled) {
          console.error('Failed to render CV PDF:', err);
          setError('Unable to display the embedded preview in this browser.');
          setLoading(false);
        }
      }
    }

    renderPdf();

    return () => {
      cancelled = true;
      if (activeTaskRef.current) {
        activeTaskRef.current.destroy().catch(() => {});
        activeTaskRef.current = null;
      }
    };
  }, [src, shouldLoad]);

  if (!shouldLoad) {
    return (
      <div
        ref={containerRef}
        className="mt-8 w-full min-h-[360px] border border-rule bg-surface-muted flex flex-col items-center justify-center gap-4 p-10 text-ink-muted font-times"
      >
        <p className="text-[16.5px] text-ink-secondary">
          Curriculum Vitae preview loads automatically as you scroll here.
        </p>
        <button
          type="button"
          onClick={() => setShouldLoad(true)}
          className="border border-ink bg-white px-5 py-2 text-[15.5px] text-ink hover:bg-ink hover:text-white transition-colors cursor-pointer"
        >
          Load CV preview now
        </button>
      </div>
    );
  }

  if (loading) {
    return (
      <div
        ref={containerRef}
        className="mt-8 w-full min-h-[420px] border border-rule bg-surface-muted flex flex-col items-center justify-center gap-3 p-10 text-ink-muted font-times"
      >
        <Loader2 className="w-6 h-6 animate-spin text-accent" aria-hidden="true" />
        <p className="text-[16px]">Loading Curriculum Vitae…</p>
      </div>
    );
  }

  if (error || pages.length === 0) {
    return (
      <div className="mt-8 w-full border border-rule bg-surface-muted p-10 text-center font-times space-y-4">
        <p className="text-[17px] text-ink">
          {error ?? 'The CV PDF could not be previewed inline.'}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <a
            href={src}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 underline text-ink hover:text-accent"
          >
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
            Open PDF in new tab
          </a>
          <a
            href={src}
            download={downloadName}
            className="inline-flex items-center gap-1.5 bg-ink px-4 py-2 text-white hover:bg-accent transition-colors"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            Download PDF
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="mt-8 w-full bg-surface-muted/70 border border-rule">
      {/* Compact zoom toolbar */}
      <div className="print:hidden flex items-center justify-between gap-4 border-b border-rule bg-white px-4 py-2.5 font-times text-[15px] text-ink-secondary">
        <span className="tabular-nums">
          {pages.length} {pages.length === 1 ? 'page' : 'pages'}
        </span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setZoomPct((z) => Math.max(75, z - 15))}
            disabled={zoomPct <= 75}
            aria-label="Zoom out CV"
            className="inline-flex h-8 w-8 items-center justify-center border border-rule text-ink hover:border-accent hover:text-accent disabled:opacity-35 transition-colors cursor-pointer disabled:cursor-default"
          >
            <Minus className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
          <span className="w-12 text-center font-mono text-[12.5px] text-ink tabular-nums">
            {zoomPct}%
          </span>
          <button
            type="button"
            onClick={() => setZoomPct((z) => Math.min(175, z + 15))}
            disabled={zoomPct >= 175}
            aria-label="Zoom in CV"
            className="inline-flex h-8 w-8 items-center justify-center border border-rule text-ink hover:border-accent hover:text-accent disabled:opacity-35 transition-colors cursor-pointer disabled:cursor-default"
          >
            <Plus className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
          {zoomPct !== 100 && (
            <button
              type="button"
              onClick={() => setZoomPct(100)}
              aria-label="Reset CV zoom"
              title="Reset zoom"
              className="ml-1 inline-flex h-8 items-center gap-1 border border-rule px-2.5 text-[13.5px] text-ink-secondary hover:border-accent hover:text-accent transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" aria-hidden="true" />
              <span>Reset</span>
            </button>
          )}
        </div>
      </div>

      <div className="overflow-x-auto p-4 sm:p-8 space-y-8">
        {pages.map((page) => (
          <figure
            key={page.pageNumber}
            className="mx-auto transition-[max-width] duration-200"
            style={{
              width: zoomPct > 100 ? `${zoomPct}%` : '100%',
              maxWidth: zoomPct <= 100 ? `${Math.round(900 * (zoomPct / 100))}px` : 'none',
            }}
          >
          <div
            className="relative w-full bg-white border border-rule shadow-sm overflow-hidden"
            style={{ aspectRatio: `${page.aspectRatio}` }}
            onContextMenu={(e) => e.preventDefault()}
            onDragStart={(e) => e.preventDefault()}
          >
            <img
              src={page.dataUrl}
              alt={`Rubab Fawad Curriculum Vitae — Page ${page.pageNumber}`}
              className="pointer-events-none block w-full h-full object-contain select-none"
              draggable={false}
              onContextMenu={(e) => e.preventDefault()}
              onDragStart={(e) => e.preventDefault()}
            />
            {page.links.map((link) => (
              <a
                key={link.id}
                href={link.url}
                target={link.url.startsWith('mailto:') || link.url.startsWith('tel:') ? undefined : '_blank'}
                rel={link.url.startsWith('mailto:') || link.url.startsWith('tel:') ? undefined : 'noopener noreferrer'}
                aria-label={`Open link: ${link.url}`}
                style={{
                  position: 'absolute',
                  left: `${link.leftPct}%`,
                  top: `${link.topPct}%`,
                  width: `${link.widthPct}%`,
                  height: `${link.heightPct}%`,
                }}
                className="hover:bg-accent/10 focus-visible:outline-2 focus-visible:outline-accent transition-colors"
              />
            ))}
          </div>
          <figcaption className="mt-2.5 text-center font-times text-[14.5px] text-ink-secondary tabular-nums">
            Page {page.pageNumber} of {pages.length}
          </figcaption>
        </figure>
        ))}
      </div>
    </div>
  );
};
