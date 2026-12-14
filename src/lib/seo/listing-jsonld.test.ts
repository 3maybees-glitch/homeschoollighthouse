import assert from "node:assert/strict";
import test from "node:test";
import { buildListingJsonLd, getListingSchemaType } from "./listing-jsonld.ts";
import { isAdministrativeFeeListing } from "./listing-eligibility.ts";
import { clipListingDocumentTitle, listingMetaDescription } from "./listing-meta.ts";
import type { Listing } from "@/types/listing";

const baseListing: Listing = {
  id: "test",
  slug: "sample",
  title: "Sample Resource",
  description: "A longer description for testing metadata generation paths.",
  shortDescription: "Short blurb",
  listingType: "curriculum",
  format: "online",
  priceType: "one_time",
  priceMin: 10,
  priceMax: 20,
  websiteUrl: "https://example.com",
  isVirtual: true,
  ageMin: 5,
  ageMax: 12,
  isFeatured: false,
  ratingAvg: 4.5,
  ratingCount: 10,
  philosophies: ["classical"],
  values: [],
  religions: ["christian"],
  subjects: ["math"],
  createdAt: "2026-01-01",
};

test("maps online courses to Course", () => {
  assert.equal(
    getListingSchemaType({ ...baseListing, listingType: "online_course", format: "online" }),
    "Course",
  );
});

test("maps curriculum to Product", () => {
  assert.equal(getListingSchemaType({ ...baseListing, listingType: "curriculum" }), "Product");
});

test("maps conferences to Event", () => {
  assert.equal(getListingSchemaType({ ...baseListing, listingType: "conference" }), "Event");
});

test("maps in-person listings to LocalBusiness", () => {
  assert.equal(
    getListingSchemaType({ ...baseListing, listingType: "coop", format: "in_person" }),
    "LocalBusiness",
  );
});

test("maps tutors to Service", () => {
  assert.equal(getListingSchemaType({ ...baseListing, listingType: "tutor" }), "Service");
});

test("skips administrative fee listings", () => {
  const fee = {
    ...baseListing,
    title: "HLS Trademark Fee - Memoria Press",
    slug: "hls-trademark-fee",
  };
  assert.equal(isAdministrativeFeeListing(fee), true);
  assert.equal(buildListingJsonLd(fee), null);
});

test("caps document titles for the brand suffix", () => {
  const longTitle =
    "An Exceptionally Long Homeschool Curriculum Title That Should Not Overflow Search Snippets";
  const clipped = clipListingDocumentTitle(longTitle);
  assert.ok(`${clipped} | Homeschool Lighthouse`.length <= 60);
});

test("generates a 120+ character description when short text is thin", () => {
  const listing = {
    ...baseListing,
    shortDescription: "Brief.",
    description: "Also brief.",
  };
  const description = listingMetaDescription(listing);
  assert.ok(description.length >= 120);
  assert.ok(description.length <= 156);
});