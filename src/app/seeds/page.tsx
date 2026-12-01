import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import { SeedsCatalogClient } from '@/components/seeds/SeedsCatalogClient';

export const metadata: Metadata = {
  title: 'Our Seed Varieties | Al-Salam Seeds',
  description:
    'Browse our commercial portfolio of high-performing cucumber, zucchini, pepper, tomato, and melon seed varieties.',
};

export default function SeedsPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-[60vh] bg-[#F7F6F0] flex items-center justify-center text-[#425248]">
          Loading seed catalog...
        </div>
      }
    >
      <SeedsCatalogClient />
    </Suspense>
  );
}
