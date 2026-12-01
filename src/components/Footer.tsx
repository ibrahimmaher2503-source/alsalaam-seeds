'use client';

import Link from 'next/link';
import { Download, Mail, MapPin, Phone } from 'lucide-react';
import { BrandLogo } from '@/components/BrandLogo';
import { CROP_PORTFOLIO } from '@/data/varieties';
import { useLanguage } from '@/context/LanguageContext';

export function Footer() {
  const { locale, t } = useLanguage();

  return (
    <footer className="bg-[#0B2415] text-[#D7E2DA] border-t border-white/10">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div className="space-y-4">
            <BrandLogo compact />
            <p className="text-[14px] leading-relaxed text-[#B9C9BE]">
              {t.footer.description}
            </p>
            <a
              href="/catalogues/Al-Salam-Seeds-Catalogue.pdf"
              download="Al-Salam-Seeds-Catalogue.pdf"
              className="inline-flex items-center gap-2 rounded-md border border-[#DFC178]/50 px-3.5 py-2 text-[13px] font-medium text-[#DFC178] hover:bg-[#DFC178] hover:text-[#10321E] transition-colors"
            >
              <Download className="w-4 h-4" />
              <span>{t.footer.downloadPdf}</span>
            </a>
          </div>

          {/* Navigation Column */}
          <div>
            <h3 className="font-serif text-[17px] font-semibold text-white mb-4">
              {t.footer.navigationTitle}
            </h3>
            <ul className="space-y-2.5 text-[14px]">
              <li>
                <Link href="/" className="hover:text-[#DFC178] transition-colors">
                  {t.footer.homeLink}
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#DFC178] transition-colors">
                  {t.nav.about}
                </Link>
              </li>
              <li>
                <Link href="/our-fields" className="hover:text-[#DFC178] transition-colors">
                  {t.nav.fields}
                </Link>
              </li>
              <li>
                <Link href="/seeds" className="hover:text-[#DFC178] transition-colors">
                  {t.nav.seeds}
                </Link>
              </li>
              <li>
                <Link href="/research" className="hover:text-[#DFC178] transition-colors">
                  {t.nav.research}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#DFC178] transition-colors">
                  {t.nav.contact}
                </Link>
              </li>
            </ul>
          </div>

          {/* Portfolio Column */}
          <div>
            <h3 className="font-serif text-[17px] font-semibold text-white mb-4">
              {t.footer.portfolioTitle}
            </h3>
            <ul className="space-y-2.5 text-[14px]">
              {CROP_PORTFOLIO.map((item) => (
                <li key={item.crop}>
                  <Link
                    href={`/seeds?crop=${item.crop}`}
                    className="hover:text-[#DFC178] transition-colors"
                  >
                    {item.fullLabel[locale]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h3 className="font-serif text-[17px] font-semibold text-white mb-4">
              {t.footer.contactTitle}
            </h3>
            <ul className="space-y-3 text-[14px] text-[#B9C9BE]">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#DFC178] shrink-0 mt-1" />
                <span>{t.contact.addressValue}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#DFC178] shrink-0" />
                <span dir="ltr">{t.contact.phoneValue}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#DFC178] shrink-0" />
                <span>{t.contact.emailValue}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-[13px] text-[#98AC9F]">
          <p>{t.footer.copyright}</p>
          <span className="text-[#DFC178]/80 font-medium">Ad Rossen Seeds &bull; PS Pride Seeds</span>
        </div>
      </div>
    </footer>
  );
}
