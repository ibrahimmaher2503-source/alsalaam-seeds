'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { getFilterCounts } from '@/services/seedsService';

export function CultivationSystemsSection() {
  const { t } = useLanguage();
  const counts = getFilterCounts();

  return (
    <section className="bg-[#F7F6F0] py-16 sm:py-22">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="text-center max-w-[600px] mx-auto mb-11 sm:mb-13">
          <p className="text-[11.5px] font-semibold tracking-[0.22em] uppercase text-[#47883B] mb-2">
            {t.home.systemsSection.eyebrow}
          </p>
          <h2 className="font-serif text-[32px] sm:text-[40px] font-medium text-[#112A1B] leading-[1.15]">
            {t.home.systemsSection.title}
          </h2>
          <p className="mt-3 text-[15.5px] text-[#4A5A50]">
            {t.home.systemsSection.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {t.home.systemsSection.cards.map((card) => {
            const count = counts.growingMethods[card.method];
            return (
              <Link
                key={card.method}
                href={`/seeds?method=${card.method}`}
                className="group rounded-[12px] overflow-hidden border border-[#E4E1D6] bg-white flex flex-col justify-between transition-all duration-200 hover:border-[#B8CBB5] hover:shadow-[0_14px_30px_rgba(16,50,30,0.08)]"
              >
                <div>
                  <div className="relative h-[220px] overflow-hidden bg-[#10321E]">
                    <img
                      src={card.image}
                      alt={card.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0D2B19]/65 via-transparent to-transparent" />
                    <span className="absolute bottom-3 start-4 inline-flex items-center rounded-full bg-[#10321E]/90 px-3 py-1 text-[12px] font-semibold text-[#DFC178]">
                      {count} {t.home.systemsSection.varietiesCountLabel}
                    </span>
                  </div>

                  <div className="p-6">
                    <p className="text-[12px] font-semibold text-[#47883B]">
                      {card.crops}
                    </p>
                    <h3 className="mt-1.5 font-serif text-[23px] font-medium text-[#112A1B]">
                      {card.title}
                    </h3>
                    <p className="mt-2.5 text-[14.5px] leading-[1.6] text-[#4A5A50]">
                      {card.body}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-5 pt-2 flex items-center justify-between text-[14px] font-semibold text-[#10321E] group-hover:text-[#47883B] transition-colors">
                  <span>{t.home.systemsSection.exploreCta}</span>
                  <ArrowRight className="w-4 h-4 rtl:rotate-180" />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
