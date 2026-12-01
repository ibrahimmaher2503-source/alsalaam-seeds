'use client';

import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';

export function BrandLogo({ compact = false }: { compact?: boolean }) {
  const { t } = useLanguage();

  return (
    <Link href="/" className="inline-flex items-center gap-2 sm:gap-3 group shrink-0 min-w-0">
      <svg
        viewBox="0 0 54 54"
        fill="none"
        className={`${compact ? 'w-9 h-9' : 'w-9 h-9 sm:w-11 sm:h-11'} shrink-0 transition-transform duration-300 group-hover:scale-105`}
        aria-hidden="true"
      >
        <path
          d="M27 7C17 7.5 9.5 15.5 9.5 25.5C9.5 34.8 16.4 42.5 25.4 43.8C20.5 38.5 18.8 31.2 21.5 23.8C23.6 18 27.6 12.8 32.8 9.2C31 7.8 29.1 7 27 7Z"
          fill="#6FC245"
        />
        <path
          d="M36.5 12.2C32.2 16 28.4 21.2 26.8 27.4C25.2 33.6 26.6 40 30.8 44.5C38.6 42.6 44.5 35.6 44.5 27.2C44.5 20.8 41.3 15.3 36.5 12.2Z"
          fill="#2D8B44"
        />
        <path
          d="M15.5 32.5C21.5 36.2 29.4 37 36.5 33.8"
          stroke="#A8E063"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>

      <div className="flex flex-col leading-none min-w-0">
        <span className="text-[14.5px] sm:text-[17px] font-bold tracking-[0.06em] text-white truncate">
          {t.brand.topName}
        </span>
        <span className="text-[11px] sm:text-[13px] font-semibold tracking-[0.09em] text-white/95 mt-0.5 truncate">
          {t.brand.subName}
        </span>
        <span className="hidden sm:block text-[9px] tracking-[0.02em] text-[#C6D5CA] mt-1 font-normal">
          {t.brand.tagline}
        </span>
      </div>
    </Link>
  );
}
