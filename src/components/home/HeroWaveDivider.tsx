import React from 'react';

export function HeroWaveDivider() {
  return (
    <div
      className="pointer-events-none absolute inset-x-0 bottom-0 w-full overflow-hidden leading-none z-10"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 150"
        preserveAspectRatio="none"
        className="w-full h-[84px] sm:h-[112px] lg:h-[136px] block rtl:-scale-x-100"
      >
        <defs>
          <linearGradient id="alsalamHeroWave" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#2A5C24" />
            <stop offset="32%" stopColor="#4F8D34" />
            <stop offset="68%" stopColor="#6EAD41" />
            <stop offset="100%" stopColor="#3B722A" />
          </linearGradient>
        </defs>
        {/* Subtle dark olive edge under the glowing meadow ribbon */}
        <path
          d="M0,18 C220,76 520,88 860,52 C1110,25 1300,66 1440,104 L1440,150 L0,150 Z"
          fill="#1D431A"
          opacity="0.72"
        />
        {/* Sweeping sculptural meadow-green ribbon matching the reference curve */}
        <path
          d="M0,26 C225,84 525,94 865,58 C1115,32 1305,72 1440,110 L1440,150 L0,150 Z"
          fill="url(#alsalamHeroWave)"
        />
        {/* Warm cream strip rising cleanly beneath the green wave */}
        <path
          d="M0,62 C250,114 555,118 890,78 C1135,48 1315,86 1440,122 L1440,150 L0,150 Z"
          fill="#F4F2E9"
        />
      </svg>
    </div>
  );
}
