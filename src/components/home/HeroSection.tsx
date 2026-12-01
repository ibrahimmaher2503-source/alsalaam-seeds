'use client';

import Link from 'next/link';
import { ArrowRight, Download } from 'lucide-react';
import { HeroWaveDivider } from '@/components/home/HeroWaveDivider';
import { useLanguage } from '@/context/LanguageContext';

export function HeroSection() {
  const { dir, t } = useLanguage();
  const gradientDir = dir === 'rtl' ? 'to left' : 'to right';

  return (
    <section className="relative overflow-hidden bg-[#0D2B19] text-white min-h-[640px] sm:min-h-[700px] lg:min-h-[760px] flex items-center">
      {/* Full-bleed seamless leafy cucumber vine photography extending behind navbar */}
      <div className="absolute inset-0">
        <img
          src="/images/hero-cucumbers.jpg"
          alt="Hanging glossy greenhouse cucumbers with yellow blossoms"
          className="h-full w-full object-cover object-[66%_center] sm:object-center rtl:-scale-x-100"
        />
        {/* Translucent readability wash on the text side only — keeps blurred botanical leaves visible */}
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(${gradientDir}, rgba(10,33,19,0.72) 0%, rgba(12,39,23,0.48) 40%, rgba(12,39,23,0.14) 62%, rgba(12,39,23,0) 80%)`,
          }}
        />
        <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#081E11]/70 via-[#0A2415]/30 to-transparent" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 w-full max-w-[1280px] mx-auto px-5 sm:px-8 pt-[124px] sm:pt-[142px] pb-[155px] sm:pb-[190px]">
        <div className="max-w-[680px]">
          <p className="text-[12.5px] sm:text-[13px] font-medium tracking-[0.26em] uppercase text-[#D1DFD5] mb-3.5">
            {t.brand.eyebrow}
          </p>

          <h1 className="font-serif text-[40px] sm:text-[54px] lg:text-[62px] leading-[1.06] font-medium text-[#FAF9F5] tracking-[-0.01em] drop-shadow-[0_2px_10px_rgba(0,0,0,0.22)]">
            <span className="block">{t.home.heroTitleLine1}</span>
            <span className="block">{t.home.heroTitleLine2}</span>
          </h1>

          <p className="mt-5 text-[16.5px] sm:text-[18.5px] leading-[1.55] text-[#E4EDE7] max-w-[440px]">
            {t.home.heroSubtitle}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5 sm:gap-4">
            <Link
              href="/seeds"
              className="inline-flex items-center gap-2.5 rounded-[5px] bg-[#DFC178] hover:bg-[#D2B060] text-[#10321E] font-semibold text-[15px] px-6 py-3.5 shadow-[0_10px_24px_rgba(0,0,0,0.25)] transition-colors"
            >
              <span>{t.home.exploreVarieties}</span>
              <ArrowRight className="w-4 h-4 rtl:rotate-180" />
            </Link>

            <a
              href="/catalogues/Al-Salam-Seeds-Catalogue.pdf"
              download="Al-Salam-Seeds-Catalogue.pdf"
              className="inline-flex items-center gap-2.5 rounded-[5px] border border-white/45 bg-[#10321E]/45 hover:bg-[#164227]/80 text-[#FAF9F5] font-medium text-[15px] px-6 py-3.5 backdrop-blur-[2px] transition-colors"
            >
              <Download className="w-4 h-4 text-[#DCE6DF]" />
              <span>{t.home.downloadCatalogue}</span>
            </a>
          </div>
        </div>
      </div>

      <HeroWaveDivider />
    </section>
  );
}
