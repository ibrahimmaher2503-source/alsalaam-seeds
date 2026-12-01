'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { CropOutlineIcon } from '@/components/icons/BotanicalIcons';
import { CROP_PORTFOLIO } from '@/data/varieties';
import { useLanguage } from '@/context/LanguageContext';

export function SeedPortfolioSection() {
  const { locale, t } = useLanguage();

  return (
    <section className="bg-[#F7F6F0] py-16 sm:py-22">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="text-center max-w-[560px] mx-auto mb-11 sm:mb-14">
          <h2 className="font-serif text-[34px] sm:text-[42px] font-medium text-[#112A1B] leading-[1.15]">
            {t.home.portfolioTitle}
          </h2>
          <p className="mt-3 text-[15.5px] sm:text-[16.5px] leading-[1.55] text-[#4A5A50]">
            {t.home.portfolioSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5">
          {CROP_PORTFOLIO.map((item) => (
            <Link
              key={item.crop}
              href={`/seeds?crop=${item.crop}`}
              className="group relative h-[350px] sm:h-[385px] lg:h-[405px] rounded-[12px] overflow-hidden shadow-[0_8px_22px_rgba(16,50,30,0.09)] bg-[#0E311C] block"
            >
              <img
                src={item.image}
                alt={item.fullLabel[locale]}
                className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />

              {/* Rich emerald-forest bottom 42% matching reference */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(to top, rgba(11,39,22,0.98) 0%, rgba(14,49,28,0.88) 28%, rgba(14,49,28,0.34) 52%, rgba(14,49,28,0) 74%)',
                }}
              />

              <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 flex items-end justify-between gap-2">
                <div>
                  <CropOutlineIcon
                    crop={item.crop}
                    className="w-9 h-9 text-white/95 mb-2.5"
                  />
                  <h3 className="text-[18px] sm:text-[19px] leading-[1.18] font-medium text-white">
                    <span className="block">{item.titleLine1[locale]}</span>
                    <span className="block">{item.titleLine2[locale]}</span>
                  </h3>
                </div>

                <span className="w-8 h-8 rounded-full border border-white/65 flex items-center justify-center text-white shrink-0 transition-colors duration-200 group-hover:bg-[#DFC178] group-hover:border-[#DFC178] group-hover:text-[#10321E]">
                  <ArrowRight className="w-4 h-4 rtl:rotate-180" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
