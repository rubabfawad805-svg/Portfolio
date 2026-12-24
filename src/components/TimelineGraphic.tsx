import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';

interface Milestone {
  id: string;
  x: number;
  stemEndY: number;
  labelAbove: string[];
  yearOrTag?: string;
  subLines?: string[];
  detail: string;
  targetId?: string;
  actionLabel?: string;
}

const MILESTONES: Milestone[] = [
  {
    id: 'start',
    x: 68,
    stemEndY: 282,
    labelAbove: [],
    yearOrTag: '2022',
    subLines: ['Quaid-i-Azam', 'University'],
    detail: 'Sep 2022 — Began Bachelor of Science in Chemistry (Organic Chemistry) at QAU, Islamabad.',
    targetId: 'education',
    actionLabel: 'See education',
  },
  {
    id: 'chemcon',
    x: 205,
    stemEndY: 368,
    labelAbove: ['Organic Synthesis', '& CHEMCON’23'],
    yearOrTag: '2023 – 2025',
    subLines: ['QSS · QLS · Wiley', 'GenAI Top Performer'],
    detail: 'Presented & volunteered across CHEMCON’23, QAU Science Society, Quaidian Library Society, and HEC/ULEF GenAI Program.',
    targetId: 'achievements',
    actionLabel: 'See conferences',
  },
  {
    id: 'olympiad',
    x: 348,
    stemEndY: 312,
    labelAbove: ['2nd Rank National', 'Chemistry Olympiad'],
    yearOrTag: 'Feb 2026',
    subLines: ['99/100 · Gold Award'],
    detail: 'Feb 2026 — Placed 2nd nationwide in the National Chemistry Olympiad Batch-I and received the HEC Merit Scholarship and PM Youth Laptop.',
    targetId: 'honor-olympiad',
    actionLabel: 'See Olympiad',
  },
  {
    id: 'insilico',
    x: 492,
    stemEndY: 368,
    labelAbove: ['CADD & Multiomics', 'Internships'],
    yearOrTag: 'Jan – Jul 2026',
    subLines: ['Multiomics (Jan–Jul)', 'Insilico Lab (Apr)'],
    detail: 'Completed internships at Multiomics Global Research Community (Jan–Jul 2026, carbon-dot nanomedicine review) and The Insilico Lab (Apr 2026, 3 weeks — AlphaFold3 & AutoDock Vina screening, −8.2 kcal/mol).',
    targetId: 'research',
    actionLabel: 'See research',
  },
  {
    id: 'pub',
    x: 638,
    stemEndY: 282,
    labelAbove: ['First-Author Paper', '& B.S. Graduation'],
    yearOrTag: '2026',
    subLines: ['Elsevier · Q1 (IF 5.2)', 'CGPA 3.6 / 4.0'],
    detail: '2026 — First-author review in Journal of Drug Delivery Science and Technology; completed B.S. in Chemistry (3rd Position, Organic Chemistry Section).',
    targetId: 'publications',
    actionLabel: 'See publication',
  },
  {
    id: 'stanford',
    x: 782,
    stemEndY: 332,
    labelAbove: ['Stanford Code', 'in Place (PAI)'],
    yearOrTag: 'Oct – Nov 2026',
    subLines: ['Section Leader', 'IELTS Band 7 (C1)'],
    detail: 'Oct–Nov 2026 — Top 500 of 2,700 global applicants teaching Probability for AI; achieved IELTS Academic Band 7.',
    targetId: 'teaching',
    actionLabel: 'See teaching',
  },
  {
    id: 'next',
    x: 896,
    stemEndY: 268,
    labelAbove: [],
    yearOrTag: 'Next',
    subLines: ['Graduate Studies', 'Chemistry & AI'],
    detail: 'Applying to graduate programs bridging Organic Chemistry, Computer-Aided Drug Design, and Nanomedicine.',
    targetId: 'cv',
    actionLabel: 'View CV',
  },
];

export const TimelineGraphic: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [inView, setInView] = useState(false);
  const figureRef = useRef<HTMLElement | null>(null);
  const active = MILESTONES.find((m) => m.id === selectedId);

  useEffect(() => {
    const node = figureRef.current;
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
      { threshold: 0.2 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const jumpToTarget = (targetId: string) => {
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({
        behavior: 'smooth',
        block: targetId.startsWith('honor-') ? 'center' : 'start',
      });
    }
  };

  return (
    <figure ref={figureRef} className="w-full">
      <div className="w-full overflow-x-auto bg-[#132e4f] border border-rule shadow-sm">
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

          {/* Main horizontal timeline line with smooth scroll-triggered draw */}
          <line
            x1="68"
            y1="182"
            x2="896"
            y2="182"
            stroke="#ffffff"
            strokeWidth="2.2"
            strokeOpacity="0.92"
            className={`timeline-axis-draw ${inView ? 'is-drawn' : ''}`}
          />

          {/* Nodes, vertical drop stems, and labels */}
          {MILESTONES.map((m, idx) => {
            const isSelected = m.id === selectedId;
            const isNext = m.id === 'next';
            return (
              <g
                key={m.id}
                onClick={() => setSelectedId(isSelected ? null : m.id)}
                className="cursor-pointer group"
                role="button"
                tabIndex={0}
                aria-label={`${m.yearOrTag ?? ''} ${m.labelAbove.join(' ')}`.trim()}
                aria-pressed={isSelected}
                style={{
                  opacity: inView ? (selectedId && !isSelected ? 0.65 : 1) : 0,
                  transition: `opacity 320ms cubic-bezier(0.22, 1, 0.36, 1) ${inView && selectedId ? '0ms' : `${140 + idx * 80}ms`}`,
                }}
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
                    fill={isSelected ? '#ffffff' : '#f4f7fb'}
                    fontFamily="Times New Roman, Times, Georgia, serif"
                    fontSize="13.5"
                    fontWeight={isSelected ? '700' : '600'}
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
                  stroke={isSelected ? '#f7d5dc' : '#ffffff'}
                  strokeWidth={isSelected ? 2.2 : 1.15}
                  strokeOpacity={isSelected ? 1 : 0.72}
                  style={{ transition: 'stroke 200ms ease, stroke-width 200ms ease, stroke-opacity 200ms ease' }}
                />

                {/* Calm pulse on the upcoming "Next" node when unselected */}
                {isNext && !isSelected && (
                  <circle
                    cx={m.x}
                    cy={182}
                    r={9}
                    fill="#e8b4be"
                    className="timeline-pulse"
                  />
                )}

                {/* Top dot on horizontal axis with brighter Burgundy-rose active halo */}
                {isSelected && (
                  <circle
                    cx={m.x}
                    cy={182}
                    r={13}
                    fill="#c84360"
                    fillOpacity="0.34"
                    stroke="#f2a2b4"
                    strokeWidth="2"
                  />
                )}
                <circle
                  cx={m.x}
                  cy={182}
                  r={isSelected ? 7.5 : 6}
                  fill={isSelected ? '#b3304c' : '#ffffff'}
                  stroke={isSelected ? '#ffffff' : 'none'}
                  strokeWidth={isSelected ? 1.8 : 0}
                  fillOpacity={isSelected ? 1 : 0.96}
                  style={{ transition: 'r 220ms cubic-bezier(0.22, 1, 0.36, 1), fill 220ms ease' }}
                />

                {/* Hollow lower circle anchor */}
                <circle
                  cx={m.x}
                  cy={m.stemEndY}
                  r={isSelected ? 7 : 6}
                  fill={isSelected ? '#f7d5dc' : 'none'}
                  stroke={isSelected ? '#b3304c' : '#ffffff'}
                  strokeWidth={isSelected ? 2 : 1.4}
                  strokeOpacity={isSelected ? 1 : 0.88}
                  style={{ transition: 'r 220ms ease, fill 220ms ease, stroke 220ms ease' }}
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
                    fill="#e4ebf3"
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

      <figcaption className="mt-4 min-h-[3.2rem] font-times text-[16px] leading-[1.6] text-ink-muted">
        {active ? (
          <div
            key={active.id}
            className="slide-enter flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white border border-rule border-l-[3px] border-l-accent px-4 py-3 shadow-xs"
          >
            <div className="space-y-0.5">
              <p className="text-[14.5px] font-bold tracking-[0.02em] text-accent">
                {active.yearOrTag}
                {active.labelAbove.length > 0 ? ` — ${active.labelAbove.join(' ')}` : active.subLines ? ` — ${active.subLines.join(' ')}` : ''}
              </p>
              <p className="text-[16px] text-ink leading-[1.58]">
                {active.detail}
              </p>
            </div>
            {active.targetId && active.actionLabel && (
              <button
                type="button"
                onClick={() => jumpToTarget(active.targetId!)}
                className="inline-flex items-center gap-1.5 shrink-0 text-[15px] text-accent font-bold hover:text-ink transition-colors cursor-pointer group/jump self-start sm:self-center"
              >
                <span>{active.actionLabel}</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover/jump:translate-x-0.5"
                  aria-hidden="true"
                />
              </button>
            )}
          </div>
        ) : (
          <span className="print:hidden text-[15.5px] italic text-ink-muted">
            Select any milestone on the timeline to inspect details and jump to its section.
          </span>
        )}
      </figcaption>
    </figure>
  );
};
