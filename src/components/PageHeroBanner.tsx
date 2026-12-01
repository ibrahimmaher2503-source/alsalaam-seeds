'use client';

import React from 'react';
import { useLanguage } from '@/context/LanguageContext';

export function PageHeroBanner({
  eyebrow,
  title,
  subtitle,
  imageSrc,
  imageAlt,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
  imageSrc: string;
  imageAlt: string;
}) {
  const { dir } = useLanguage();
  const gradientDir = dir === 'rtl' ? 'to left' : 'to right';

  return (
    <section className="relative overflow-hidden bg-[#0D2B19] text-white">
      <div className="absolute inset-0">
        <img
          src={imageSrc}
          alt={imageAlt}
          className="h-full w-full object-cover object-center rtl:-scale-x-100"
        />
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(${gradientDir}, #0D2B19 0%, #0E2F1B 48%, rgba(14,47,27,0.78) 72%, rgba(14,47,27,0.42) 100%)`,
          }}
        />
      </div>

      <div className="relative z-10 max-w-[1280px] mx-auto px-5 sm:px-8 py-14 sm:py-18">
        <p className="text-[11.5px] font-medium tracking-[0.22em] uppercase text-[#DFC178] mb-2.5">
          {eyebrow}
        </p>
        <h1 className="font-serif text-[34px] sm:text-[46px] font-medium text-[#FAF9F5] leading-[1.12] max-w-[680px]">
          {title}
        </h1>
        <p className="mt-3 text-[15.5px] sm:text-[17px] text-[#D7E2DA] max-w-[600px] leading-[1.6]">
          {subtitle}
        </p>
      </div>
    </section>
  );
}
