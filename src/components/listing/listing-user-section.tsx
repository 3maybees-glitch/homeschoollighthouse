import { Suspense } from "react";
import { getReviewsForListing } from "@/data/seed-reviews";
import { getUserTier } from "@/lib/auth/session";
import { memoryStore } from "@/lib/store/memory-store";
import type { Listing } from "@/types/listing";
import { ReviewsSection } from "@/components/community/reviews-section";

async function ListingReviews({ listing }: { listing: Listing }) {
  const tier = await getUserTier();
  const seedReviews = getReviewsForListing(listing.id, listing.slug);
  const dynamicReviews = memoryStore.listReviews(listing.id, listing.slug);
  const reviews = [
    ...dynamicReviews,
    ...seedReviews.filter((seed) => !dynamicReviews.some((review) => review.id === seed.id)),
  ];

  return (
    <ReviewsSection
      listingId={listing.id}
      listingSlug={listing.slug}
      tier={tier}
      initialReviews={reviews}
    />
  );
}

export function ListingReviewsSection({ listing }: { listing: Listing }) {
  return (
    <Suspense
      fallback={<div className="h-40 animate-pulse rounded-2xl bg-slate-100" aria-hidden />}
    >
      <ListingReviews listing={listing} />
    </Suspense>
  );
}