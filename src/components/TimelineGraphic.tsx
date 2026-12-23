import React, { useState } from 'react';

interface Milestone {
  id: string;
  x: number;
  stemEndY: number;
  labelAbove: string[];
  yearOrTag?: string;
  subLines?: string[];
  detail: string;
}

const MILESTONES: Milestone[] = [
  {
    id: 'start',
    x: 68,
    stemEndY: 282,
    labelAbove: [],
    yearOrTag: '2022',
    subLines: ['Quaid-i-Azam', 'University'],
    detail: 'Sep 2022 — Began Bachelor of Science in Chemistry (Major: Organic Chemistry) at QAU, Islamabad.',
  },
  {
    id: 'chemcon',
    x: 205,
    stemEndY: 368,
    labelAbove: ['Organic Synthesis', '& CHEMCON’23'],
    yearOrTag: '2023 – 2025',
    subLines: ['QSS · QLS · Wiley', 'GenAI Top Performer'],
    detail: 'Presented & volunteered across CHEMCON’23, QAU Science Society, Quaidian Library Society, and HEC/ULEF GenAI Program.',
  },
  {
    id: 'olympiad',
    x: 348,
    stemEndY: 312,
    labelAbove: ['2nd Rank National', 'Chemistry Olympiad'],
    yearOrTag: 'Feb 2026',
    subLines: ['99/100 · Gold Award'],
    detail: 'Feb 2026 — Placed 2nd nationwide in the National Chemistry Olympiad Batch-I and held the PM Youth Merit Scholarship.',
  },
  {
    id: 'insilico',
    x: 492,
    stemEndY: 368,
    labelAbove: ['CADD & Multiomics', 'Research Intern'],
    yearOrTag: 'Jan – Jul 2026',
    subLines: ['The Insilico Lab', '5QCU & Nanomedicine'],
    detail: 'Jan–Jul 2026 — Virtual screening with AlphaFold3 & AutoDock Vina (−8.2 kcal/mol) and carbon-dot nanomedicine review.',
  },
  {
    id: 'pub',
    x: 638,
    stemEndY: 282,
    labelAbove: ['First-Author Paper', '& B.S. Graduation'],
    yearOrTag: '2026',
    subLines: ['Elsevier · Q1 (IF 5.2)', 'CGPA 3.6 / 4.0'],
    detail: '2026 — First-author publication in Journal of Drug Delivery Science and Technology; completed B.S. Chemistry at QAU.',
  },
  {
    id: 'stanford',
    x: 782,
    stemEndY: 332,
    labelAbove: ['Stanford Code', 'in Place (PAI)'],
    yearOrTag: 'Oct – Nov 2026',
    subLines: ['Section Leader', 'IELTS Band 7 (C1)'],
    detail: 'Oct–Nov 2026 — Top 500 of 2,700 global applicants teaching Probability for AI; achieved IELTS Academic Band 7.',
  },
  {
    id: 'next',
    x: 896,
    stemEndY: 268,
    labelAbove: [],
    yearOrTag: 'Next',
    subLines: ['Graduate Studies', 'Chemistry & AI'],
    detail: 'Applying to graduate programs bridging Organic Chemistry, Computer-Aided Drug Design, and Nanomedicine.',
  },
];

export const TimelineGraphic: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const active = MILESTONES.find((m) => m.id === selectedId);

  return (
    <figure className="w-full">
      <div className="w-full overflow-x-auto bg-[#132e4f] border border-rule">
        <svg
          viewBox="0 0 960 440"
          className="w-full min-w-[680px] h-auto block"
          role="img"
          aria-label="Academic timeline from 2022 to graduate studies"
        >
          <defs>
            <linearGradient id="horizonSky" x1="0" y1="0" x2="1" y2="0.45">
              <stop offset="0%" stopColor="#132e4f" />
              <stop offset="55%" stopColor="#1f4068" />
              <stop offset="100%" stopColor="#2e527d" />
            </linearGradient>
            <linearGradient id="waterFade" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#163458" />
              <stop offset="100%" stopColor="#0f2642" />
            </linearGradient>
          </defs>

          {/* Calm Oxford Navy dusk sky and horizon */}
          <rect x="0" y="0" width="960" height="440" fill="url(#horizonSky)" />
          <rect x="0" y="182" width="960" height="258" fill="url(#waterFade)" fillOpacity="0.72" />

          {/* Minimalist Deep Burgundy sun disc & layered navy mountain ridge */}
          <circle cx="146" cy="116" r="56" fill="#7a1f33" fillOpacity="0.92" />
          <circle cx="146" cy="116" r="66" fill="#9c324a" fillOpacity="0.16" />
          <path
            d="M0 182 L76 130 L132 152 L198 118 L272 182 Z"
            fill="#193454"
          />
          <path
            d="M0 182 L44 156 L94 170 L146 146 L216 182 Z"
            fill="#0d223b"
            fillOpacity="0.92"
          />
          <rect x="0" y="182" width="960" height="1" fill="#ffffff" fillOpacity="0.22" />

          {/* Title */}
          <text
            x="520"
            y="112"
            textAnchor="middle"
            fill="#ffffff"
            fillOpacity="0.96"
            fontFamily="Times New Roman, Times, Georgia, serif"
            fontSize="38"
            fontWeight="700"
            letterSpacing="0.16em"
          >
            TIMELINE
          </text>

          {/* Main horizontal timeline line */}
          <line x1="68" y1="182" x2="896" y2="182" stroke="#ffffff" strokeWidth="2.2" strokeOpacity="0.92" />

          {/* Nodes, vertical drop stems, and labels */}
          {MILESTONES.map((m) => {
            const isSelected = m.id === selectedId;
            return (
              <g
                key={m.id}
                onClick={() => setSelectedId(isSelected ? null : m.id)}
                className="cursor-pointer"
                role="button"
                tabIndex={0}
                aria-label={`${m.yearOrTag ?? ''} ${m.labelAbove.join(' ')}`.trim()}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedId(isSelected ? null : m.id);
                  }
                }}
              >
                {/* Invisible generous hit area */}
                <rect x={m.x - 42} y={162} width={84} height={m.stemEndY - 110} fill="transparent" />

                {/* Upper milestone title lines right under the bar */}
                {m.labelAbove.map((line, i) => (
                  <text
                    key={line}
                    x={m.x + 10}
                    y={214 + i * 16}
                    fill="#f2f6fa"
                    fontFamily="Times New Roman, Times, Georgia, serif"
                    fontSize="13"
                    fontWeight="600"
                  >
                    {line}
                  </text>
                ))}

                {/* Vertical white stem descending to hollow circle */}
                <line
                  x1={m.x}
                  y1={189}
                  x2={m.x}
                  y2={m.stemEndY - 6}
                  stroke="#ffffff"
                  strokeWidth={isSelected ? 2 : 1.15}
                  strokeOpacity={isSelected ? 1 : 0.72}
                />

                {/* Top dot on horizontal axis with crisp Burgundy active halo */}
                {isSelected && (
                  <circle
                    cx={m.x}
                    cy={182}
                    r={11.5}
                    fill="#7a1f33"
                    fillOpacity="0.28"
                    stroke="#7a1f33"
                    strokeWidth="2"
                  />
                )}
                <circle
                  cx={m.x}
                  cy={182}
                  r={isSelected ? 7.5 : 6}
                  fill={isSelected ? '#7a1f33' : '#ffffff'}
                  stroke={isSelected ? '#ffffff' : 'none'}
                  strokeWidth={isSelected ? 1.5 : 0}
                  fillOpacity={isSelected ? 1 : 0.96}
                />

                {/* Hollow lower circle anchor */}
                <circle
                  cx={m.x}
                  cy={m.stemEndY}
                  r={isSelected ? 7 : 6}
                  fill={isSelected ? '#ffffff' : 'none'}
                  stroke="#ffffff"
                  strokeWidth="1.4"
                  strokeOpacity="0.88"
                />

                {/* Year / label underneath lower circle */}
                {m.yearOrTag && (
                  <text
                    x={m.x}
                    y={m.stemEndY + 24}
                    textAnchor="middle"
                    fill="#ffffff"
                    fontFamily="Times New Roman, Times, Georgia, serif"
                    fontSize="15.5"
                    fontWeight="700"
                  >
                    {m.yearOrTag}
                  </text>
                )}

                {m.subLines?.map((line, i) => (
                  <text
                    key={line}
                    x={m.x}
                    y={m.stemEndY + 41 + i * 15}
                    textAnchor="middle"
                    fill="#d7e1ed"
                    fontFamily="Times New Roman, Times, Georgia, serif"
                    fontSize="14"
                  >
                    {line}
                  </text>
                ))}
              </g>
            );
          })}
        </svg>
      </div>

      <figcaption className="mt-2.5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 font-times text-[14.5px] text-ink-muted">
        <span>
          {active ? (
            <span key={active.id} className="slide-enter inline-block text-ink-secondary">
              {active.detail}
            </span>
          ) : (
            <span>Select any milestone on the timeline to inspect details.</span>
          )}
        </span>
      </figcaption>
    </figure>
  );
};
