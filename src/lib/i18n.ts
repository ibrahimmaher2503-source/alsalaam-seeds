import type { CropType, GrowingMethodType, Locale, SeasonType } from '@/types/seed';

export interface SiteDictionary {
  brand: {
    topName: string;
    subName: string;
    tagline: string;
    eyebrow: string;
    englishLabel: string;
    arabicLabel: string;
  };
  nav: {
    about: string;
    fields: string;
    seeds: string;
    research: string;
    contact: string;
  };
  home: {
    heroTitleLine1: string;
    heroTitleLine2: string;
    heroSubtitle: string;
    exploreVarieties: string;
    downloadCatalogue: string;
    pillars: {
      yieldLine1: string;
      yieldLine2: string;
      resistanceLine1: string;
      resistanceLine2: string;
      adaptabilityLine1: string;
      adaptabilityLine2: string;
      shelfLifeLine1: string;
      shelfLifeLine2: string;
    };
    portfolioTitle: string;
    portfolioSubtitle: string;
    rdBannerLine1: string;
    rdBannerLine2: string;
    rdBannerCta: string;
    featured: {
      eyebrow: string;
      title: string;
      subtitle: string;
      viewAll: string;
    };
    aboutSnapshot: {
      eyebrow: string;
      title: string;
      p1: string;
      p2: string;
      badge: string;
      partnersLabel: string;
      learnAbout: string;
      exploreFields: string;
    };
    systemsSection: {
      eyebrow: string;
      title: string;
      subtitle: string;
      varietiesCountLabel: string;
      exploreCta: string;
      cards: {
        method: 'greenhouse' | 'tunnel' | 'open-field';
        title: string;
        crops: string;
        body: string;
        image: string;
      }[];
    };
    consultation: {
      eyebrow: string;
      title: string;
      subtitle: string;
      primaryCta: string;
      secondaryCta: string;
    };
  };
  catalog: {
    title: string;
    subtitle: string;
    filterVarieties: string;
    crop: string;
    season: string;
    growingMethod: string;
    clearAll: string;
    varietiesFound: string;
    searchPlaceholder: string;
    emptyTitle: string;
    emptySubtitle: string;
    resetFilters: string;
    crops: Record<CropType, string>;
    seasons: Record<SeasonType, string>;
    growingMethods: Record<GrowingMethodType, string>;
  };
  detail: {
    seedsBreadcrumb: string;
    specs: {
      season: string;
      growingMethod: string;
      yield: string;
      shelfLife: string;
    };
    keyCharacteristics: string;
    diseaseResistance: string;
    enquireCta: string;
    relatedTitle: string;
    backToCatalog: string;
    enquiryTitle: string;
    enquirySubtitle: string;
  };
  form: {
    fullName: string;
    email: string;
    phone: string;
    company: string;
    region: string;
    variety: string;
    selectVariety: string;
    message: string;
    messagePlaceholder: string;
    submit: string;
    submitting: string;
    successTitle: string;
    successBody: string;
    referenceCode: string;
    sendAnother: string;
    errors: {
      required_name: string;
      invalid_email: string;
      required_phone: string;
      required_message: string;
    };
  };
  about: {
    eyebrow: string;
    title: string;
    subtitle: string;
    storyHeading: string;
    storyP1: string;
    storyP2: string;
    stats: { value: string; label: string }[];
    partnersHeading: string;
    partnersSubtitle: string;
    valuesHeading: string;
    values: { title: string; body: string }[];
    ctaTitle: string;
    ctaButton: string;
  };
  fields: {
    eyebrow: string;
    title: string;
    subtitle: string;
    overviewHeading: string;
    overviewBody: string;
    stationsHeading: string;
    stations: { name: string; region: string; focus: string; climate: string }[];
    systemsHeading: string;
    systems: { title: string; body: string }[];
  };
  research: {
    eyebrow: string;
    title: string;
    subtitle: string;
    stagesHeading: string;
    stages: { step: string; title: string; body: string }[];
    resistanceHeading: string;
    resistanceSubtitle: string;
    resistances: { code: string; name: string; crop: string }[];
    supportTitle: string;
    supportBody: string;
    supportCta: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    officeTitle: string;
    addressLabel: string;
    addressValue: string;
    phoneLabel: string;
    phoneValue: string;
    emailLabel: string;
    emailValue: string;
    hoursLabel: string;
    hoursValue: string;
    catalogueCardTitle: string;
    catalogueCardBody: string;
    formTitle: string;
    formSubtitle: string;
  };
  footer: {
    description: string;
    navigationTitle: string;
    portfolioTitle: string;
    contactTitle: string;
    downloadPdf: string;
    copyright: string;
    homeLink: string;
  };
}

export const DICTIONARIES: Record<Locale, SiteDictionary> = {
  en: {
    brand: {
      topName: 'AL-SALAM',
      subName: 'INTERNATIONAL',
      tagline: 'For Development & Agricultural Investments',
      eyebrow: 'AL-SALAM SEEDS',
      englishLabel: 'English',
      arabicLabel: 'العربية',
    },
    nav: {
      about: 'About Al-Salam',
      fields: 'Our Fields',
      seeds: 'Seeds',
      research: 'Research & Development',
      contact: 'Contact Us',
    },
    home: {
      heroTitleLine1: 'High-Performance',
      heroTitleLine2: 'Vegetable Seeds',
      heroSubtitle:
        'Selected varieties for higher yields, excellent quality and market value.',
      exploreVarieties: 'Explore Varieties',
      downloadCatalogue: 'Download Catalogue',
      pillars: {
        yieldLine1: 'High Yield',
        yieldLine2: '& Early Production',
        resistanceLine1: 'Disease',
        resistanceLine2: 'Resistance',
        adaptabilityLine1: 'Wide',
        adaptabilityLine2: 'Adaptability',
        shelfLifeLine1: 'Long',
        shelfLifeLine2: 'Shelf Life',
      },
      portfolioTitle: 'Our Seed Portfolio',
      portfolioSubtitle:
        'A diversified range of vegetable seeds to meet the needs of local and export markets.',
      rdBannerLine1: 'Backed by Research',
      rdBannerLine2: "Driven by Farmers' Success",
      rdBannerCta: 'Learn About Our R&D',
      featured: {
        eyebrow: 'TOP PERFORMING HYBRIDS',
        title: 'Featured Commercial Varieties',
        subtitle:
          'Field-proven selections trusted by protected-cultivation growers and export producers.',
        viewAll: 'View All 12 Varieties',
      },
      aboutSnapshot: {
        eyebrow: 'AL-SALAM INTERNATIONAL',
        title: 'From Trial Stations to Commercial Harvests',
        p1: 'Every variety introduced by Al-Salam International undergoes multi-season agronomic verification under real commercial farm management before entering our catalogue.',
        p2: 'Working hand-in-hand with specialized international breeders including Ad Rossen Seeds and PS Pride Seeds, we match elite genetics to Mediterranean and Middle Eastern growing calendars.',
        badge: 'Field-Tested Across 3 Climate Zones',
        partnersLabel: 'Breeding Partners',
        learnAbout: 'About Al-Salam',
        exploreFields: 'Explore Our Fields',
      },
      systemsSection: {
        eyebrow: 'GROWING ENVIRONMENTS',
        title: 'Tailored for Every Cultivation System',
        subtitle:
          'Select hybrids engineered for your exact greenhouse, plastic tunnel, or open-field conditions.',
        varietiesCountLabel: 'Varieties',
        exploreCta: 'Browse Varieties',
        cards: [
          {
            method: 'greenhouse',
            title: 'Greenhouse Cultivation',
            crops: 'Winter Cucumbers • Chili Peppers • Export Tomatoes',
            body: 'High-vigor parthenocarpic and indeterminate hybrids built for prolonged trellised cycles and Grade-A export pack-out.',
            image: '/images/gallery/greenhouse-rows.jpg',
          },
          {
            method: 'tunnel',
            title: 'Plastic Tunnels',
            crops: 'Summer Cucumbers • Charleston Peppers • Cantaloupe',
            body: 'Early-maturing, heat-resilient selections capturing spring warmth and peak market pricing windows.',
            image: '/images/gallery/fruiting-vine.jpg',
          },
          {
            method: 'open-field',
            title: 'Open-Field Production',
            crops: 'Zucchini • Plum Tomatoes • Galia Melons',
            body: 'Strong protective canopies with targeted viral and foliar resistance designed for direct field reliability.',
            image: '/images/fields-aerial.jpg',
          },
        ],
      },
      consultation: {
        eyebrow: 'GROWER SUPPORT & SUPPLY',
        title: 'Partner With Our Agronomy Team',
        subtitle:
          'Planning your next planting cycle? Speak with our regional seed specialists for variety trials, bulk nursery supply, and tailored planting calendars.',
        primaryCta: 'Request Seed Consultation',
        secondaryCta: 'Download 2026 Catalogue',
      },
    },
    catalog: {
      title: 'Our Seed Varieties',
      subtitle: 'A selected portfolio of high-performing vegetable seeds.',
      filterVarieties: 'Filter Varieties',
      crop: 'Crop',
      season: 'Season',
      growingMethod: 'Growing Method',
      clearAll: 'Clear All',
      varietiesFound: 'Varieties Found',
      searchPlaceholder: 'Search variety (e.g. MELISSA)',
      emptyTitle: 'No matching varieties found',
      emptySubtitle:
        'Try removing one or more filters or searching with a different variety name.',
      resetFilters: 'Reset Filters',
      crops: {
        cucumber: 'Cucumber',
        zucchini: 'Zucchini',
        pepper: 'Pepper',
        tomato: 'Tomato',
        melon: 'Melon',
      },
      seasons: {
        winter: 'Winter',
        summer: 'Summer',
        'all-season': 'All Season',
      },
      growingMethods: {
        greenhouse: 'Greenhouse',
        'open-field': 'Open Field',
        tunnel: 'Tunnel',
      },
    },
    detail: {
      seedsBreadcrumb: 'Seeds',
      specs: {
        season: 'Season',
        growingMethod: 'Growing Method',
        yield: 'Yield',
        shelfLife: 'Shelf Life',
      },
      keyCharacteristics: 'Key Characteristics',
      diseaseResistance: 'Disease Resistance',
      enquireCta: 'Enquire About This Variety',
      relatedTitle: 'More Varieties From Our Portfolio',
      backToCatalog: 'Back to All Varieties',
      enquiryTitle: 'Request Technical Sheet or Seed Supply',
      enquirySubtitle:
        'Send your growing schedule and region to our agronomy team for tailored recommendations.',
    },
    form: {
      fullName: 'Full Name',
      email: 'Email Address',
      phone: 'Phone / WhatsApp',
      company: 'Farm / Agricultural Company',
      region: 'Governorate / Country',
      variety: 'Variety of Interest',
      selectVariety: 'General Enquiry (All Varieties)',
      message: 'Message & Expected Acreage / Planting Cycle',
      messagePlaceholder:
        'Tell us about your planting season, greenhouse or open-field setup, and quantity needed...',
      submit: 'Submit Enquiry',
      submitting: 'Sending...',
      successTitle: 'Enquiry Received',
      successBody:
        'Thank you for reaching out to Al-Salam Seeds. Our agronomic specialists will contact you shortly.',
      referenceCode: 'Reference ID',
      sendAnother: 'Send Another Enquiry',
      errors: {
        required_name: 'Please enter your full name (at least 2 characters).',
        invalid_email: 'Please enter a valid email address.',
        required_phone: 'Please provide a valid phone or WhatsApp number.',
        required_message: 'Please include brief details about your enquiry.',
      },
    },
    about: {
      eyebrow: 'AL-SALAM INTERNATIONAL',
      title: 'Cultivating Trust Across Every Harvest',
      subtitle:
        'For Development & Agricultural Investments — supplying commercial growers with elite vegetable genetics proven across Middle Eastern and Mediterranean climates.',
      storyHeading: 'Rooted in Agronomic Excellence',
      storyP1:
        'Al-Salam International for Development & Agricultural Investments bridges world-class vegetable breeding programs with the practical realities of commercial growers. From protected winter greenhouses to high-heat desert tunnels and open fields, every hybrid in our portfolio is selected after multi-season local verification.',
      storyP2:
        'Through strategic partnerships with respected international breeders including Ad Rossen Seeds and PS Pride Seeds, we deliver consistent germination vigor, strong disease resistance packages, and marketable fruit uniformity that protect farmer profitability.',
      stats: [
        { value: '12+', label: 'Commercial Hybrid Varieties' },
        { value: '5', label: 'Core Vegetable Crop Lines' },
        { value: '3', label: 'Regional Climate Trial Zones' },
        { value: '100%', label: 'Field-Verified Genetics' },
      ],
      partnersHeading: 'Global Breeding Partnerships',
      partnersSubtitle:
        'Collaborating with specialized seed houses to introduce resilient, export-ready vegetable hybrids.',
      valuesHeading: 'Why Growers Choose Al-Salam Seeds',
      values: [
        {
          title: 'Tested Before Release',
          body: 'No variety enters our commercial catalogue until it proves yield stability, fruit uniformity, and stress tolerance across our regional trial stations.',
        },
        {
          title: 'Export & Local Market Quality',
          body: 'We prioritize fruit firmness, glossy skin finish, balanced flavor, and extended post-harvest shelf life to maximize grower returns.',
        },
        {
          title: 'Season-Long Agronomic Support',
          body: 'Our field engineers partner with nurseries and commercial farms from transplanting through final harvest.',
        },
      ],
      ctaTitle: 'Ready to review our current hybrid selection?',
      ctaButton: 'Browse Seed Catalogue',
    },
    fields: {
      eyebrow: 'TRIAL STATIONS & PRODUCTION',
      title: 'Our Fields & Evaluation Stations',
      subtitle:
        'Multi-location field testing across diverse soil profiles, irrigation water qualities, and micro-climates.',
      overviewHeading: 'Real-World Validation Under Commercial Conditions',
      overviewBody:
        'Laboratory germination is only the beginning. At Al-Salam International, candidate hybrids are cultivated side by side against market benchmarks under commercial grower management so every recommendation reflects true farm performance.',
      stationsHeading: 'Regional Evaluation Footprint',
      stations: [
        {
          name: 'Nubaria Desert Research Farm',
          region: 'West Delta — Sandy & Reclaimed Soils',
          focus: 'Summer cucumber, melon sweetness trials, and open-field plum tomatoes',
          climate: 'High solar radiation & warm arid days',
        },
        {
          name: 'Delta Protected Cultivation Hub',
          region: 'Central Delta — Clay & Loam Greenhouses',
          focus: 'Winter greenhouse cucumbers (MELISSA, PS 01, TATYANA) and cluster tomatoes',
          climate: 'Cool humid winters & low-light evaluation',
        },
        {
          name: 'Upper Egypt Early Tunnel Zone',
          region: 'Middle & Upper Nile Valley',
          focus: 'Early spring tunnels for Charleston peppers, chili peppers, and zucchini',
          climate: 'Rapid thermal shifts & early market windows',
        },
      ],
      systemsHeading: 'Supported Cultivation Systems',
      systems: [
        {
          title: 'High-Tech & Plastic Greenhouses',
          body: 'Parthenocarpic cucumbers, indeterminate export tomatoes, and high-density chili hybrids selected for prolonged harvesting cycles.',
        },
        {
          title: 'Low & Walk-In Tunnels',
          body: 'Fast-maturing summer cucumbers, sweet Charleston peppers, and netted cantaloupe hybrids bred for early spring warmth capture.',
        },
        {
          title: 'Open-Field Production',
          body: 'Strong-canopy zucchini, determinate Roma tomatoes, and heat-hardy Galia melons with built-in viral and foliar resilience.',
        },
      ],
    },
    research: {
      eyebrow: 'RESEARCH & DEVELOPMENT',
      title: 'Science-Led Variety Selection',
      subtitle:
        'Screening hundreds of experimental lines each year to select only the strongest performers for commercial farms.',
      stagesHeading: 'Our 4-Stage Selection Pipeline',
      stages: [
        {
          step: '01',
          title: 'Breeder Screening',
          body: 'Evaluating early genetic lines from European and Mediterranean breeding programs for fruit architecture and core disease traits.',
        },
        {
          step: '02',
          title: 'Multi-Season Observation',
          body: 'Testing cold-set stability in winter and heat-set resilience in peak summer across greenhouses, tunnels, and open plots.',
        },
        {
          step: '03',
          title: 'Pathology & Stress Audits',
          body: 'Validating field durability against TYLCV, CMV, CVYV, ZYMV, powdery mildew, and soil-borne Fusarium races.',
        },
        {
          step: '04',
          title: 'Post-Harvest & Pack-Out Testing',
          body: 'Measuring cold-storage shelf life, skin gloss retention, Brix levels, and marketable Grade-A pack-out rates.',
        },
      ],
      resistanceHeading: 'Targeted Disease Resistance Profiles',
      resistanceSubtitle:
        'Modern genetic protection reduces chemical inputs and safeguards yield potential.',
      resistances: [
        { code: 'Ccu', name: 'Cucumber Scab (Cladosporium cucumerinum)', crop: 'Cucumber' },
        { code: 'CMV', name: 'Cucumber Mosaic Virus', crop: 'Cucumber' },
        { code: 'CVYV', name: 'Cucumber Vein Yellowing Virus', crop: 'Cucumber' },
        { code: 'TYLCV', name: 'Tomato Yellow Leaf Curl Virus', crop: 'Tomato' },
        { code: 'ZYMV', name: 'Zucchini Yellow Mosaic Virus', crop: 'Zucchini & Cucumber' },
        { code: 'Fom:0-2', name: 'Fusarium Wilt Races 0, 1, 2', crop: 'Melon' },
      ],
      supportTitle: 'Looking for variety trial data for your farm?',
      supportBody:
        'Connect with our agronomy team to request regional performance sheets or schedule a seasonal field visit.',
      supportCta: 'Speak With Agronomy Team',
    },
    contact: {
      eyebrow: 'GET IN TOUCH',
      title: 'Contact Al-Salam Seeds',
      subtitle:
        'Reach our commercial seed desk and technical agronomy team for wholesale orders, trial samples, and distribution partnerships.',
      officeTitle: 'Head Office & Agronomy Desk',
      addressLabel: 'Address',
      addressValue: '14 Agricultural Investment Axis, Cairo–Alexandria Desert Road, Egypt',
      phoneLabel: 'Phone & WhatsApp',
      phoneValue: '+20 100 000 4820',
      emailLabel: 'Email',
      emailValue: 'info@alsalamseeds.com',
      hoursLabel: 'Working Hours',
      hoursValue: 'Sunday – Thursday, 8:30 AM – 4:30 PM',
      catalogueCardTitle: '2026 Digital Seed Catalogue',
      catalogueCardBody:
        'Download our complete printable PDF brochure covering all 12 commercial varieties and resistance codes.',
      formTitle: 'Send Us an Enquiry',
      formSubtitle:
        'Share your contact information and crop requirements; our regional representative will respond within one business day.',
    },
    footer: {
      description:
        'Al-Salam International for Development & Agricultural Investments delivers field-proven hybrid vegetable seeds for protected and open-field growers.',
      navigationTitle: 'Explore',
      portfolioTitle: 'Seed Portfolio',
      contactTitle: 'Connect',
      downloadPdf: 'Download Seed Catalogue (PDF)',
      copyright: '© 2026 Al-Salam International for Development & Agricultural Investments. All rights reserved.',
      homeLink: 'Home',
    },
  },
  ar: {
    brand: {
      topName: 'السلام',
      subName: 'الدولية',
      tagline: 'للتنمية والاستثمارات الزراعية',
      eyebrow: 'بذور السلام',
      englishLabel: 'English',
      arabicLabel: 'العربية',
    },
    nav: {
      about: 'عن السلام',
      fields: 'حقولنا',
      seeds: 'البذور',
      research: 'البحث والتطوير',
      contact: 'تواصل معنا',
    },
    home: {
      heroTitleLine1: 'بذور خضروات',
      heroTitleLine2: 'عالية الأداء',
      heroSubtitle:
        'أصناف منتقاة لتحقيق أعلى إنتاجية، وجودة ممتازة، وقيمة تسويقية فائقة.',
      exploreVarieties: 'استكشف الأصناف',
      downloadCatalogue: 'تحميل الكتالوج',
      pillars: {
        yieldLine1: 'إنتاجية عالية',
        yieldLine2: 'ونضج مبكر',
        resistanceLine1: 'مقاومة',
        resistanceLine2: 'الأمراض',
        adaptabilityLine1: 'تأقلم واسع',
        adaptabilityLine2: 'مع المناخ',
        shelfLifeLine1: 'قدرة تخزين',
        shelfLifeLine2: 'طويلة',
      },
      portfolioTitle: 'مجموعة البذور لدينا',
      portfolioSubtitle:
        'تشكيلة متنوعة من بذور الخضروات لتلبية احتياجات الأسواق المحلية والتصديرية.',
      rdBannerLine1: 'مدعومة بالأبحاث',
      rdBannerLine2: 'وموجهة لنجاح المزارعين',
      rdBannerCta: 'تعرّف على البحث والتطوير',
      featured: {
        eyebrow: 'أقوى الهجن التجارية',
        title: 'أبرز الأصناف المعتمدة',
        subtitle:
          'سلالات منتقاة ومختبرة حقلياً يعتمد عليها منتجو الصوب الزراعية ومصدّرو المحاصيل.',
        viewAll: 'عرض جميع الأصناف (12)',
      },
      aboutSnapshot: {
        eyebrow: 'السلام الدولية',
        title: 'من محطات التجارب إلى الحصاد التجاري',
        p1: 'تخضع كل سلالة تقدمها السلام الدولية لاختبارات حقلية عبر مواسم متعددة تحت ظروف الزراعة التجارية الفعلية قبل اعتمادها في الكتالوج الرسمي.',
        p2: 'وبالشراكة مع بيوت تربية البذور العالمية مثل Ad Rossen Seeds و PS Pride Seeds، نوائم أقوى التراكيب الوراثية مع عروات الزراعة المحلية والإقليمية.',
        badge: 'مختبرة حقلياً عبر 3 مناطق مناخية',
        partnersLabel: 'شركاء التربية',
        learnAbout: 'عن السلام الدولية',
        exploreFields: 'استكشف حقولنا',
      },
      systemsSection: {
        eyebrow: 'بيئات الزراعة',
        title: 'أصناف مخصصة لكل نظام زراعي',
        subtitle:
          'اختر الهجن المصممة خصيصاً لظروف الصوب المحمية أو الأنفاق البلاستيكية أو الحقل المكشوف.',
        varietiesCountLabel: 'أصناف',
        exploreCta: 'تصفح الأصناف',
        cards: [
          {
            method: 'greenhouse',
            title: 'الزراعة داخل الصوب',
            crops: 'خيار شتوي • فلفل شطة • طماطم تصديرية',
            body: 'هجن عالية الحيوية بكرية العقد وغير محدودة النمو مصممة لدورات الإنتاج الطويلة وأعلى نسبة فرز أول للتصدير.',
            image: '/images/gallery/greenhouse-rows.jpg',
          },
          {
            method: 'tunnel',
            title: 'الأنفاق البلاستيكية',
            crops: 'خيار صيفي • فلفل تشارلستون • كنتالوب',
            body: 'سلالات مبكرة النضج عالية التحمل للحرارة للاستفادة من دفء الربيع وأفضل نوافذ الأسعار التسويقية.',
            image: '/images/gallery/fruiting-vine.jpg',
          },
          {
            method: 'open-field',
            title: 'الحقل المكشوف',
            crops: 'كوسة • طماطم بلحية • شمام جاليا',
            body: 'مجموع خضري قوي يحمي الثمار مع حزم مقاومة للفيروسات وأمراض الأوراق لثبات الإنتاج الحقلي.',
            image: '/images/fields-aerial.jpg',
          },
        ],
      },
      consultation: {
        eyebrow: 'الدعم الفني والتوريد',
        title: 'تعاون مع فريقنا الزراعي',
        subtitle:
          'هل تخطط للعروة القادمة؟ تواصل مع مهندسينا الزراعيين لطلب عينات التجارب أو التوريد التجاري للمشاتل والمزارع.',
        primaryCta: 'اطلب استشارة أو توريد',
        secondaryCta: 'تحميل كتالوج 2026',
      },
    },
    catalog: {
      title: 'أصناف البذور لدينا',
      subtitle: 'مجموعة منتقاة من بذور الخضروات الهجينة عالية الأداء.',
      filterVarieties: 'تصفية الأصناف',
      crop: 'المحصول',
      season: 'الموسم',
      growingMethod: 'طريقة الزراعة',
      clearAll: 'مسح الكل',
      varietiesFound: 'صنف متاح',
      searchPlaceholder: 'ابحث عن صنف (مثل MELISSA)',
      emptyTitle: 'لم يتم العثور على أصناف مطابقة',
      emptySubtitle:
        'جرّب إزالة بعض فلاتر البحث أو كتابة اسم صنف مختلف.',
      resetFilters: 'إعادة ضبط الفلاتر',
      crops: {
        cucumber: 'خيار',
        zucchini: 'كوسة',
        pepper: 'فلفل',
        tomato: 'طماطم',
        melon: 'شمام',
      },
      seasons: {
        winter: 'شتوي',
        summer: 'صيفي',
        'all-season': 'جميع المواسم',
      },
      growingMethods: {
        greenhouse: 'صوب زراعية',
        'open-field': 'حقل مكشوف',
        tunnel: 'أنفاق بلاستيكية',
      },
    },
    detail: {
      seedsBreadcrumb: 'البذور',
      specs: {
        season: 'الموسم',
        growingMethod: 'طريقة الزراعة',
        yield: 'الإنتاجية',
        shelfLife: 'قدرة التخزين',
      },
      keyCharacteristics: 'المميزات الرئيسية',
      diseaseResistance: 'مقاومة الأمراض',
      enquireCta: 'استفسر عن هذا الصنف',
      relatedTitle: 'أصناف أخرى من مجموعتنا',
      backToCatalog: 'العودة إلى جميع الأصناف',
      enquiryTitle: 'اطلب النشرة الفنية أو توريد البذور',
      enquirySubtitle:
        'أرسل موعد الزراعة والمنطقة إلى فريقنا الزراعي للحصول على التوصيات المناسبة.',
    },
    form: {
      fullName: 'الاسم الكامل',
      email: 'البريد الإلكتروني',
      phone: 'رقم الهاتف / واتساب',
      company: 'المزرعة / الشركة الزراعية',
      region: 'المحافظة / الدولة',
      variety: 'الصنف المطلوب',
      selectVariety: 'استفسار عام (جميع الأصناف)',
      message: 'الرسالة والمساحة المتوقعة / العروة',
      messagePlaceholder:
        'شاركنا تفاصيل موسم الزراعة، نوع الزراعة (صوب أو حقل مكشوف)، والكمية المطلوبة...',
      submit: 'إرسال الاستفسار',
      submitting: 'جاري الإرسال...',
      successTitle: 'تم استلام استفسارك بنجاح',
      successBody:
        'شكراً لتواصلك مع بذور السلام. سيتواصل معك فريق الدعم الفني والزراعي في أقرب وقت.',
      referenceCode: 'رقم المرجع',
      sendAnother: 'إرسال استفسار آخر',
      errors: {
        required_name: 'يرجى إدخال الاسم الكامل (حرفين على الأقل).',
        invalid_email: 'يرجى إدخال بريد إلكتروني صحيح.',
        required_phone: 'يرجى إدخال رقم هاتف أو واتساب صحيح.',
        required_message: 'يرجى كتابة تفاصيل مختصرة حول استفسارك.',
      },
    },
    about: {
      eyebrow: 'السلام الدولية',
      title: 'نزرع الثقة في كل موسم حصاد',
      subtitle:
        'للتنمية والاستثمارات الزراعية — نوفر للمزارعين المحترفين نخبة من هجن الخضروات المجربة والمثبتة في مناخ الشرق الأوسط وحوض المتوسط.',
      storyHeading: 'جذور راسخة في التميز الزراعي',
      storyP1:
        'تربط شركة السلام الدولية للتنمية والاستثمارات الزراعية بين أحدث برامج تربية وإنتاج البذور العالمية والاحتياجات الواقعية للمزارع التجارية. ومن الصوب الشتوية المحمية إلى الأنفاق والحقول الصحراوية الحارة، يخضع كل هجين في مجموعتنا لاختبارات محلية عبر مواسم متعددة قبل اعتماده.',
      storyP2:
        'ومن خلال شراكات استراتيجية مع كبرى شركات التربية العالمية مثل Ad Rossen Seeds و PS Pride Seeds، نضمن للمزارع قوة إنبات عالية، وحزم مقاومة أمراض متكاملة، وتجانساً ثمرية يحقق أعلى عائد تسويقي.',
      stats: [
        { value: '+12', label: 'صنفاً هجيناً تجارياً' },
        { value: '5', label: 'محاصيل خضروات رئيسية' },
        { value: '3', label: 'مناطق تجارب مناخية' },
        { value: '100%', label: 'سلالات مختبرة حقلياً' },
      ],
      partnersHeading: 'شراكات تربية البذور العالمية',
      partnersSubtitle:
        'نتعاون مع بيوت خبرة متخصصة لتقديم أصناف هجينة مقاومة وجاهزة للتصدير.',
      valuesHeading: 'لماذا يختار المزارعون بذور السلام؟',
      values: [
        {
          title: 'اختبار عملي قبل الإطلاق',
          body: 'لا يدخل أي صنف إلى كتالوجنا التجاري قبل إثبات ثبات الإنتاجية وتجانس الثمار وتحمل الإجهاد في محطاتنا البحثية.',
        },
        {
          title: 'جودة للتصدير والسوق المحلي',
          body: 'نركز على صلابة الثمار ولمعان القشرة والمذاق المتوازن وطول العمر التخزيني لتعظيم أرباح المزارع.',
        },
        {
          title: 'دعم فني طوال الموسم',
          body: 'يرافق مهندسونا الزراعيون المشاتل والمزارع التجارية منذ الشتل وحتى آخر جمعة في الموسم.',
        },
      ],
      ctaTitle: 'هل أنت مستعد لاستعراض مجموعتنا الحالية من الهجن؟',
      ctaButton: 'تصفح كتالوج البذور',
    },
    fields: {
      eyebrow: 'محطات التجارب والإنتاج',
      title: 'حقولنا ومحطات التقييم',
      subtitle:
        'تجارب حقلية متعددة المواقع عبر أنواع مختلفة من التربة وجودة المياه والظروف المناخية.',
      overviewHeading: 'تحقق حقيقي تحت ظروف الزراعة التجارية',
      overviewBody:
        'الاختبارات المعملية هي البداية فقط. في السلام الدولية تُزرع السلالات المرشحة جنباً إلى جنب مع أصناف المقارنة التجارية وتحت إدارة المزارعين الفعلية لضمان دقة النتائج الميدانية.',
      stationsHeading: 'نطاق محطات التقييم الإقليمية',
      stations: [
        {
          name: 'محطة أبحاث النوبارية الصحراوية',
          region: 'غرب الدلتا — الأراضي الرملية والمستصلحة',
          focus: 'تجارب الخيار الصيفي، وحلاوة الشمام، وطماطم الحقل المكشوف البلحية',
          climate: 'إشعاع شمسي مرتفع وأيام دافئة',
        },
        {
          name: 'مركز الزراعة المحمية بالدلتا',
          region: 'وسط الدلتا — الصوب الطينية والخصبة',
          focus: 'خيار الصوب الشتوي (MELISSA و PS 01 و TATYANA) والطماطم العنقودية',
          climate: 'شتاء بارد رطب وإضاءة منخفضة',
        },
        {
          name: 'منطقة الأنفاق المبكرة بصعيد مصر',
          region: 'وسط وجنوب وادي النيل',
          focus: 'الأنفاق الربيعية المبكرة لفلفل تشارلستون والفلفل الحار والكوسة',
          climate: 'تباين حراري سريع ونافذة تسويق مبكرة',
        },
      ],
      systemsHeading: 'أنظمة الزراعة المدعومة',
      systems: [
        {
          title: 'الصوب الزجاجية والبلاستيكية',
          body: 'أصناف خيار بكرية العقد، وطماطم تصدير غير محدودة النمو، وهجن فلفل شطة مصممة لدورات حصاد طويلة.',
        },
        {
          title: 'الأنفاق البلاستيكية المنخفضة والمرتفعة',
          body: 'هجن سريعة النضج من الخيار الصيفي وفلفل تشارلستون الحلو والكنتالوب الشبكي للاستفادة من الدفء المبكر.',
        },
        {
          title: 'الزراعة في الحقل المكشوف',
          body: 'كوسة قائمة قوية النمو، وطماطم روما محدودة النمو، وشمام جاليا مقاوم للحرارة والأمراض الفيروسية.',
        },
      ],
    },
    research: {
      eyebrow: 'البحث والتطوير',
      title: 'انتقاء علمي لأقوى الأصناف',
      subtitle:
        'تقييم مئات السلالات التجريبية سنوياً لاختيار الأصناف الأكثر تفوقاً للمزارع التجارية.',
      stagesHeading: 'مراحل الانتقاء الأربعة',
      stages: [
        {
          step: '01',
          title: 'الفحص الوراثي الأولي',
          body: 'تقييم السلالات المبكرة من برامج التربية الأوروبية والمتوسطية من حيث شكل الثمرة وصفات المقاومة الأساسية.',
        },
        {
          step: '02',
          title: 'المتابعة عبر مواسم متعددة',
          body: 'اختبار ثبات العقد في برودة الشتاء وقدرة التحمل في حرارة الصيف داخل الصوب والأنفاق والحقول المكشوفة.',
        },
        {
          step: '03',
          title: 'اختبارات الأمراض والإجهاد',
          body: 'التحقق من التحمل الميداني ضد فيروس تجعد أوراق الطماطم، وموزايك الخيار، والبياض الدقيقي، والفيوزاريوم.',
        },
        {
          step: '04',
          title: 'فحص ما بعد الحصاد والتعبئة',
          body: 'قياس العمر التخزيني، وثبات لمعان القشرة، ونسبة السكريات (Brix)، ونسبة الفرز الأول للتصدير.',
        },
      ],
      resistanceHeading: 'حزم مقاومة الأمراض المستهدفة',
      resistanceSubtitle:
        'الحماية الوراثية الحديثة تقلل الاعتماد على المبيدات وتحمي عائد المحصول.',
      resistances: [
        { code: 'Ccu', name: 'جرب الخيار (Cladosporium cucumerinum)', crop: 'الخيار' },
        { code: 'CMV', name: 'فيروس موزايك الخيار', crop: 'الخيار' },
        { code: 'CVYV', name: 'فيروس اصفرار عروق الخيار', crop: 'الخيار' },
        { code: 'TYLCV', name: 'فيروس تجعد واصفرار أوراق الطماطم', crop: 'الطماطم' },
        { code: 'ZYMV', name: 'فيروس الموزايك الأصفر للكوسة', crop: 'الكوسة والخيار' },
        { code: 'Fom:0-2', name: 'ذبول الفيوزاريوم سلالات 0، 1، 2', crop: 'الشمام' },
      ],
      supportTitle: 'هل تبحث عن بيانات تجارب الأصناف لمزرعتك؟',
      supportBody:
        'تواصل مع فريقنا الزراعي لطلب نشرات الأداء الإقليمية أو تنسيق زيارة ميدانية.',
      supportCta: 'تحدث مع الفريق الزراعي',
    },
    contact: {
      eyebrow: 'تواصل معنا',
      title: 'اتصل بشركة السلام للبذور',
      subtitle:
        'تواصل مع إدارة المبيعات التجارية وفريق الدعم الفني لطلبات الجملة وعينات التجارب وشراكات التوزيع.',
      officeTitle: 'المقر الرئيسي ومكتب الدعم الزراعي',
      addressLabel: 'العنوان',
      addressValue: '14 محور الاستثمار الزراعي، طريق القاهرة – الإسكندرية الصحراوي، مصر',
      phoneLabel: 'الهاتف والواتساب',
      phoneValue: '+20 100 000 4820',
      emailLabel: 'البريد الإلكتروني',
      emailValue: 'info@alsalamseeds.com',
      hoursLabel: 'ساعات العمل',
      hoursValue: 'الأحد – الخميس، 8:30 صباحاً – 4:30 عصراً',
      catalogueCardTitle: 'كتالوج البذور الرقمي 2026',
      catalogueCardBody:
        'حمّل ملف PDF الكامل الذي يضم مواصفات جميع الأصناف الـ 12 ورموز مقاومة الأمراض.',
      formTitle: 'أرسل استفسارك',
      formSubtitle:
        'شاركنا بيانات التواصل واحتياجاتك الزراعية وسيقوم ممثلنا بالرد عليك خلال يوم عمل واحد.',
    },
    footer: {
      description:
        'توفر شركة السلام الدولية للتنمية والاستثمارات الزراعية بذور خضروات هجينة مثبتة حقلياً لمزارع الصوب والحقول المكشوفة.',
      navigationTitle: 'روابط سريعة',
      portfolioTitle: 'مجموعة البذور',
      contactTitle: 'التواصل',
      downloadPdf: 'تحميل كتالوج البذور (PDF)',
      copyright: '© 2026 السلام الدولية للتنمية والاستثمارات الزراعية. جميع الحقوق محفوظة.',
      homeLink: 'الرئيسية',
    },
  },
};

export function getDictionary(locale: Locale): SiteDictionary {
  return DICTIONARIES[locale] ?? DICTIONARIES.en;
}
