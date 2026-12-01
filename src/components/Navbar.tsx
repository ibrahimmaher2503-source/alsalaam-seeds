'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronDown, Menu, X } from 'lucide-react';
import { BrandLogo } from '@/components/BrandLogo';
import { EgyptFlagIcon, UkFlagIcon } from '@/components/icons/BotanicalIcons';
import { useLanguage } from '@/context/LanguageContext';

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === '/';
  const { locale, setLocale, t } = useLanguage();
  const [langMenuPath, setLangMenuPath] = useState<string | null>(null);
  const [mobileMenuPath, setMobileMenuPath] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const langMenuOpen = langMenuPath === pathname;
  const mobileMenuOpen = mobileMenuPath === pathname;

  useEffect(() => {
    function handleOutsideClick(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setLangMenuPath(null);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 36);
    }
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { href: '/about', label: t.nav.about, match: (p: string) => p.startsWith('/about') },
    { href: '/our-fields', label: t.nav.fields, match: (p: string) => p.startsWith('/our-fields') },
    { href: '/seeds', label: t.nav.seeds, match: (p: string) => p.startsWith('/seeds') || p === '/' },
    { href: '/research', label: t.nav.research, match: (p: string) => p.startsWith('/research') },
    { href: '/contact', label: t.nav.contact, match: (p: string) => p.startsWith('/contact') },
  ];

  const headerPositionClass = isHome ? 'fixed top-0 inset-x-0 z-50' : 'sticky top-0 z-50';
  const headerSurfaceClass = isHome
    ? scrolled || mobileMenuOpen
      ? 'bg-[#10321E]/95 backdrop-blur-md border-b border-white/10 shadow-md'
      : 'bg-gradient-to-b from-[#092012]/80 via-[#0C2918]/45 to-transparent border-b border-transparent'
    : 'bg-[#10321E] border-b border-white/10';

  return (
    <header className={`${headerPositionClass} ${headerSurfaceClass} transition-colors duration-300`}>
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8 h-[76px] sm:h-[82px] flex items-center justify-between gap-2 sm:gap-4">
        <BrandLogo />

        {/* Desktop navigation */}
        <nav className="hidden lg:flex items-center gap-8" aria-label="Primary Navigation">
          {navItems.map((item) => {
            const isActive = item.match(pathname);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative py-1.5 text-[14.5px] font-medium transition-colors duration-200 whitespace-nowrap ${
                  isActive
                    ? 'text-white'
                    : 'text-[#DCE6DF] hover:text-white'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute inset-x-0 -bottom-0.5 h-[2px] bg-[#DFC178] rounded-full" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Language selector + Mobile menu toggle */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setLangMenuPath(langMenuOpen ? null : pathname)}
              aria-expanded={langMenuOpen}
              aria-label="Change Language"
              className="inline-flex items-center gap-1.5 sm:gap-2 rounded-md border border-white/30 bg-[#133822]/75 backdrop-blur-xs px-2.5 sm:px-3.5 py-1.5 text-[12.5px] sm:text-[13.5px] font-medium text-white hover:bg-[#1C4B30] transition-colors cursor-pointer"
            >
              {locale === 'en' ? <UkFlagIcon /> : <EgyptFlagIcon />}
              <span>{locale === 'en' ? t.brand.englishLabel : t.brand.arabicLabel}</span>
              <ChevronDown className="w-3.5 h-3.5 text-white/80" />
            </button>

            {langMenuOpen && (
              <div className="absolute end-0 mt-2 w-40 rounded-lg border border-[#2C5A3D] bg-[#123721] shadow-xl py-1 z-50">
                <button
                  type="button"
                  onClick={() => {
                    setLocale('en');
                    setLangMenuPath(null);
                  }}
                  className={`w-full flex items-center gap-2.5 px-3.5 py-2 text-[13.5px] text-start transition-colors cursor-pointer ${
                    locale === 'en'
                      ? 'bg-[#1D4F32] text-[#DFC178] font-semibold'
                      : 'text-white/90 hover:bg-white/10'
                  }`}
                >
                  <UkFlagIcon />
                  <span>English</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setLocale('ar');
                    setLangMenuPath(null);
                  }}
                  className={`w-full flex items-center gap-2.5 px-3.5 py-2 text-[13.5px] text-start transition-colors cursor-pointer ${
                    locale === 'ar'
                      ? 'bg-[#1D4F32] text-[#DFC178] font-semibold'
                      : 'text-white/90 hover:bg-white/10'
                  }`}
                >
                  <EgyptFlagIcon />
                  <span>العربية</span>
                </button>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuPath(mobileMenuOpen ? null : pathname)}
            className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-md border border-white/25 bg-[#133822]/70 text-white hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="Toggle menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-white/10 bg-[#0D2A19] px-5 py-4">
          <nav className="flex flex-col gap-1" aria-label="Mobile Navigation">
            {navItems.map((item) => {
              const isActive = item.match(pathname);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuPath(null)}
                  className={`px-3 py-2.5 rounded-md text-[15px] font-medium transition-colors ${
                    isActive
                      ? 'bg-[#174229] text-[#DFC178]'
                      : 'text-white/90 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
