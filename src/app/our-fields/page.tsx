'use client';

import Link from 'next/link';
import { ArrowRight, MapPin, Sun } from 'lucide-react';
import { PageHeroBanner } from '@/components/PageHeroBanner';
import { useLanguage } from '@/context/LanguageContext';

export default function OurFieldsPage() {
  const { t } = useLanguage();

  return (
    <div className="bg-[#F7F6F0]">
      <PageHeroBanner
        eyebrow={t.fields.eyebrow}
        title={t.fields.title}
        subtitle={t.fields.subtitle}
        imageSrc="/images/fields-aerial.jpg"
        imageAlt="Al-Salam trial stations and agricultural greenhouses"
      />

      {/* Overview */}
      <section className="max-w-[1280px] mx-auto px-5 sm:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-4">
            <h2 className="font-serif text-[30px] sm:text-[36px] font-medium text-[#112A1B] leading-[1.15]">
              {t.fields.overviewHeading}
            </h2>
            <p className="text-[16px] leading-[1.65] text-[#425248]">
              {t.fields.overviewBody}
            </p>
            <Link
              href="/seeds"
              className="inline-flex items-center gap-2 rounded-[5px] bg-[#DFC178] hover:bg-[#D2B060] text-[#10321E] font-semibold text-[14.5px] px-5 py-2.5 transition-colors mt-2"
            >
              <span>{t.home.exploreVarieties}</span>
              <ArrowRight className="w-4 h-4 rtl:rotate-180" />
            </Link>
          </div>
          <div className="lg:col-span-6 grid grid-cols-2 gap-3.5">
            <img
              src="/images/gallery/fruiting-vine.jpg"
              alt="Fruiting greenhouse cucumber vine"
              className="rounded-[8px] h-[220px] w-full object-cover border border-[#E2DFD5]"
            />
            <img
              src="/images/gallery/yellow-blossom.jpg"
              alt="Healthy cucumber blossoms"
              className="rounded-[8px] h-[220px] w-full object-cover border border-[#E2DFD5]"
            />
          </div>
        </div>
      </section>

      {/* Regional Stations */}
      <section className="bg-[#F3F1E8] border-y border-[#E3E0D4] py-14">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <h2 className="font-serif text-[28px] sm:text-[34px] font-medium text-[#112A1B] mb-8">
            {t.fields.stationsHeading}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {t.fields.stations.map((station) => (
              <div
                key={station.name}
                className="rounded-[10px] border border-[#E2DFD5] bg-white p-6 flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-center gap-2 text-[13px] font-semibold text-[#47883B] mb-2">
                    <MapPin className="w-4 h-4 shrink-0" />
                    <span>{station.region}</span>
                  </div>
                  <h3 className="font-serif text-[22px] font-medium text-[#112A1B]">
                    {station.name}
                  </h3>
                  <p className="mt-2.5 text-[14.5px] leading-[1.6] text-[#425248]">
                    {station.focus}
                  </p>
                </div>
                <div className="pt-3 border-t border-[#ECE9DF] flex items-center gap-2 text-[13px] text-[#5B685F]">
                  <Sun className="w-4 h-4 text-[#C69C3A] shrink-0" />
                  <span>{station.climate}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cultivation Systems */}
      <section className="max-w-[1280px] mx-auto px-5 sm:px-8 py-14">
        <h2 className="font-serif text-[28px] sm:text-[34px] font-medium text-[#112A1B] mb-8">
          {t.fields.systemsHeading}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {t.fields.systems.map((sys) => (
            <div
              key={sys.title}
              className="rounded-[10px] border border-[#E2DFD5] bg-white p-6"
            >
              <h3 className="font-serif text-[21px] font-medium text-[#112A1B]">
                {sys.title}
              </h3>
              <p className="mt-2.5 text-[14.5px] leading-[1.6] text-[#425248]">
                {sys.body}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
