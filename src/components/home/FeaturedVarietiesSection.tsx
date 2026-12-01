'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { BreederBadge } from '@/components/BreederBadge';
import { DiseaseShieldIcon } from '@/components/icons/BotanicalIcons';
import { useLanguage } from '@/context/LanguageContext';
import { getAllVarieties } from '@/services/seedsService';

const FEATURED_SLUGS = ['melissa', 'ps-01', 'ps-435', 'ps-419'];

export function FeaturedVarietiesSection() {
  const { locale, t } = useLanguage();
  const all = getAllVarieties();
  const featured = FEATURED_SLUGS.map((slug) =>
    all.find((item) => item.slug === slug),
  ).filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <section className="bg-[#F7F6F0] py-16 sm:py-22">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-10 sm:mb-12">
          <div>
            <p className="text-[11.5px] font-semibold tracking-[0.22em] uppercase text-[#47883B] mb-2">
              {t.home.featured.eyebrow}
            </p>
            <h2 className="font-serif text-[32px] sm:text-[40px] font-medium text-[#112A1B] leading-[1.15]">
              {t.home.featured.title}
            </h2>
            <p className="mt-2.5 text-[15.5px] text-[#4A5A50] max-w-[540px]">
              {t.home.featured.subtitle}
            </p>
          </div>

          <Link
            href="/seeds"
            className="inline-flex items-center gap-2 text-[14.5px] font-semibold text-[#10321E] hover:text-[#47883B] transition-colors shrink-0"
          >
            <span>{t.home.featured.viewAll}</span>
            <ArrowRight className="w-4 h-4 rtl:rotate-180" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {featured.map((variety) => (
            <Link
              key={variety.id}
              href={`/seeds/${variety.slug}`}
              className="group rounded-[10px] border border-[#E5E2D7] bg-white p-5 flex flex-col justify-between transition-all duration-200 hover:border-[#B8CBB5] hover:shadow-[0_12px_28px_rgba(16,50,30,0.08)]"
            >
              <div>
                <div className="aspect-[4/3] w-full bg-white flex items-center justify-center overflow-hidden mb-3 rounded-[4px]">
                  <img
                    src={variety.primaryImage}
                    alt={`${variety.name} - ${variety.categoryLabel[locale]}`}
                    className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                </div>

                <div className="mb-2.5 min-h-[26px] flex items-center justify-between gap-2">
                  <BreederBadge breeder={variety.breeder} size="sm" />
                  <span className="text-[11.5px] font-medium px-2 py-0.5 rounded bg-[#EFECE3] text-[#425248]">
                    {variety.seasonLabel[locale]}
                  </span>
                </div>
              </div>

              <div className="pt-2 border-t border-[#F0EDE4]">
                <div className="flex items-end justify-between gap-2">
                  <div className="min-w-0">
                    <h3 className="text-[16.5px] font-bold tracking-[0.02em] text-[#112A1B] truncate">
                      {variety.name}
                    </h3>
                    <p className="text-[13px] text-[#5A675E] truncate mt-0.5">
                      {variety.categoryLabel[locale]}
                    </p>
                  </div>

                  <span className="w-7 h-7 rounded-full border border-[#DFC178]/85 bg-[#FBF7EE] flex items-center justify-center text-[#9A7A32] shrink-0 transition-colors group-hover:bg-[#DFC178] group-hover:text-[#10321E]">
                    <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
                  </span>
                </div>

                <div className="mt-3 flex items-center gap-1.5 text-[12px] text-[#4A5A50]">
                  <DiseaseShieldIcon className="w-4 h-4 text-[#47883B] shrink-0" />
                  <span className="truncate">{variety.diseaseResistance.join(', ')}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
