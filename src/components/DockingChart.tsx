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
    <div ref={containerRef} className="my-6 py-5 border-y border-rule">
      <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
        <p className="text-[15.5px] font-semibold text-ink">
          Predicted Binding Affinities — BACE-1 (PDB: <span className="font-mono text-[13.5px] font-normal">5QCU</span>)
        </p>
        <span className="font-times text-[14px] italic text-ink-muted tabular-nums">
          AutoDock Vina / PyRx · kcal/mol
        </span>
      </div>

      <div className="space-y-3.5">
        {DOCKING_RESULTS.map((row, idx) => {
          const widthPct = Math.round((Math.abs(row.affinity) / maxMagnitude) * 100);
          const isActive = row.compound === selected;
          return (
            <button
              key={row.compound}
              type="button"
              onClick={() => setSelected(row.compound)}
              aria-pressed={isActive}
              className="w-full text-left cursor-pointer group py-0.5"
            >
              <div className="flex items-baseline justify-between gap-4 text-[15.5px] mb-1.5">
                <span className={isActive ? 'underline decoration-accent decoration-2 underline-offset-4 font-bold text-ink' : 'text-ink-secondary group-hover:text-accent transition-colors'}>
                  {row.compound}
                </span>
                <span className={`font-mono text-[13px] tabular-nums ${isActive ? 'text-accent font-semibold' : 'text-ink-secondary'}`}>
                  {row.affinity.toFixed(1)} {row.unit}
                </span>
              </div>
              <div className="h-[8px] w-full bg-surface-muted border border-rule overflow-hidden">
                <div
                  className={`h-full transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isActive ? 'bg-accent' : 'bg-ink/40 group-hover:bg-ink/70'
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

      <div className="mt-2 flex items-center justify-between font-mono text-[11px] text-ink-muted tabular-nums">
        <span>0</span>
        <span>−5.0 kcal/mol</span>
        <span>−10.0 (stronger binding)</span>
      </div>

      <p className="mt-4 text-[15px] italic text-ink-secondary leading-relaxed">
        <strong className="not-italic font-semibold text-ink">{active.compound}:</strong> {active.note}
      </p>
      <p className="mt-1.5 text-[13.5px] text-ink-muted leading-snug">
        Preliminary structure-based virtual screening against human Beta-secretase 1 (BACE-1, PDB: <span className="font-mono text-[12px]">5QCU</span>). Select any ligand bar to compare notes.
      </p>
    </div>
  );
};
