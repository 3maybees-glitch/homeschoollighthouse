import type { Listing } from "@/types/listing";
import { listingTypeOptions } from "@/lib/directory/filter-config";
import { isAdministrativeFeeListing } from "@/lib/seo/listing-eligibility";
import { getSiteUrl } from "@/lib/site-url";

export type ListingSchemaType =
  | "Course"
  | "Product"
  | "Event"
  | "LocalBusiness"
  | "Service";

export function getListingSchemaType(listing: Listing): ListingSchemaType | null {
  if (isAdministrativeFeeListing(listing)) return null;

  if (listing.format === "in_person") return "LocalBusiness";

  switch (listing.listingType) {
    case "online_course":
      return "Course";
    case "curriculum":
    case "supplement":
    case "other":
      return "Product";
    case "conference":
    case "field_trip":
      return "Event";
    case "tutor":
    case "coop":
    case "support_group":
    case "scholarship":
    case "standardized_test":
      return "Service";
    default:
      return "Product";
  }
}

export function buildListingJsonLd(listing: Listing) {
  const schemaType = getListingSchemaType(listing);
  if (!schemaType) return null;

  const typeLabel =
    listingTypeOptions.find((option) => option.value === listing.listingType)?.label ??
    listing.listingType;

  return {
    "@context": "https://schema.org",
    "@type": schemaType,
    name: listing.title,
    description: listing.shortDescription || listing.description,
    url: `${getSiteUrl()}/listing/${listing.slug}`,
    sameAs: listing.websiteUrl,
    aggregateRating:
      listing.ratingCount > 0
        ? {
            "@type": "AggregateRating",
            ratingValue: listing.ratingAvg,
            reviewCount: listing.ratingCount,
          }
        : undefined,
    offers: {
      "@type": "Offer",
      price: listing.priceMin ?? 0,
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
      category: typeLabel,
    },
    areaServed: listing.state ?? "United States",
  };
}