import React, { useId } from 'react';

export function MadroCrest({ className = 'w-11 h-11' }) {
  const uid = useId().replace(/:/g, '');
  const ringGrad = `ringGrad-${uid}`;
  const bgGrad = `bgGrad-${uid}`;
  const goldLight = `goldLight-${uid}`;
  const goldDark = `goldDark-${uid}`;

  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="MADRO Crest"
    >
      <defs>
        <linearGradient id={ringGrad} x1="15" y1="10" x2="105" y2="110" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F1CC70" />
          <stop offset="50%" stopColor="#D6A63B" />
          <stop offset="100%" stopColor="#9E731B" />
        </linearGradient>
        <radialGradient id={bgGrad} cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#123B2B" />
          <stop offset="65%" stopColor="#081C13" />
          <stop offset="100%" stopColor="#040A07" />
        </radialGradient>
        <linearGradient id={goldLight} x1="30" y1="28" x2="65" y2="62" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F7DC88" />
          <stop offset="100%" stopColor="#D6A63B" />
        </linearGradient>
        <linearGradient id={goldDark} x1="55" y1="28" x2="90" y2="62" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#D6A63B" />
          <stop offset="100%" stopColor="#8F6514" />
        </linearGradient>
      </defs>

      {/* Outer dark backdrop & gold metallic border */}
      <circle cx="60" cy="60" r="56" fill={`url(#${bgGrad})`} stroke={`url(#${ringGrad})`} strokeWidth="3.2" />
      <circle cx="60" cy="60" r="51.5" stroke="#D6A63B" strokeOpacity="0.28" strokeWidth="0.9" />

      {/* Subtle layered forest mountain silhouettes inside crest */}
      <path
        d="M10 82 Q30 71 48 80 T88 78 Q100 75 110 82 A53 53 0 0 1 10 82 Z"
        fill="#0D2C20"
        opacity="0.9"
      />
      <path
        d="M16 90 Q42 82 62 88 T104 88 A52 52 0 0 1 16 90 Z"
        fill="#071911"
        opacity="0.95"
      />

      {/* Faceted Twin Mountain Peaks Emblem */}
      {/* Left Peak */}
      <polygon points="33,57 52,32 52,47 41,57" fill={`url(#${goldLight})`} />
      <polygon points="52,32 62,45 55,51 52,47" fill={`url(#${goldDark})`} />
      {/* Right Peak */}
      <polygon points="51,57 69,30 69,48 59,57" fill={`url(#${goldLight})`} />
      <polygon points="69,30 88,57 78,57 69,48" fill={`url(#${goldDark})`} />

      {/* MADRO Typography inside crest */}
      <text
        x="60"
        y="74"
        textAnchor="middle"
        fill={`url(#${ringGrad})`}
        fontFamily="'Barlow Condensed', sans-serif"
        fontWeight="800"
        fontSize="18.5"
        letterSpacing="3.4"
      >
        MADRO
      </text>

      {/* Subtle gold divider line */}
      <line x1="28" y1="79" x2="92" y2="79" stroke="#D6A63B" strokeOpacity="0.45" strokeWidth="0.9" />
    </svg>
  );
}

export function MadroLogo({ showTagline = true, size = 'md', className = '' }) {
  const sizes = {
    sm: { crest: 'w-9 h-9', title: 'text-xl tracking-[0.22em]', sub: 'text-[7px] tracking-[0.28em]' },
    md: { crest: 'w-11 h-11', title: 'text-[23px] tracking-[0.24em]', sub: 'text-[7.5px] tracking-[0.3em]' },
    lg: { crest: 'w-14 h-14', title: 'text-3xl tracking-[0.26em]', sub: 'text-[9px] tracking-[0.32em]' },
  };
  const cfg = sizes[size] || sizes.md;

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <MadroCrest className={`${cfg.crest} shrink-0 drop-shadow-[0_2px_10px_rgba(214,166,59,0.22)]`} />
      <div className="flex flex-col leading-none">
        <span className={`font-display font-extrabold text-gold-gradient ${cfg.title} leading-none`}>
          MADRO
        </span>
        {showTagline && (
          <span className={`font-sans-body font-medium text-[#A6AAA5] uppercase mt-1 ${cfg.sub} leading-none`}>
            DARE TO BE DIFFERENT
          </span>
        )}
      </div>
    </div>
  );
}

export function MountainSilhouette({ className = '' }) {
  return (
    <svg
      viewBox="0 0 1440 240"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M0 240V168L140 112L255 154L385 88L510 148L660 66L810 142L950 96L1085 152L1240 80L1365 130L1440 98V240H0Z"
        fill="#123B2B"
        fillOpacity="0.32"
      />
      <path
        d="M0 240V192L190 140L325 178L495 110L640 174L790 118L940 172L1115 124L1290 178L1440 142V240H0Z"
        fill="#061B12"
        fillOpacity="0.72"
      />
    </svg>
  );
}
