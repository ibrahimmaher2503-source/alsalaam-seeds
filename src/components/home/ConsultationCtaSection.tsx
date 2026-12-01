'use client';

import Link from 'next/link';
import { ArrowRight, Download } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export function ConsultationCtaSection() {
  const { t } = useLanguage();

  return (
    <section className="bg-[#10321E] text-white py-16 sm:py-20 border-t border-white/10">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
        <div className="max-w-[620px]">
          <p className="text-[11.5px] font-semibold tracking-[0.22em] uppercase text-[#DFC178] mb-2.5">
            {t.home.consultation.eyebrow}
          </p>
          <h2 className="font-serif text-[32px] sm:text-[40px] font-medium text-[#FAF9F5] leading-[1.15]">
            {t.home.consultation.title}
          </h2>
          <p className="mt-3 text-[15.5px] sm:text-[16.5px] leading-[1.6] text-[#D7E2DA]">
            {t.home.consultation.subtitle}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 shrink-0">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2.5 rounded-[5px] bg-[#DFC178] hover:bg-[#D2B060] text-[#10321E] font-semibold text-[15px] px-6 py-3.5 shadow-[0_8px_20px_rgba(0,0,0,0.25)] transition-colors"
          >
            <span>{t.home.consultation.primaryCta}</span>
            <ArrowRight className="w-4 h-4 rtl:rotate-180" />
          </Link>

          <a
            href="/catalogues/Al-Salam-Seeds-Catalogue.pdf"
            download="Al-Salam-Seeds-Catalogue.pdf"
            className="inline-flex items-center gap-2.5 rounded-[5px] border border-white/40 bg-white/5 hover:bg-white/12 text-[#FAF9F5] font-medium text-[15px] px-6 py-3.5 transition-colors"
          >
            <Download className="w-4 h-4 text-[#DFC178]" />
            <span>{t.home.consultation.secondaryCta}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
