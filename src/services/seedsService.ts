import { SEED_VARIETIES } from '@/data/varieties';
import type {
  CropType,
  FilterCounts,
  GrowingMethodType,
  SeasonType,
  SeedVariety,
  VarietyFilters,
} from '@/types/seed';

/**
 * Seeds repository service.
 * Currently backed by static catalog data in `src/data/varieties.ts`.
 * Swap these functions to fetch from database / REST endpoints once the Admin Dashboard is connected.
 */
export function getAllVarieties(): SeedVariety[] {
  return SEED_VARIETIES;
}

export function getVarietyBySlug(slug: string): SeedVariety | undefined {
  const normalized = slug.trim().toLowerCase();
  return SEED_VARIETIES.find((item) => item.slug.toLowerCase() === normalized);
}

export function filterVarieties(filters: VarietyFilters = {}): SeedVariety[] {
  const crops = filters.crops ?? [];
  const seasons = filters.seasons ?? [];
  const growingMethods = filters.growingMethods ?? [];
  const query = (filters.search ?? '').trim().toLowerCase();

  return SEED_VARIETIES.filter((variety) => {
    if (crops.length > 0 && !crops.includes(variety.crop)) {
      return false;
    }
    if (seasons.length > 0 && !seasons.includes(variety.season)) {
      return false;
    }
    if (growingMethods.length > 0 && !growingMethods.includes(variety.growingMethod)) {
      return false;
    }
    if (query.length > 0) {
      const haystack = [
        variety.name,
        variety.slug,
        variety.categoryLabel.en,
        variety.categoryLabel.ar,
        variety.shortDescription.en,
        variety.shortDescription.ar,
        ...variety.diseaseResistance,
      ]
        .join(' ')
        .toLowerCase();
      if (!haystack.includes(query)) {
        return false;
      }
    }
    return true;
  });
}

export function getFilterCounts(varieties: SeedVariety[] = SEED_VARIETIES): FilterCounts {
  const crops: Record<CropType, number> = {
    cucumber: 0,
    zucchini: 0,
    pepper: 0,
    tomato: 0,
    melon: 0,
  };
  const seasons: Record<SeasonType, number> = {
    winter: 0,
    summer: 0,
    'all-season': 0,
  };
  const growingMethods: Record<GrowingMethodType, number> = {
    greenhouse: 0,
    'open-field': 0,
    tunnel: 0,
  };

  for (const variety of varieties) {
    crops[variety.crop] += 1;
    seasons[variety.season] += 1;
    growingMethods[variety.growingMethod] += 1;
  }

  return { crops, seasons, growingMethods };
}

export function getRelatedVarieties(slug: string, limit = 4): SeedVariety[] {
  const current = getVarietyBySlug(slug);
  if (!current) {
    return SEED_VARIETIES.slice(0, limit);
  }
  const sameCrop = SEED_VARIETIES.filter((v) => v.slug !== current.slug && v.crop === current.crop);
  const others = SEED_VARIETIES.filter((v) => v.slug !== current.slug && v.crop !== current.crop);
  return [...sameCrop, ...others].slice(0, limit);
}
