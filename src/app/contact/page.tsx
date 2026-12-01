'use client';

import { Clock, Download, Mail, MapPin, Phone } from 'lucide-react';
import { PageHeroBanner } from '@/components/PageHeroBanner';
import { VarietyEnquiryPanel } from '@/components/seeds/VarietyEnquiryPanel';
import { useLanguage } from '@/context/LanguageContext';

export default function ContactPage() {
  const { t } = useLanguage();

  return (
    <div className="bg-[#F7F6F0]">
      <PageHeroBanner
        eyebrow={t.contact.eyebrow}
        title={t.contact.title}
        subtitle={t.contact.subtitle}
        imageSrc="/images/catalog-sprout-banner.jpg"
        imageAlt="Seedling sprout in dark fertile soil"
      />

      <section className="max-w-[1280px] mx-auto px-5 sm:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Office Details & PDF Card */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-[10px] border border-[#E2DFD5] bg-white p-6 sm:p-7 space-y-5">
              <h2 className="font-serif text-[24px] font-medium text-[#112A1B]">
                {t.contact.officeTitle}
              </h2>

              <div className="space-y-4 text-[14.5px]">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#47883B] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-[#112A1B]">
                      {t.contact.addressLabel}
                    </p>
                    <p className="text-[#4A5A50] mt-0.5">{t.contact.addressValue}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-[#47883B] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-[#112A1B]">
                      {t.contact.phoneLabel}
                    </p>
                    <p className="text-[#4A5A50] mt-0.5" dir="ltr">
                      {t.contact.phoneValue}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-[#47883B] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-[#112A1B]">
                      {t.contact.emailLabel}
                    </p>
                    <p className="text-[#4A5A50] mt-0.5">{t.contact.emailValue}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-[#47883B] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-[#112A1B]">
                      {t.contact.hoursLabel}
                    </p>
                    <p className="text-[#4A5A50] mt-0.5">{t.contact.hoursValue}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-[10px] bg-[#10321E] text-white p-6 sm:p-7">
              <h3 className="font-serif text-[22px] font-medium text-[#FAF9F5]">
                {t.contact.catalogueCardTitle}
              </h3>
              <p className="mt-2 text-[14px] leading-[1.6] text-[#D7E2DA]">
                {t.contact.catalogueCardBody}
              </p>
              <a
                href="/catalogues/Al-Salam-Seeds-Catalogue.pdf"
                download="Al-Salam-Seeds-Catalogue.pdf"
                className="mt-5 inline-flex items-center gap-2 rounded-[5px] bg-[#DFC178] hover:bg-[#D2B060] text-[#10321E] font-semibold text-[14.5px] px-5 py-2.5 transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>{t.home.downloadCatalogue}</span>
              </a>
            </div>
          </div>

          {/* Right Form */}
          <div className="lg:col-span-7">
            <div className="mb-4">
              <h2 className="font-serif text-[28px] font-medium text-[#112A1B]">
                {t.contact.formTitle}
              </h2>
              <p className="mt-1 text-[15px] text-[#4A5A50]">
                {t.contact.formSubtitle}
              </p>
            </div>
            <VarietyEnquiryPanel showVarietySelector compactHeader />
          </div>
        </div>
      </section>
    </div>
  );
}
