import React, { useState } from 'react';
import { DOCKING_RESULTS } from '../data/portfolioData';

export const DockingChart: React.FC = () => {
  const [selected, setSelected] = useState(DOCKING_RESULTS[0].compound);
  const maxMagnitude = 10;
  const active =
    DOCKING_RESULTS.find((item) => item.compound === selected) ?? DOCKING_RESULTS[0];

  return (
    <div className="my-6 py-4 border-y border-rule">
      <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
        <p className="text-[15px] font-semibold text-ink">
          Predicted Binding Affinities — Target <span className="font-mono text-[13px] font-normal">5QCU</span>
        </p>
        <span className="font-sans text-[11px] text-ink-muted tabular-nums">
          AutoDock Vina / PyRx · kcal/mol
        </span>
      </div>

      <div className="space-y-3">
        {DOCKING_RESULTS.map((row) => {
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
                <span className={isActive ? 'underline font-medium text-ink' : 'text-ink-secondary group-hover:text-ink'}>
                  {row.compound}
                </span>
                <span className="font-mono text-[12px] text-ink-secondary tabular-nums">
                  {row.affinity.toFixed(1)} {row.unit}
                </span>
              </div>
              <div className="h-[5px] w-full bg-[#efefef]">
                <div
                  className={`h-full transition-colors duration-200 ${
                    isActive ? 'bg-[#1a1a1a]' : 'bg-[#a8a8a8] group-hover:bg-[#555555]'
                  }`}
                  style={{ width: `${widthPct}%` }}
                />
              </div>
            </button>
          );
        })}
      </div>

      <p className="mt-4 text-[14px] italic text-ink-secondary leading-relaxed">
        {active.compound}: {active.note}
      </p>
    </div>
  );
};
