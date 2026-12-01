import { describe, expect, it } from 'vitest';
import {
  filterVarieties,
  getAllVarieties,
  getFilterCounts,
  getRelatedVarieties,
  getVarietyBySlug,
} from '@/services/seedsService';

describe('seedsService', () => {
  it('returns all 12 varieties and accurate category counts', () => {
    const all = getAllVarieties();
    expect(all).toHaveLength(12);

    const counts = getFilterCounts(all);
    expect(counts.crops).toEqual({
      cucumber: 4,
      zucchini: 1,
      pepper: 3,
      tomato: 2,
      melon: 2,
    });
  });

  it('retrieves MELISSA and new real catalogue varieties with exact specs and resistances', () => {
    const melissa = getVarietyBySlug('melissa');
    expect(melissa).toBeDefined();
    expect(melissa?.name).toBe('MELISSA');
    expect(melissa?.breeder).toBe('ad-rossen');
    expect(melissa?.characteristics.en).toHaveLength(6);
    expect(melissa?.diseaseResistance).toEqual(['Ccu', 'CMV']);

    expect(getVarietyBySlug('ps-01')?.diseaseResistance).toEqual(['PM', 'SCAB', 'CMV', 'CVYV']);
    expect(getVarietyBySlug('nicole')?.breeder).toBe('ad-rossen');
    expect(getVarietyBySlug('ps-920')?.diseaseResistance).toEqual(['TMV', 'TOMV']);
    expect(getVarietyBySlug('ps-435')?.diseaseResistance).toEqual(['ToMV', 'TYLCV', 'F1', 'F2', 'N']);
    expect(getVarietyBySlug('ps-055')?.diseaseResistance).toEqual(['ToMV', 'V', 'TYLCV', 'F1', 'F2', 'N']);
    expect(getVarietyBySlug('ps-419')?.diseaseResistance).toEqual(['MNSV', 'PM', 'F0', 'F1']);
    expect(getVarietyBySlug('ps-401')?.diseaseResistance).toEqual(['PM', 'F0', 'F1', 'F2']);
    expect(getVarietyBySlug('non-existent')).toBeUndefined();
  });

  it('filters by single crop, multiple crops, combined filters, and bilingual search', () => {
    expect(filterVarieties({ crops: ['cucumber'] })).toHaveLength(4);
    expect(filterVarieties({ crops: ['cucumber', 'tomato'] })).toHaveLength(6);
    expect(
      filterVarieties({
        crops: ['cucumber'],
        seasons: ['winter'],
        growingMethods: ['greenhouse'],
      }).map((v) => v.slug),
    ).toEqual(['melissa', 'ps-01', 'tatyana']);

    expect(filterVarieties({ search: 'melissa' })).toHaveLength(1);
    expect(filterVarieties({ search: 'PS 435' })).toHaveLength(1);
    expect(filterVarieties({ search: 'خيار' }).length).toBeGreaterThanOrEqual(4);
    expect(filterVarieties({ search: 'nonexistent-seed-xyz' })).toEqual([]);
  });

  it('returns related varieties excluding the current slug', () => {
    const related = getRelatedVarieties('melissa', 4);
    expect(related).toHaveLength(4);
    expect(related.some((v) => v.slug === 'melissa')).toBe(false);
    expect(related[0]?.crop).toBe('cucumber');
  });
});
