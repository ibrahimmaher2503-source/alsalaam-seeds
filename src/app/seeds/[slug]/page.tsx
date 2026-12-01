import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { VarietyDetailClient } from '@/components/seeds/VarietyDetailClient';
import {
  getAllVarieties,
  getRelatedVarieties,
  getVarietyBySlug,
} from '@/services/seedsService';

export function generateStaticParams() {
  return getAllVarieties().map((variety) => ({
    slug: variety.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const variety = getVarietyBySlug(slug);
  if (!variety) {
    return { title: 'Variety Not Found | Al-Salam Seeds' };
  }
  return {
    title: `${variety.name} (${variety.categoryLabel.en}) | Al-Salam Seeds`,
    description: variety.shortDescription.en,
  };
}

export default async function VarietyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const variety = getVarietyBySlug(slug);

  if (!variety) {
    notFound();
  }

  const related = getRelatedVarieties(variety.slug, 4);

  return <VarietyDetailClient variety={variety} related={related} />;
}
