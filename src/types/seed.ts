export type Locale = 'en' | 'ar';

export interface LocalizedText {
  en: string;
  ar: string;
}

export type CropType = 'cucumber' | 'zucchini' | 'pepper' | 'tomato' | 'melon';

export type SeasonType = 'winter' | 'summer' | 'all-season';

export type GrowingMethodType = 'greenhouse' | 'open-field' | 'tunnel';

export type BreederBrand = 'ad-rossen' | 'ps-pride';

export interface SeedVariety {
  id: string;
  slug: string;
  name: string;
  crop: CropType;
  categoryLabel: LocalizedText;
  breeder: BreederBrand;
  season: SeasonType;
  seasonLabel: LocalizedText;
  growingMethod: GrowingMethodType;
  growingMethodLabel: LocalizedText;
  yieldRating: LocalizedText;
  shelfLife: LocalizedText;
  shortDescription: LocalizedText;
  characteristics: {
    en: string[];
    ar: string[];
  };
  diseaseResistance: string[];
  primaryImage: string;
  galleryImages: string[];
  featured?: boolean;
}

export interface CropPortfolioItem {
  crop: CropType;
  titleLine1: LocalizedText;
  titleLine2: LocalizedText;
  fullLabel: LocalizedText;
  image: string;
}

export interface VarietyFilters {
  crops?: CropType[];
  seasons?: SeasonType[];
  growingMethods?: GrowingMethodType[];
  search?: string;
}

export interface FilterCounts {
  crops: Record<CropType, number>;
  seasons: Record<SeasonType, number>;
  growingMethods: Record<GrowingMethodType, number>;
}

export interface EnquiryPayload {
  fullName: string;
  email: string;
  phone: string;
  company?: string;
  region?: string;
  varietySlug?: string;
  varietyName?: string;
  message: string;
  locale?: Locale;
}

export interface EnquiryRecord extends EnquiryPayload {
  id: string;
  createdAt: string;
  status: 'pending-sync';
}
