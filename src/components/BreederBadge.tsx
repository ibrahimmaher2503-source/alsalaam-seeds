import React from 'react';
import type { BreederBrand } from '@/types/seed';

export function BreederBadge({
  breeder,
  size = 'sm',
}: {
  breeder: BreederBrand;
  size?: 'sm' | 'lg';
}) {
  if (breeder === 'ad-rossen') {
    const scaleClass = size === 'lg' ? 'scale-105' : '';
    return (
      <div
        className={`inline-flex flex-col items-end leading-none select-none ${scaleClass}`}
        aria-label="Ad Rossen Seeds"
      >
        <div className="flex items-center gap-1">
          <span
            className={`font-extrabold italic tracking-tight text-[#C72B27] ${
              size === 'lg' ? 'text-[16px]' : 'text-[11px]'
            }`}
          >
            AD ROSSEN
          </span>
        </div>
        <div className="flex items-center gap-1 mt-0.5">
          <span
            className={`text-[#3C8E3E] font-medium italic ${
              size === 'lg' ? 'text-[8px]' : 'text-[6.5px]'
            }`}
          >
            First in
          </span>
          <span
            className={`font-extrabold tracking-wider text-[#2F7D32] ${
              size === 'lg' ? 'text-[13px]' : 'text-[9.5px]'
            }`}
          >
            SEEDS
          </span>
        </div>
      </div>
    );
  }

  /* PS Pride Seeds badge matching the real catalog logo */
  return (
    <div
      className="inline-flex items-center gap-1.5 select-none"
      aria-label="PS Pride Seeds"
    >
      <svg
        viewBox="0 0 36 32"
        fill="none"
        className={size === 'lg' ? 'w-8 h-7' : 'w-6 h-5'}
        aria-hidden="true"
      >
        {/* Golden-amber swooping base crescent */}
        <path
          d="M5 18C5 25.5 11.5 29.5 20.5 28.5C14 27 10.5 22.8 11.5 17C12.2 12.8 15.8 9.2 21 7.2C11.8 7.5 5 11.8 5 18Z"
          fill="#D9932B"
        />
        {/* Green leaf sweeping across top */}
        <path
          d="M12.5 12C17.5 7 25 4.8 33.5 5.2C28 10.5 21 13.5 12.5 12Z"
          fill="#4A9B3B"
        />
        {/* Bold Ps inside emblem */}
        <text
          x="13.5"
          y="21"
          fill="#1B5E28"
          fontSize="12"
          fontWeight="800"
          fontStyle="italic"
          fontFamily="sans-serif"
        >
          Ps
        </text>
      </svg>
      <div className="flex flex-col leading-none">
        <span
          className={`font-bold tracking-tight text-[#2B6E33] ${
            size === 'lg' ? 'text-[15px]' : 'text-[11px]'
          }`}
        >
          Pride
        </span>
        <span
          className={`font-semibold uppercase tracking-[0.14em] text-[#6B8B6E] mt-0.5 ${
            size === 'lg' ? 'text-[7px]' : 'text-[5.5px]'
          }`}
        >
          SEEDS
        </span>
      </div>
    </div>
  );
}
