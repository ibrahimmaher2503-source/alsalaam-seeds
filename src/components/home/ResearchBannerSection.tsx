'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { RdSeedlingIcon } from '@/components/icons/BotanicalIcons';
import { useLanguage } from '@/context/LanguageContext';

export function ResearchBannerSection() {
  const { t } = useLanguage();

  return (
    <section className="relative overflow-hidden bg-[#10321E] text-white">
      <div className="absolute inset-0">
        <img
          src="/images/rd-greenhouse-banner.jpg"
          alt="Modern research greenhouse rows"
          className="h-full w-full object-cover object-[center_72%]"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(12,39,23,0.82) 0%, rgba(16,49,29,0.58) 50%, rgba(12,39,23,0.78) 100%)',
          }}
        />
      </div>

      <div className="relative z-10 max-w-[1280px] mx-auto px-5 sm:px-8 py-12 sm:py-16 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-center gap-5 sm:gap-7">
          <RdSeedlingIcon className="w-13 h-13 sm:w-16 sm:h-16 text-[#E2ECE5] shrink-0" />
          <div className="w-px h-14 sm:h-16 bg-white/35 shrink-0" aria-hidden="true" />
          <h2 className="font-serif text-[27px] sm:text-[34px] leading-[1.2] font-medium text-[#FAF9F5]">
            <span className="block">{t.home.rdBannerLine1}</span>
            <span className="block">{t.home.rdBannerLine2}</span>
          </h2>
        </div>

        <Link
          href="/research"
          className="inline-flex items-center gap-2.5 rounded-[5px] bg-[#DFC178] hover:bg-[#D2B060] text-[#10321E] font-semibold text-[15px] px-6 py-3.5 shadow-[0_8px_20px_rgba(0,0,0,0.25)] transition-colors shrink-0"
        >
          <span>{t.home.rdBannerCta}</span>
          <ArrowRight className="w-4 h-4 rtl:rotate-180" />
        </Link>
      </div>
    </section>
  );
}
