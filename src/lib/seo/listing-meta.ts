import type { Listing } from "@/types/listing";
import { listingTypeOptions } from "@/lib/directory/filter-config";
import { clipMetaDescription } from "@/lib/seo/page-metadata";

const BRAND_TITLE_SUFFIX = " | Homeschool Lighthouse";
const MAX_TITLE_TAG_LENGTH = 60;

function listingTypeLabel(listing: Listing): string {
  return (
    listingTypeOptions.find((option) => option.value === listing.listingType)?.label ??
    listing.listingType.replace(/_/g, " ")
  );
}

/** Keeps the layout title template suffix while capping the full title tag near 60 characters. */
export function clipListingDocumentTitle(listingTitle: string): string {
  const maxPrimary = Math.max(20, MAX_TITLE_TAG_LENGTH - BRAND_TITLE_SUFFIX.length);
  const clean = listingTitle.replace(/\s+/g, " ").trim();
  if (clean.length <= maxPrimary) return clean;
  const sliced = clean.slice(0, maxPrimary - 1);
  const cut = sliced.replace(/\s+\S*$/, "").trim();
  return `${cut || sliced.trim()}…`;
}

function buildGeneratedListingDescription(listing: Listing): string {
  const typeLabel = listingTypeLabel(listing).toLowerCase();
  const formatLabel = listing.format.replace(/_/g, " ");
  const age =
    listing.ageMin != null && listing.ageMax != null
      ? ` for ages ${listing.ageMin}–${listing.ageMax}`
      : "";
  const area = listing.state
    ? ` Serving ${listing.city ? `${listing.city}, ` : ""}${listing.state}.`
    : " Available online for homeschool families.";

  const base = `${listing.title} is a ${typeLabel} homeschool resource (${formatLabel})${age}. Compare details, philosophies, and pricing in the Homeschool Lighthouse directory.${area}`;

  return clipMetaDescription(base, 155);
}

export function listingMetaDescription(listing: Listing): string {
  const short = listing.shortDescription?.replace(/\s+/g, " ").trim();
  if (short && short.length >= 120) {
    return clipMetaDescription(short, 155);
  }

  const fromLong = listing.description?.replace(/\s+/g, " ").trim();
  if (fromLong && fromLong.length >= 120) {
    return clipMetaDescription(fromLong, 155);
  }

  const generated = buildGeneratedListingDescription(listing);
  if (generated.replace(/…$/, "").length >= 120) return generated;

  const padded = `${generated} Explore trusted curricula, co-ops, and classes at Homeschool Lighthouse.`;
  return clipMetaDescription(padded, 155);
}