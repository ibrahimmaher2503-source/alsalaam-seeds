'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { BreederBadge } from '@/components/BreederBadge';
import { useLanguage } from '@/context/LanguageContext';

export function AboutSnapshotSection() {
  const { t } = useLanguage();

  return (
    <section className="bg-[#EFECE3] border-y border-[#E2DFD4] py-16 sm:py-22">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Layered Field Photography */}
          <div className="lg:col-span-6 relative pb-6 sm:pb-8">
            <div className="rounded-[12px] overflow-hidden border border-[#DCD8CC] shadow-md bg-[#10321E]">
              <img
                src="/images/fields-aerial.jpg"
                alt="Al-Salam regional trial station and commercial greenhouses"
                className="w-full h-[310px] sm:h-[380px] object-cover"
              />
            </div>

            <div className="hidden sm:block absolute bottom-0 end-4 w-[210px] rounded-[10px] overflow-hidden border-4 border-[#EFECE3] shadow-lg">
              <img
                src="/images/gallery/yellow-blossom.jpg"
                alt="Yellow vegetable blossom on healthy vine"
                className="w-full h-[140px] object-cover"
              />
            </div>

            <div className="mt-4 sm:mt-0 sm:absolute sm:bottom-3 sm:start-4 inline-flex items-center rounded-[6px] bg-[#10321E] text-[#FAF9F5] px-4 py-2.5 text-[13px] font-medium shadow-md">
              <span className="w-2 h-2 rounded-full bg-[#DFC178] me-2.5 shrink-0" />
              <span>{t.home.aboutSnapshot.badge}</span>
            </div>
          </div>

          {/* Editorial Content & Stats */}
          <div className="lg:col-span-6 space-y-5">
            <div>
              <p className="text-[11.5px] font-semibold tracking-[0.22em] uppercase text-[#47883B] mb-2">
                {t.home.aboutSnapshot.eyebrow}
              </p>
              <h2 className="font-serif text-[32px] sm:text-[40px] font-medium text-[#112A1B] leading-[1.14]">
                {t.home.aboutSnapshot.title}
              </h2>
            </div>

            <p className="text-[15.5px] leading-[1.65] text-[#425248]">
              {t.home.aboutSnapshot.p1}
            </p>
            <p className="text-[15.5px] leading-[1.65] text-[#425248]">
              {t.home.aboutSnapshot.p2}
            </p>

            {/* 4 Compact Stat Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
              {t.about.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-[8px] bg-white border border-[#E2DFD5] p-3.5 text-center"
                >
                  <p className="font-serif text-[24px] font-semibold text-[#10321E] leading-none">
                    {stat.value}
                  </p>
                  <p className="mt-1.5 text-[12px] font-medium text-[#55645B] leading-snug">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            {/* Breeder Partners + Links */}
            <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#DEDAD0]">
              <div className="flex items-center gap-5 pt-2 sm:pt-0">
                <span className="text-[12px] font-semibold uppercase tracking-wider text-[#6B7870]">
                  {t.home.aboutSnapshot.partnersLabel}:
                </span>
                <BreederBadge breeder="ad-rossen" size="sm" />
                <BreederBadge breeder="ps-pride" size="sm" />
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#10321E] hover:text-[#47883B] transition-colors"
                >
                  <span>{t.home.aboutSnapshot.learnAbout}</span>
                  <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
                </Link>
                <Link
                  href="/our-fields"
                  className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#47883B] hover:text-[#10321E] transition-colors"
                >
                  <span>{t.home.aboutSnapshot.exploreFields}</span>
                  <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
