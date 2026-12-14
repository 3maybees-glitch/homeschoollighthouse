import { unstable_cache } from "next/cache";
import { getAllListings } from "@/lib/listings/catalog";
import { isIndexableListing } from "@/lib/seo/listing-eligibility";
import type { Listing } from "@/types/listing";

const LISTINGS_REVALIDATE_SECONDS = 3600;

export const getAllListingsCached = unstable_cache(
  async (): Promise<Listing[]> => getAllListings(),
  ["catalog-all-listings"],
  { revalidate: LISTINGS_REVALIDATE_SECONDS },
);

export function getIndexableListingSlugs(): string[] {
  return getAllListings()
    .filter(isIndexableListing)
    .map((listing) => listing.slug);
}