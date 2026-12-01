'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { DiseaseShieldIcon } from '@/components/icons/BotanicalIcons';
import { PageHeroBanner } from '@/components/PageHeroBanner';
import { useLanguage } from '@/context/LanguageContext';

export default function ResearchPage() {
  const { t } = useLanguage();

  return (
    <div className="bg-[#F7F6F0]">
      <PageHeroBanner
        eyebrow={t.research.eyebrow}
        title={t.research.title}
        subtitle={t.research.subtitle}
        imageSrc="/images/rd-greenhouse-banner.jpg"
        imageAlt="Research greenhouse aisles"
      />

      {/* 4-Stage Pipeline */}
      <section className="max-w-[1280px] mx-auto px-5 sm:px-8 py-14 sm:py-16">
        <h2 className="font-serif text-[30px] sm:text-[36px] font-medium text-[#112A1B] mb-9">
          {t.research.stagesHeading}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {t.research.stages.map((stage) => (
            <div
              key={stage.step}
              className="rounded-[10px] border border-[#E2DFD5] bg-white p-6 flex flex-col justify-between"
            >
              <div>
                <span className="inline-block text-[13px] font-bold tracking-[0.12em] text-[#47883B] bg-[#EAF4EC] px-2.5 py-1 rounded">
                  {stage.step}
                </span>
                <h3 className="mt-4 font-serif text-[21px] font-medium text-[#112A1B]">
                  {stage.title}
                </h3>
                <p className="mt-2.5 text-[14.5px] leading-[1.6] text-[#425248]">
                  {stage.body}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Disease Resistance Profiles */}
      <section className="bg-[#F3F1E8] border-y border-[#E3E0D4] py-14">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="max-w-[600px] mb-9">
            <h2 className="font-serif text-[28px] sm:text-[34px] font-medium text-[#112A1B]">
              {t.research.resistanceHeading}
            </h2>
            <p className="mt-2 text-[15.5px] text-[#4A5A50]">
              {t.research.resistanceSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {t.research.resistances.map((item) => (
              <div
                key={item.code}
                className="rounded-[8px] border border-[#E2DFD5] bg-white p-5 flex items-start gap-3.5"
              >
                <DiseaseShieldIcon className="w-7 h-7 text-[#2E7D32] shrink-0 mt-0.5" />
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-[15.5px] text-[#112A1B]">
                      {item.code}
                    </span>
                    <span className="text-[12px] font-medium bg-[#EFECE3] text-[#425248] px-2 py-0.5 rounded">
                      {item.crop}
                    </span>
                  </div>
                  <p className="mt-1 text-[14px] text-[#526258]">{item.name}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Agronomy Support CTA */}
      <section className="bg-[#10321E] text-white py-12">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h2 className="font-serif text-[26px] sm:text-[32px] font-medium text-[#FAF9F5]">
              {t.research.supportTitle}
            </h2>
            <p className="mt-1.5 text-[15px] text-[#D7E2DA]">
              {t.research.supportBody}
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-[5px] bg-[#DFC178] hover:bg-[#D2B060] text-[#10321E] font-semibold text-[15px] px-6 py-3 transition-colors shrink-0"
          >
            <span>{t.research.supportCta}</span>
            <ArrowRight className="w-4 h-4 rtl:rotate-180" />
          </Link>
        </div>
      </section>
    </div>
  );
}
