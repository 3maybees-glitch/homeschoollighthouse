import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ExternalLink, MapPin, Star } from "lucide-react";
import { brand } from "@/lib/brand-vocabulary";
import { getListingBySlug } from "@/lib/listings/catalog";
import { listingTypeOptions } from "@/lib/directory/filter-config";
import { buildListingJsonLd } from "@/lib/seo/listing-jsonld";
import { clipListingDocumentTitle, listingMetaDescription } from "@/lib/seo/listing-meta";
import { pageMetadata } from "@/lib/seo/page-metadata";
import { ListingReviewsSection } from "@/components/listing/listing-user-section";
import { FavoriteButton } from "@/components/community/favorite-button";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { formatAgeRange, formatPrice } from "@/lib/utils";

export const revalidate = 3600;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const listing = getListingBySlug(slug);
  if (!listing) return {};

  return pageMetadata({
    title: clipListingDocumentTitle(listing.title),
    description: listingMetaDescription(listing),
    path: `/listing/${listing.slug}`,
    keywords: [
      listing.title,
      listingTypeOptions.find((option) => option.value === listing.listingType)?.label ??
        listing.listingType,
      "homeschool",
      ...listing.philosophies,
      ...listing.subjects,
      listing.state ?? "homeschool resource",
    ].filter(Boolean),
  });
}

export default async function ListingPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const listing = getListingBySlug(slug);
  if (!listing) notFound();

  const typeLabel =
    listingTypeOptions.find((option) => option.value === listing.listingType)?.label ??
    listing.listingType;

  const jsonLd = buildListingJsonLd(listing);

  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-10 sm:px-6">
      {jsonLd ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      ) : null}

      <div>
        <Link href="/browse" className="text-sm font-medium text-amber-700 hover:underline">
          ← Back to {brand.browse.title}
        </Link>
      </div>

      <Card>
        <CardHeader className="space-y-4">
          {listing.coverImageUrl ? (
            <a
              href={listing.websiteUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex w-fit rounded-2xl bg-slate-50 p-3 transition hover:bg-slate-100"
              aria-label={`Visit ${listing.title} website`}
            >
              <Image
                src={listing.coverImageUrl}
                alt={`${listing.title} logo`}
                width={112}
                height={112}
                className="h-28 w-28 object-contain"
                priority
              />
            </a>
          ) : null}
          <div className="flex flex-wrap gap-2">
            <Badge>{typeLabel}</Badge>
            <Badge className="bg-slate-100 text-slate-700">{listing.format.replace("_", " ")}</Badge>
            {listing.isFeatured ? (
              <Badge className="bg-amber-500 text-white">Bright Beacon</Badge>
            ) : null}
          </div>
          <h1 className="font-display text-3xl font-semibold text-[var(--color-navy-deep)]">
            {listing.title}
          </h1>
          <p className="text-slate-600">{listing.shortDescription}</p>
          <div className="flex flex-wrap gap-4 text-sm text-slate-600">
            <span className="inline-flex items-center gap-1">
              <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
              {listing.ratingAvg.toFixed(1)} ({listing.ratingCount} signals)
            </span>
            <span>{formatPrice(listing.priceMin, listing.priceMax, listing.priceType)}</span>
            <span>{formatAgeRange(listing.ageMin, listing.ageMax)}</span>
            {listing.state ? (
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-4 w-4" />
                {listing.city ? `${listing.city}, ` : ""}
                {listing.state}
              </span>
            ) : (
              <span>Virtual / Nationwide</span>
            )}
          </div>
        </CardHeader>
        <CardContent className="space-y-8">
          <p className="text-base leading-7 text-slate-700">{listing.description}</p>

          <div className="grid gap-6 md:grid-cols-2">
            <InfoBlock title="Philosophies" items={listing.philosophies} />
            <InfoBlock title="Values" items={listing.values} />
            <InfoBlock title="Religious Affiliation" items={listing.religions} />
            <InfoBlock title="Subjects" items={listing.subjects} />
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <Button asChild size="lg">
              <a href={listing.websiteUrl} target="_blank" rel="noreferrer">
                Visit Resource <ExternalLink className="h-4 w-4" />
              </a>
            </Button>
            <FavoriteButton listingId={listing.id} listingSlug={listing.slug} tier="free" />
          </div>
        </CardContent>
      </Card>

      <ListingReviewsSection listing={listing} />
    </div>
  );
}

function InfoBlock({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="rounded-2xl bg-slate-50 p-4">
      <h3 className="font-semibold text-slate-900">{title}</h3>
      <div className="mt-3 flex flex-wrap gap-2">
        {items.length ? (
          items.map((item) => (
            <Badge key={item} className="bg-white text-slate-700">
              {item.replaceAll("_", " ")}
            </Badge>
          ))
        ) : (
          <span className="text-sm text-slate-500">Not specified</span>
        )}
      </div>
    </div>
  );
}