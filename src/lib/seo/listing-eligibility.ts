import type { Listing } from "@/types/listing";

/** Administrative SKUs (fees, trademark charges) are not public catalog resources. */
export function isAdministrativeFeeListing(listing: Pick<Listing, "title" | "slug">): boolean {
  const title = listing.title.toLowerCase();
  const slug = listing.slug.toLowerCase();

  if (slug.includes("trademark-fee")) return true;
  if (/\btrademark fee\b/.test(title)) return true;
  if (/\bhls trademark\b/.test(title) && /\bfee\b/.test(title)) return true;

  return false;
}

export function isIndexableListing(listing: Listing): boolean {
  return !isAdministrativeFeeListing(listing);
}