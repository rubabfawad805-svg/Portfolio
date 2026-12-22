import React from 'react';

interface MolecularMotifProps {
  variant: 'portrait' | 'abstract' | 'hexagon' | 'biphenyl' | 'network' | 'reading' | 'design' | 'puzzles';
  className?: string;
}

export const MolecularMotif: React.FC<MolecularMotifProps> = ({ variant, className = '' }) => {
  if (variant === 'portrait') {
    // Museum-gallery monochrome frame echoing Page 2 of the reference portfolio
    return (
      <svg
        viewBox="0 0 800 760"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="galleryLight" cx="50%" cy="32%" r="70%">
            <stop offset="0%" stopColor="#f3f3f3" />
            <stop offset="100%" stopColor="#dedede" />
          </radialGradient>
        </defs>
        <rect width="800" height="760" fill="url(#galleryLight)" />
        {/* Framed fine-art wall print behind portrait space */}
        <rect x="135" y="42" width="530" height="510" fill="#1f1f1f" />
        <rect x="148" y="55" width="504" height="484" fill="#fafafa" />
        <rect x="204" y="106" width="392" height="382" fill="#e6e6e6" />
        {/* Delicate organic-chemistry monochrome ink drawing inside the gallery frame */}
        <g stroke="#2a2a2a" strokeOpacity="0.65" strokeWidth="1.2">
          <polygon points="400,152 468,191 468,269 400,308 332,269 332,191" />
          <polygon points="400,170 452,200 452,260 400,290 348,260 348,200" strokeDasharray="3 4" />
          <polygon points="468,269 536,308 536,386 468,425 400,386 400,308" />
          <polygon points="332,269 400,308 400,386 332,425 264,386 264,308" />
          <line x1="400" y1="112" x2="400" y2="152" />
          <line x1="468" y1="191" x2="516" y2="164" />
          <line x1="332" y1="191" x2="284" y2="164" />
          <line x1="468" y1="425" x2="468" y2="470" />
          <line x1="332" y1="425" x2="332" y2="470" />
        </g>
        <g fill="#1a1a1a" fillOpacity="0.72">
          <circle cx="400" cy="152" r="4" />
          <circle cx="468" cy="191" r="3.5" />
          <circle cx="332" cy="191" r="3.5" />
          <circle cx="400" cy="308" r="5" />
          <circle cx="468" cy="425" r="3.5" />
          <circle cx="332" cy="425" r="3.5" />
        </g>
        <text
          x="400"
          y="652"
          textAnchor="middle"
          fill="#4a4a4a"
          fontFamily="EB Garamond, Georgia, serif"
          fontSize="36"
          letterSpacing="0.16em"
        >
          RF
        </text>
        <text
          x="400"
          y="688"
          textAnchor="middle"
          fill="#6e6e6e"
          fontFamily="Plus Jakarta Sans, sans-serif"
          fontSize="13"
          letterSpacing="0.12em"
        >
          PORTRAIT PLACEHOLDER
        </text>
        {/* Tiny wall plaque just like a museum exhibition */}
        <rect x="692" y="486" width="52" height="30" fill="#efefef" stroke="#d4d4d4" strokeWidth="1" />
        <line x1="698" y1="496" x2="732" y2="496" stroke="#a0a0a0" strokeWidth="1.5" />
        <line x1="698" y1="504" x2="724" y2="504" stroke="#b8b8b8" strokeWidth="1" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 480 320"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="480" height="320" fill="#f4f4f4" />
      <rect x="28" y="28" width="424" height="264" fill="#fafafa" stroke="#e2e2e2" strokeWidth="1" />
      {(variant === 'abstract' || variant === 'hexagon') && (
        <g stroke="#2a2a2a" strokeOpacity="0.45" strokeWidth="1.2">
          <polygon points="240,86 292,116 292,176 240,206 188,176 188,116" />
          <polygon points="240,104 276,125 276,167 240,188 204,167 204,125" strokeDasharray="3 4" />
          <line x1="292" y1="146" x2="342" y2="146" />
          <circle cx="366" cy="146" r="24" />
          <circle cx="136" cy="146" r="24" />
          <line x1="160" y1="146" x2="188" y2="146" />
        </g>
      )}
      {variant === 'biphenyl' && (
        <g stroke="#2a2a2a" strokeOpacity="0.48" strokeWidth="1.3">
          <polygon points="154,104 198,130 198,182 154,208 110,182 110,130" />
          <line x1="198" y1="156" x2="282" y2="156" />
          <polygon points="326,96 364,138 364,188 326,216 288,174 288,124" />
          <circle cx="154" cy="156" r="24" strokeDasharray="3 4" />
        </g>
      )}
      {(variant === 'network' || variant === 'puzzles') && (
        <g stroke="#2a2a2a" strokeOpacity="0.38" strokeWidth="1.2">
          <line x1="142" y1="112" x2="240" y2="90" />
          <line x1="142" y1="112" x2="240" y2="156" />
          <line x1="142" y1="204" x2="240" y2="156" />
          <line x1="240" y1="90" x2="338" y2="156" />
          <line x1="240" y1="156" x2="338" y2="156" />
          <line x1="240" y1="216" x2="338" y2="156" />
          <circle cx="142" cy="112" r="8" fill="#ffffff" />
          <circle cx="142" cy="204" r="8" fill="#ffffff" />
          <circle cx="240" cy="90" r="8" fill="#ffffff" />
          <circle cx="240" cy="156" r="10" fill="#e5e5e5" />
          <circle cx="240" cy="216" r="8" fill="#ffffff" />
          <circle cx="338" cy="156" r="10" fill="#ffffff" />
        </g>
      )}
      {variant === 'reading' && (
        <g stroke="#2a2a2a" strokeOpacity="0.45" strokeWidth="1.2">
          <rect x="166" y="102" width="148" height="108" />
          <line x1="240" y1="102" x2="240" y2="210" />
          <line x1="184" y1="128" x2="224" y2="128" />
          <line x1="184" y1="146" x2="224" y2="146" />
          <line x1="184" y1="164" x2="220" y2="164" />
          <line x1="256" y1="128" x2="296" y2="128" />
          <line x1="256" y1="146" x2="296" y2="146" />
          <line x1="256" y1="164" x2="288" y2="164" />
        </g>
      )}
      {variant === 'design' && (
        <g stroke="#2a2a2a" strokeOpacity="0.45" strokeWidth="1.2">
          <rect x="148" y="96" width="184" height="120" />
          <circle cx="204" cy="144" r="24" />
          <polygon points="246,192 278,128 310,192" />
        </g>
      )}
      <text
        x="240"
        y="264"
        textAnchor="middle"
        fill="#8a8a8a"
        fontFamily="Plus Jakarta Sans, sans-serif"
        fontSize="11"
        letterSpacing="0.1em"
      >
        IMAGE PLACEHOLDER
      </text>
    </svg>
  );
};
