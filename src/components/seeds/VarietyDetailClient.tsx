'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronRight,
  Home,
  Mail,
} from 'lucide-react';
import { BreederBadge } from '@/components/BreederBadge';
import {
  DiseaseShieldIcon,
  GrowingMethodIcon,
  HourglassShelfIcon,
  SeasonIcon,
  YieldTrendIcon,
} from '@/components/icons/BotanicalIcons';
import { VarietyEnquiryPanel } from '@/components/seeds/VarietyEnquiryPanel';
import { useLanguage } from '@/context/LanguageContext';
import type { SeedVariety } from '@/types/seed';

export function VarietyDetailClient({
  variety,
  related,
}: {
  variety: SeedVariety;
  related: SeedVariety[];
}) {
  const { locale, t } = useLanguage();
  const [activeImgIndex, setActiveImgIndex] = useState(0);
  const [enquiryOpen, setEnquiryOpen] = useState(false);

  const images =
    variety.galleryImages.length > 0
      ? variety.galleryImages
      : [variety.primaryImage];

  function handlePrev() {
    setActiveImgIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  }

  function handleNext() {
    setActiveImgIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  }

  function openEnquiry() {
    setEnquiryOpen(true);
    setTimeout(() => {
      document
        .getElementById('variety-enquiry-section')
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  }

  const cropLabel = t.catalog.crops[variety.crop];
  const subtitleText =
    locale === 'en'
      ? variety.categoryLabel.en.includes('(')
        ? `${variety.seasonLabel.en} ${cropLabel}`
        : variety.categoryLabel.en
      : variety.categoryLabel.ar;

  const specs = [
    {
      icon: SeasonIcon,
      label: t.detail.specs.season,
      value: variety.seasonLabel[locale],
    },
    {
      icon: GrowingMethodIcon,
      label: t.detail.specs.growingMethod,
      value: variety.growingMethodLabel[locale],
    },
    {
      icon: YieldTrendIcon,
      label: t.detail.specs.yield,
      value: variety.yieldRating[locale],
    },
    {
      icon: HourglassShelfIcon,
      label: t.detail.specs.shelfLife,
      value: variety.shelfLife[locale],
    },
  ];

  return (
    <div className="bg-[#F7F6F0] min-h-[75vh]">
      {/* Breadcrumb Bar */}
      <div className="border-b border-[#E4E1D6] bg-[#F7F6F0]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-3.5 flex flex-wrap items-center gap-2 text-[13.5px] text-[#5B685F]">
          <Link
            href="/"
            aria-label="Home"
            className="hover:text-[#10321E] transition-colors inline-flex items-center"
          >
            <Home className="w-4 h-4" />
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-[#9AA49C] rtl:rotate-180" />
          <Link href="/seeds" className="hover:text-[#10321E] transition-colors">
            {t.detail.seedsBreadcrumb}
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-[#9AA49C] rtl:rotate-180" />
          <Link
            href={`/seeds?crop=${variety.crop}`}
            className="hover:text-[#10321E] transition-colors"
          >
            {cropLabel}
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-[#9AA49C] rtl:rotate-180" />
          <span className="font-semibold text-[#112A1B]">{variety.name}</span>
        </div>
      </div>

      {/* Main Two-Column Detail View */}
      <section className="max-w-[1280px] mx-auto px-5 sm:px-8 py-9 sm:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-11 items-start">
          {/* Left Gallery */}
          <div className="lg:col-span-6">
            <div className="rounded-[10px] border border-[#E5E2D7] bg-white p-4 sm:p-6 aspect-[4/3] flex items-center justify-center overflow-hidden shadow-xs">
              <img
                src={images[activeImgIndex]}
                alt={`${variety.name} view ${activeImgIndex + 1}`}
                className="h-full w-full object-contain rounded-[6px]"
              />
            </div>

            {images.length > 1 && (
              <div className="mt-4 flex items-center justify-center gap-2.5 sm:gap-3">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous image"
                  className="w-8 h-8 rounded-full bg-[#DFC178] hover:bg-[#D2B060] text-[#10321E] flex items-center justify-center transition-colors shrink-0 cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4 rtl:rotate-180" />
                </button>

                <div className="flex items-center gap-2.5 overflow-x-auto py-1">
                  {images.map((src, idx) => (
                    <button
                      key={src + idx}
                      type="button"
                      onClick={() => setActiveImgIndex(idx)}
                      aria-label={`Select image ${idx + 1}`}
                      className={`w-20 h-14 sm:w-24 sm:h-16 rounded-[6px] overflow-hidden border-2 bg-white shrink-0 transition-all cursor-pointer ${
                        idx === activeImgIndex
                          ? 'border-[#47883B] shadow-sm'
                          : 'border-[#E0DDD2] opacity-80 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={src}
                        alt=""
                        className="h-full w-full object-cover"
                      />
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next image"
                  className="w-8 h-8 rounded-full bg-[#DFC178] hover:bg-[#D2B060] text-[#10321E] flex items-center justify-center transition-colors shrink-0 cursor-pointer"
                >
                  <ArrowRight className="w-4 h-4 rtl:rotate-180" />
                </button>
              </div>
            )}
          </div>

          {/* Right Specifications & Characteristics */}
          <div className="lg:col-span-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h1 className="font-serif text-[36px] sm:text-[44px] leading-[1.06] font-medium text-[#112A1B] tracking-[0.01em]">
                  {variety.name}
                </h1>
                <p className="mt-1 text-[17px] font-medium text-[#2A4233]">
                  {subtitleText}
                </p>
              </div>
              <div className="pt-1 shrink-0">
                <BreederBadge breeder={variety.breeder} size="lg" />
              </div>
            </div>

            <p className="mt-4 text-[15.5px] leading-[1.6] text-[#425248]">
              {variety.shortDescription[locale]}
            </p>

            {/* 4 Soft Stone Spec Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6">
              {specs.map((spec) => {
                const Icon = spec.icon;
                return (
                  <div
                    key={spec.label}
                    className="rounded-[8px] bg-[#EFECE3] px-3 py-4 text-center flex flex-col items-center justify-center"
                  >
                    <Icon className="w-6 h-6 text-[#1E402B] mb-2" />
                    <span className="text-[12px] text-[#5B685F] leading-tight">
                      {spec.label}
                    </span>
                    <span className="mt-1 text-[14px] font-semibold text-[#112A1B] leading-tight">
                      {spec.value}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Key Characteristics + Disease Resistance + Enquiry CTA */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 mt-7 pt-6 border-t border-[#E2DFD5]">
              <div className="sm:col-span-7">
                <h2 className="text-[16.5px] font-semibold text-[#112A1B] mb-3.5">
                  {t.detail.keyCharacteristics}
                </h2>
                <ul className="space-y-2.5">
                  {variety.characteristics[locale].map((point, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-[14px] leading-[1.45] text-[#35463B]"
                    >
                      <Check className="w-4 h-4 text-[#47883B] shrink-0 mt-0.5 stroke-[2.5]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="sm:col-span-5 flex flex-col justify-between gap-5">
                <div>
                  <h2 className="text-[16.5px] font-semibold text-[#112A1B] mb-3">
                    {t.detail.diseaseResistance}
                  </h2>
                  <div className="rounded-[8px] border border-[#E2DFD5] bg-white px-4 py-3.5 flex items-center gap-3">
                    <DiseaseShieldIcon className="w-6 h-6 text-[#1E402B] shrink-0" />
                    <span className="text-[14px] font-semibold text-[#112A1B]">
                      {variety.diseaseResistance.join(' , ')}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={openEnquiry}
                  className="w-full rounded-[6px] bg-[#DFC178] hover:bg-[#D2B060] text-[#10321E] font-semibold text-[14.5px] px-4 py-3.5 inline-flex items-center justify-center gap-2 shadow-xs transition-colors cursor-pointer"
                >
                  <Mail className="w-4 h-4 shrink-0" />
                  <span>{t.detail.enquireCta}</span>
                  <ArrowRight className="w-4 h-4 shrink-0 rtl:rotate-180" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Inline Pre-filled Variety Enquiry Form */}
        {enquiryOpen && (
          <div id="variety-enquiry-section" className="mt-12 scroll-mt-24">
            <VarietyEnquiryPanel
              defaultVarietySlug={variety.slug}
              defaultVarietyName={variety.name}
            />
          </div>
        )}
      </section>

      {/* Related Varieties Strip */}
      <section className="border-t border-[#E4E1D6] bg-[#F3F1E8] py-12">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-7">
            <h2 className="font-serif text-[26px] sm:text-[30px] font-medium text-[#112A1B]">
              {t.detail.relatedTitle}
            </h2>
            <Link
              href="/seeds"
              className="text-[14px] font-semibold text-[#10321E] hover:text-[#47883B] inline-flex items-center gap-1.5"
            >
              <span>{t.detail.backToCatalog}</span>
              <ArrowRight className="w-4 h-4 rtl:rotate-180" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {related.map((item) => (
              <Link
                key={item.id}
                href={`/seeds/${item.slug}`}
                className="group rounded-[8px] border border-[#E6E2D7] bg-white p-4 flex flex-col justify-between transition-all hover:border-[#BFCFBD] hover:shadow-md"
              >
                <div>
                  <div className="aspect-[4/3] bg-white flex items-center justify-center overflow-hidden mb-3">
                    <img
                      src={item.primaryImage}
                      alt={item.name}
                      className="h-full w-full object-contain group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="mb-2">
                    <BreederBadge breeder={item.breeder} size="sm" />
                  </div>
                </div>

                <div className="flex items-end justify-between gap-2">
                  <div>
                    <h3 className="text-[15.5px] font-bold text-[#112A1B]">
                      {item.name}
                    </h3>
                    <p className="text-[12.5px] text-[#5A675E]">
                      {item.categoryLabel[locale]}
                    </p>
                  </div>
                  <span className="w-7 h-7 rounded-full border border-[#DFC178]/80 bg-[#FBF7EE] flex items-center justify-center text-[#9A7A32] shrink-0 group-hover:bg-[#DFC178] group-hover:text-[#10321E] transition-colors">
                    <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
