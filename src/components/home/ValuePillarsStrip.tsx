'use client';

import {
  AdaptabilityGlobeIcon,
  DiseaseShieldIcon,
  ShelfLifeCalendarIcon,
  YieldSproutIcon,
} from '@/components/icons/BotanicalIcons';
import { useLanguage } from '@/context/LanguageContext';

export function ValuePillarsStrip() {
  const { t } = useLanguage();

  const pillars = [
    {
      icon: YieldSproutIcon,
      line1: t.home.pillars.yieldLine1,
      line2: t.home.pillars.yieldLine2,
    },
    {
      icon: DiseaseShieldIcon,
      line1: t.home.pillars.resistanceLine1,
      line2: t.home.pillars.resistanceLine2,
    },
    {
      icon: AdaptabilityGlobeIcon,
      line1: t.home.pillars.adaptabilityLine1,
      line2: t.home.pillars.adaptabilityLine2,
    },
    {
      icon: ShelfLifeCalendarIcon,
      line1: t.home.pillars.shelfLifeLine1,
      line2: t.home.pillars.shelfLifeLine2,
    },
  ];

  return (
    <section className="bg-[#F4F2E9] border-b border-[#E3DFD1]">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-9 sm:py-11">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-7 lg:gap-y-0 lg:divide-x lg:divide-[#DCD8CA] rtl:lg:divide-x-reverse">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div
                key={idx}
                className="flex flex-col items-center text-center px-3 sm:px-6"
              >
                <Icon className="w-9 h-9 text-[#163723] mb-3" />
                <p className="text-[15px] sm:text-[16px] font-semibold leading-[1.35] text-[#152D1E]">
                  <span className="block">{pillar.line1}</span>
                  <span className="block">{pillar.line2}</span>
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
