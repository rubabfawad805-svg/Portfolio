import React, { useEffect, useRef, useState } from 'react';
import { DOCKING_RESULTS } from '../data/portfolioData';

export const DockingChart: React.FC = () => {
  const [selected, setSelected] = useState(DOCKING_RESULTS[0].compound);
  const [inView, setInView] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const maxMagnitude = 10;
  const active =
    DOCKING_RESULTS.find((item) => item.compound === selected) ?? DOCKING_RESULTS[0];

  useEffect(() => {
    const node = containerRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef} className="my-6 py-4 border-y border-rule">
      <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
        <p className="text-[15px] font-semibold text-ink">
          Predicted Binding Affinities — Target <span className="font-mono text-[13px] font-normal">5QCU</span>
        </p>
        <span className="font-times text-[13.5px] italic text-ink-muted tabular-nums">
          AutoDock Vina / PyRx · kcal/mol
        </span>
      </div>

      <div className="space-y-3">
        {DOCKING_RESULTS.map((row, idx) => {
          const widthPct = Math.round((Math.abs(row.affinity) / maxMagnitude) * 100);
          const isActive = row.compound === selected;
          return (
            <button
              key={row.compound}
              type="button"
              onClick={() => setSelected(row.compound)}
              className="w-full text-left cursor-pointer group"
            >
              <div className="flex items-baseline justify-between gap-4 text-[15px] mb-1">
                <span className={isActive ? 'underline decoration-accent decoration-2 underline-offset-4 font-bold text-ink' : 'text-ink-secondary group-hover:text-accent transition-colors'}>
                  {row.compound}
                </span>
                <span className="font-mono text-[12px] text-ink-secondary tabular-nums">
                  {row.affinity.toFixed(1)} {row.unit}
                </span>
              </div>
              <div className="h-[6px] w-full bg-surface-muted border border-rule overflow-hidden">
                <div
                  className={`h-full transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isActive ? 'bg-accent' : 'bg-ink/35 group-hover:bg-ink/65'
                  }`}
                  style={{
                    width: inView ? `${widthPct}%` : '0%',
                    transitionDelay: inView ? `${idx * 110}ms` : '0ms',
                  }}
                />
              </div>
            </button>
          );
        })}
      </div>

      <p className="mt-4 text-[14.5px] italic text-ink-secondary leading-relaxed">
        {active.compound}: {active.note}
      </p>
      <p className="mt-1.5 text-[13px] text-ink-muted leading-snug">
        Preliminary structure-based virtual screening against PDB target <span className="font-mono text-[11.5px]">5QCU</span> (more negative values indicate stronger predicted binding affinity).
      </p>
    </div>
  );
};
