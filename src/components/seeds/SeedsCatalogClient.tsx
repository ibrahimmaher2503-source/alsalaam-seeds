'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { ArrowRight, ChevronDown, ChevronUp, Search, SlidersHorizontal, X } from 'lucide-react';
import { BreederBadge } from '@/components/BreederBadge';
import { useLanguage } from '@/context/LanguageContext';
import { filterVarieties, getAllVarieties, getFilterCounts } from '@/services/seedsService';
import type { CropType, GrowingMethodType, SeasonType } from '@/types/seed';

const CROP_OPTIONS: CropType[] = ['cucumber', 'zucchini', 'pepper', 'tomato', 'melon'];
const SEASON_OPTIONS: SeasonType[] = ['winter', 'summer', 'all-season'];
const METHOD_OPTIONS: GrowingMethodType[] = ['greenhouse', 'open-field', 'tunnel'];

function isValidCrop(value: string | null): value is CropType {
  return value !== null && CROP_OPTIONS.includes(value as CropType);
}

function isValidMethod(value: string | null): value is GrowingMethodType {
  return value !== null && METHOD_OPTIONS.includes(value as GrowingMethodType);
}

export function SeedsCatalogClient() {
  const searchParams = useSearchParams();
  const { dir, locale, t } = useLanguage();
  const cropParam = searchParams.get('crop');
  const methodParam = searchParams.get('method');

  const [prevCropParam, setPrevCropParam] = useState<string | null>(cropParam);
  const [prevMethodParam, setPrevMethodParam] = useState<string | null>(methodParam);
  const [selectedCrops, setSelectedCrops] = useState<CropType[]>(() =>
    isValidCrop(cropParam) ? [cropParam] : [],
  );
  const [selectedSeasons, setSelectedSeasons] = useState<SeasonType[]>([]);
  const [selectedMethods, setSelectedMethods] = useState<GrowingMethodType[]>(() =>
    isValidMethod(methodParam) ? [methodParam] : [],
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [openGroups, setOpenGroups] = useState({
    crop: true,
    season: true,
    method: true,
  });

  if (cropParam !== prevCropParam) {
    setPrevCropParam(cropParam);
    if (isValidCrop(cropParam)) {
      setSelectedCrops([cropParam]);
    }
  }
  if (methodParam !== prevMethodParam) {
    setPrevMethodParam(methodParam);
    if (isValidMethod(methodParam)) {
      setSelectedMethods([methodParam]);
    }
  }

  const allVarieties = useMemo(() => getAllVarieties(), []);
  const counts = useMemo(() => getFilterCounts(allVarieties), [allVarieties]);

  const filteredVarieties = useMemo(
    () =>
      filterVarieties({
        crops: selectedCrops,
        seasons: selectedSeasons,
        growingMethods: selectedMethods,
        search: searchQuery,
      }),
    [selectedCrops, selectedSeasons, selectedMethods, searchQuery],
  );

  const hasActiveFilters =
    selectedCrops.length > 0 ||
    selectedSeasons.length > 0 ||
    selectedMethods.length > 0 ||
    searchQuery.trim().length > 0;

  function toggleItem<T extends string>(list: T[], value: T, setter: (next: T[]) => void) {
    if (list.includes(value)) {
      setter(list.filter((item) => item !== value));
    } else {
      setter([...list, value]);
    }
  }

  function resetAll() {
    setSelectedCrops([]);
    setSelectedSeasons([]);
    setSelectedMethods([]);
    setSearchQuery('');
  }

  return (
    <div className="bg-[#F7F6F0] min-h-[75vh]">
      {/* Dark Forest Header Banner with Right Sprout Photography */}
      <section className="relative overflow-hidden bg-[#0D2B19] text-white">
        <div className="absolute inset-0">
          <img
            src="/images/catalog-sprout-banner.jpg"
            alt="Seedling emerging from soil"
            className="h-full w-full object-cover object-right rtl:-scale-x-100"
          />
          <div
            className="absolute inset-0"
            style={{
              background: `linear-gradient(${dir === 'rtl' ? 'to left' : 'to right'}, #0D2B19 0%, #0E2F1B 46%, rgba(14,47,27,0.72) 68%, rgba(14,47,27,0.22) 100%)`,
            }}
          />
        </div>

        <div className="relative z-10 max-w-[1280px] mx-auto px-5 sm:px-8 py-12 sm:py-16">
          <p className="text-[11.5px] font-medium tracking-[0.22em] uppercase text-[#C9D8CE] mb-2">
            {t.brand.eyebrow}
          </p>
          <h1 className="font-serif text-[34px] sm:text-[46px] font-medium text-[#FAF9F5] leading-[1.12]">
            {t.catalog.title}
          </h1>
          <p className="mt-2.5 text-[15px] sm:text-[16.5px] text-[#D7E2DA] max-w-[460px]">
            {t.catalog.subtitle}
          </p>
        </div>
      </section>

      {/* Main Catalog Grid & Filter Sidebar */}
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-10 sm:py-12">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-10 items-start">
          {/* Sidebar */}
          <aside className="w-full lg:w-[245px] shrink-0">
            <div className="flex items-center justify-between pb-3.5 border-b border-[#E2DFD5]">
              <div className="flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-[#234832] lg:hidden" />
                <h2 className="text-[17px] font-semibold text-[#112A1B]">
                  {t.catalog.filterVarieties}
                </h2>
              </div>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetAll}
                  className="text-[12.5px] font-medium text-[#47883B] hover:text-[#10321E] underline underline-offset-2 cursor-pointer"
                >
                  {t.catalog.clearAll}
                </button>
              )}
            </div>

            {/* Crop Group */}
            <div className="py-4 border-b border-[#E2DFD5]">
              <button
                type="button"
                onClick={() => setOpenGroups((p) => ({ ...p, crop: !p.crop }))}
                className="w-full flex items-center justify-between text-[14.5px] font-semibold text-[#112A1B] cursor-pointer"
              >
                <span>{t.catalog.crop}</span>
                {openGroups.crop ? (
                  <ChevronUp className="w-4 h-4 text-[#6B7870]" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-[#6B7870]" />
                )}
              </button>
              {openGroups.crop && (
                <div className="mt-3 space-y-2.5">
                  {CROP_OPTIONS.map((crop) => (
                    <label
                      key={crop}
                      className="flex items-center justify-between gap-2 text-[14px] text-[#35463B] cursor-pointer hover:text-[#10321E]"
                    >
                      <span className="flex items-center gap-2.5">
                        <input
                          type="checkbox"
                          checked={selectedCrops.includes(crop)}
                          onChange={() =>
                            toggleItem(selectedCrops, crop, setSelectedCrops)
                          }
                          className="h-4 w-4 rounded border-[#C8C3B4] text-[#10321E] accent-[#10321E] cursor-pointer"
                        />
                        <span>{t.catalog.crops[crop]}</span>
                      </span>
                      <span className="text-[12.5px] text-[#6B7870]">
                        ({counts.crops[crop]})
                      </span>
                    </label>
                  ))}
                </div>
              )}
            </div>

            {/* Season Group */}
            <div className="py-4 border-b border-[#E2DFD5]">
              <button
                type="button"
                onClick={() => setOpenGroups((p) => ({ ...p, season: !p.season }))}
                className="w-full flex items-center justify-between text-[14.5px] font-semibold text-[#112A1B] cursor-pointer"
              >
                <span>{t.catalog.season}</span>
                {openGroups.season ? (
                  <ChevronUp className="w-4 h-4 text-[#6B7870]" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-[#6B7870]" />
                )}
              </button>
              {openGroups.season && (
                <div className="mt-3 space-y-2.5">
                  {SEASON_OPTIONS.map((season) => (
                    <label
                      key={season}
                      className="flex items-center justify-between gap-2 text-[14px] text-[#35463B] cursor-pointer hover:text-[#10321E]"
                    >
                      <span className="flex items-center gap-2.5">
                        <input
                          type="checkbox"
                          checked={selectedSeasons.includes(season)}
                          onChange={() =>
                            toggleItem(selectedSeasons, season, setSelectedSeasons)
                          }
                          className="h-4 w-4 rounded border-[#C8C3B4] text-[#10321E] accent-[#10321E] cursor-pointer"
                        />
                        <span>{t.catalog.seasons[season]}</span>
                      </span>
                      <span className="text-[12.5px] text-[#6B7870]">
                        ({counts.seasons[season]})
                      </span>
                    </label>
                  ))}
                </div>
              )}
            </div>

            {/* Growing Method Group */}
            <div className="py-4 border-b border-[#E2DFD5]">
              <button
                type="button"
                onClick={() => setOpenGroups((p) => ({ ...p, method: !p.method }))}
                className="w-full flex items-center justify-between text-[14.5px] font-semibold text-[#112A1B] cursor-pointer"
              >
                <span>{t.catalog.growingMethod}</span>
                {openGroups.method ? (
                  <ChevronUp className="w-4 h-4 text-[#6B7870]" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-[#6B7870]" />
                )}
              </button>
              {openGroups.method && (
                <div className="mt-3 space-y-2.5">
                  {METHOD_OPTIONS.map((method) => (
                    <label
                      key={method}
                      className="flex items-center justify-between gap-2 text-[14px] text-[#35463B] cursor-pointer hover:text-[#10321E]"
                    >
                      <span className="flex items-center gap-2.5">
                        <input
                          type="checkbox"
                          checked={selectedMethods.includes(method)}
                          onChange={() =>
                            toggleItem(selectedMethods, method, setSelectedMethods)
                          }
                          className="h-4 w-4 rounded border-[#C8C3B4] text-[#10321E] accent-[#10321E] cursor-pointer"
                        />
                        <span>{t.catalog.growingMethods[method]}</span>
                      </span>
                      <span className="text-[12.5px] text-[#6B7870]">
                        ({counts.growingMethods[method]})
                      </span>
                    </label>
                  ))}
                </div>
              )}
            </div>
          </aside>

          {/* Variety Results Column */}
          <div className="flex-1 min-w-0 w-full">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5">
              <p className="text-[17px] font-semibold text-[#112A1B]">
                {filteredVarieties.length} {t.catalog.varietiesFound}
              </p>

              <div className="relative w-full sm:w-[290px]">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t.catalog.searchPlaceholder}
                  aria-label={t.catalog.searchPlaceholder}
                  className="w-full rounded-[6px] border border-[#DDD9CE] bg-white ps-3.5 pe-10 py-2 text-[14px] text-[#112A1B] placeholder:text-[#86928A] focus:outline-none focus:border-[#47883B]"
                />
                {searchQuery ? (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search"
                    className="absolute inset-y-0 end-0 flex items-center pe-3 text-[#6B7870] hover:text-[#112A1B] cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                ) : (
                  <span className="pointer-events-none absolute inset-y-0 end-0 flex items-center pe-3 text-[#6B7870]">
                    <Search className="w-4 h-4" />
                  </span>
                )}
              </div>
            </div>

            {filteredVarieties.length === 0 ? (
              <div className="rounded-[10px] border border-[#E2DFD5] bg-white px-6 py-14 text-center">
                <h3 className="font-serif text-[22px] text-[#112A1B] font-medium">
                  {t.catalog.emptyTitle}
                </h3>
                <p className="mt-2 text-[14.5px] text-[#5B685F] max-w-[420px] mx-auto">
                  {t.catalog.emptySubtitle}
                </p>
                <button
                  type="button"
                  onClick={resetAll}
                  className="mt-5 inline-flex items-center gap-2 rounded-[5px] bg-[#DFC178] hover:bg-[#D2B060] text-[#10321E] font-semibold text-[14px] px-5 py-2.5 transition-colors cursor-pointer"
                >
                  {t.catalog.resetFilters}
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
                {filteredVarieties.map((variety) => (
                  <Link
                    key={variety.id}
                    href={`/seeds/${variety.slug}`}
                    className="group rounded-[8px] border border-[#EAE6DC] bg-white p-4 flex flex-col justify-between transition-all duration-200 hover:border-[#BFCFBD] hover:shadow-[0_10px_24px_rgba(16,50,30,0.08)]"
                  >
                    <div>
                      <div className="aspect-[4/3] w-full bg-white flex items-center justify-center overflow-hidden mb-3 rounded-[4px]">
                        <img
                          src={variety.primaryImage}
                          alt={`${variety.name} - ${variety.categoryLabel[locale]}`}
                          className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>

                      <div className="mb-2 min-h-[26px] flex items-center">
                        <BreederBadge breeder={variety.breeder} size="sm" />
                      </div>
                    </div>

                    <div className="flex items-end justify-between gap-2 pt-1">
                      <div className="min-w-0">
                        <h3 className="text-[15.5px] font-bold tracking-[0.02em] text-[#112A1B] truncate">
                          {variety.name}
                        </h3>
                        <p className="text-[12.5px] text-[#5A675E] truncate mt-0.5">
                          {variety.categoryLabel[locale]}
                        </p>
                      </div>

                      <span className="w-7 h-7 rounded-full border border-[#DFC178]/80 bg-[#FBF7EE] flex items-center justify-center text-[#9A7A32] shrink-0 transition-colors group-hover:bg-[#DFC178] group-hover:text-[#10321E]">
                        <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
