'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { BreederBadge } from '@/components/BreederBadge';
import { PageHeroBanner } from '@/components/PageHeroBanner';
import { useLanguage } from '@/context/LanguageContext';

export default function AboutPage() {
  const { t } = useLanguage();

  return (
    <div className="bg-[#F7F6F0]">
      <PageHeroBanner
        eyebrow={t.about.eyebrow}
        title={t.about.title}
        subtitle={t.about.subtitle}
        imageSrc="/images/fields-aerial.jpg"
        imageAlt="Al-Salam International greenhouses and trial plots"
      />

      {/* Heritage & Stats */}
      <section className="max-w-[1280px] mx-auto px-5 sm:px-8 py-14 sm:py-18">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-4">
            <h2 className="font-serif text-[30px] sm:text-[36px] font-medium text-[#112A1B] leading-[1.15]">
              {t.about.storyHeading}
            </h2>
            <p className="text-[16px] leading-[1.65] text-[#425248]">{t.about.storyP1}</p>
            <p className="text-[16px] leading-[1.65] text-[#425248]">{t.about.storyP2}</p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4">
              {t.about.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-[8px] bg-[#EFECE3] border border-[#E2DFD5] p-4 text-center"
                >
                  <p className="font-serif text-[26px] font-semibold text-[#10321E]">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-[12.5px] font-medium text-[#526258] leading-snug">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-[10px] overflow-hidden border border-[#E2DFD5] shadow-sm">
              <img
                src="/images/gallery/greenhouse-rows.jpg"
                alt="Commercial protected crop production"
                className="w-full h-[360px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Breeder Partners */}
      <section className="bg-[#F3F1E8] border-y border-[#E3E0D4] py-14">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="text-center max-w-[560px] mx-auto mb-10">
            <h2 className="font-serif text-[28px] sm:text-[34px] font-medium text-[#112A1B]">
              {t.about.partnersHeading}
            </h2>
            <p className="mt-2.5 text-[15.5px] text-[#4A5A50]">
              {t.about.partnersSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-[820px] mx-auto">
            <div className="rounded-[10px] border border-[#E2DFD5] bg-white p-7 flex items-center justify-between gap-6">
              <div>
                <h3 className="text-[18px] font-bold text-[#112A1B]">Ad Rossen Seeds</h3>
                <p className="mt-1.5 text-[14px] text-[#55645B]">
                  MELISSA, TATYANA, NICOLE
                </p>
              </div>
              <BreederBadge breeder="ad-rossen" size="lg" />
            </div>

            <div className="rounded-[10px] border border-[#E2DFD5] bg-white p-7 flex items-center justify-between gap-6">
              <div>
                <h3 className="text-[18px] font-bold text-[#112A1B]">PS Pride Seeds</h3>
                <p className="mt-1.5 text-[14px] text-[#55645B]">
                  PS 01, PS 106, DREW, PS 920, PS 435, PS 055, PS 419, PS 401
                </p>
              </div>
              <BreederBadge breeder="ps-pride" size="lg" />
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="max-w-[1280px] mx-auto px-5 sm:px-8 py-14 sm:py-16">
        <h2 className="font-serif text-[28px] sm:text-[34px] font-medium text-[#112A1B] text-center mb-10">
          {t.about.valuesHeading}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {t.about.values.map((val, idx) => (
            <div
              key={val.title}
              className="rounded-[10px] border border-[#E2DFD5] bg-white p-7"
            >
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#EFECE3] font-serif text-[16px] font-semibold text-[#10321E] mb-4">
                0{idx + 1}
              </span>
              <h3 className="font-serif text-[21px] font-medium text-[#112A1B]">
                {val.title}
              </h3>
              <p className="mt-2.5 text-[14.5px] leading-[1.6] text-[#4A5A50]">
                {val.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Strip */}
      <section className="bg-[#10321E] text-white py-12">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-5">
          <h2 className="font-serif text-[24px] sm:text-[30px] font-medium text-[#FAF9F5]">
            {t.about.ctaTitle}
          </h2>
          <Link
            href="/seeds"
            className="inline-flex items-center gap-2 rounded-[5px] bg-[#DFC178] hover:bg-[#D2B060] text-[#10321E] font-semibold text-[15px] px-6 py-3 transition-colors shrink-0"
          >
            <span>{t.about.ctaButton}</span>
            <ArrowRight className="w-4 h-4 rtl:rotate-180" />
          </Link>
        </div>
      </section>
    </div>
  );
}
