import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo/page-metadata";
import { Check, Compass, Sparkles } from "lucide-react";
import { brand } from "@/lib/brand-vocabulary";
import { CheckoutButton } from "@/components/billing/checkout-button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const freeFeatures = [
  "Browse the full directory",
  "Sweep the Horizon keyword search",
  "Near Shore filters: type, format, age",
  "Local Harbors map discovery",
  "View listing details and ratings summary",
  "Lighthouse Library preview: 3 books per shelf",
  "Grok Bot Guide: starter prompts and Homeschool Planner recipe",
];

const premiumFeatures = [
  "The Credit Logbook: high school transcript & credit calculator",
  "The Lighthouse Library: 300-book master reading list",
  "Grok Bot Homeschool Kit",
  "Open Waters advanced filters",
  "Philosophy, values, religion, and subject filters",
  "Search These Waters location filtering",
  "Order Your Route advanced sorting",
  "Fleet Formation grouping",
  "Charted Courses saved searches",
  "Anchored Resources favorites",
  "Follow the Light AI discovery",
  "Harbor Huddle monthly community thread",
];

export const metadata: Metadata = pageMetadata({
  title: "Homeschool Plans and Pricing",
  description:
    "Compare free directory browsing, the $7.77 Annual Pass, the $14.99 Lifetime Lantern, and The Navigator curriculum chart for $47.",
  path: "/pricing",
  keywords: ["homeschool membership", "homeschool curriculum planner", "The Navigator", "homeschool pricing"],
});

const navigatorFeatures = [
  "Deep academic interview for 1st grade through 12th Senior",
  "Charts ALL remaining years until graduation — not just one year",
  "Three matched curricula / courses / products per subject per year",
  "Elementary scope & sequence + high school credit guidance",
  "Company names + Homeschool Lighthouse weblinks on every recommendation",
  "Printable / PDF multi-year academic chart",
  "Saved to your password-protected account — update & regenerate anytime",
  "Standalone — not included with Annual Pass or Lifetime Lantern",
];

export default function PricingPage() {
  return (
    <div>
      <section className="border-b border-[var(--color-border)] bg-[var(--color-navy)] text-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-16">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--color-beam)]">
            {brand.pricing.title}
          </p>
          <h1 className="font-display mt-3 max-w-3xl text-4xl font-semibold leading-tight sm:text-5xl">
            {brand.pricing.freeTeaser} · {brand.pricing.premiumTeaser}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300">
            Start free with essential navigation. Upgrade when you want the full beam: advanced
            filters, grouping, saved routes, and premium discovery tools. Or chart 1st–12th grade with{" "}
            <Link href="/navigator" className="text-[var(--color-beam)] underline">
              The Navigator
            </Link>{" "}
            — a separate one-time product.
          </p>
        </div>
        <div className="wave-divider h-10 w-full" aria-hidden="true" />
      </section>

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid gap-6 lg:grid-cols-3">
          <Card className="border-[var(--color-border)] bg-white/90">
            <CardHeader>
              <CardTitle>{brand.pricing.freeLabel}</CardTitle>
              <CardDescription>Near Shore browsing for every family</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-3xl font-bold text-[var(--color-navy-deep)]">$0</p>
              <ul className="space-y-3 text-sm text-[var(--color-muted-foreground)]">
                {freeFeatures.map((feature) => (
                  <li key={feature} className="flex gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent)]" />
                    {feature}
                  </li>
                ))}
              </ul>
              <Button asChild variant="outline" className="w-full">
                <Link href="/browse">Start browsing</Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="relative overflow-hidden border-[var(--color-primary)]/40 bg-white shadow-xl shadow-[rgba(0,31,63,0.08)]">
            <div className="absolute right-4 top-4 inline-flex items-center gap-1 rounded-full bg-[var(--color-primary)]/15 px-3 py-1 text-xs font-semibold text-[var(--color-navy-deep)]">
              <Sparkles className="h-3.5 w-3.5" />
              Most popular
            </div>
            <CardHeader>
              <CardTitle>{brand.pricing.yearlyLabel}</CardTitle>
              <CardDescription>Full beam access, renewed yearly</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-3xl font-bold text-[var(--color-navy-deep)]">{brand.pricing.yearly}</p>
              <ul className="space-y-3 text-sm text-[var(--color-muted-foreground)]">
                {premiumFeatures.map((feature) => (
                  <li key={feature} className="flex gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-primary)]" />
                    {feature}
                  </li>
                ))}
              </ul>
              <CheckoutButton plan="yearly" />
            </CardContent>
          </Card>

          <Card className="border-[var(--color-border)] bg-white/90">
            <CardHeader>
              <CardTitle>{brand.pricing.lifetimeLabel}</CardTitle>
              <CardDescription>One payment. Permanent navigation.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-3xl font-bold text-[var(--color-navy-deep)]">{brand.pricing.lifetime}</p>
              <ul className="space-y-3 text-sm text-[var(--color-muted-foreground)]">
                {premiumFeatures.map((feature) => (
                  <li key={feature} className="flex gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-primary)]" />
                    {feature}
                  </li>
                ))}
              </ul>
              <CheckoutButton plan="lifetime" />
            </CardContent>
          </Card>
        </div>

        <Card className="mt-8 overflow-hidden border-[var(--color-seafoam)]/40 bg-gradient-to-br from-white via-teal-50/40 to-[var(--color-cream)] shadow-lg">
          <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
            <CardHeader className="lg:pr-0">
              <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-seafoam)]">
                <Compass className="h-3.5 w-3.5" />
                Featured standalone product
              </p>
              <CardTitle className="font-display text-3xl">{brand.pricing.navigatorLabel}</CardTitle>
              <CardDescription className="text-base">
                {brand.navigator.tagline}. {brand.navigator.priceNote}.
              </CardDescription>
              <ul className="mt-4 space-y-3 text-sm text-[var(--color-muted-foreground)]">
                {navigatorFeatures.map((feature) => (
                  <li key={feature} className="flex gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-seafoam)]" />
                    {feature}
                  </li>
                ))}
              </ul>
            </CardHeader>
            <CardContent className="space-y-4 lg:pl-0">
              <p className="text-4xl font-bold text-[var(--color-navy-deep)]">
                {brand.pricing.navigator}
              </p>
              <p className="text-sm text-[var(--color-muted-foreground)]">{brand.navigator.privacy}</p>
              <CheckoutButton plan="navigator" />
              <Button asChild variant="outline" className="w-full">
                <Link href="/navigator">Learn more & open The Navigator</Link>
              </Button>
              <Button asChild variant="ghost" className="w-full">
                <Link href="/navigator/sample">View sample multi-year report</Link>
              </Button>
            </CardContent>
          </div>
        </Card>
      </div>
    </div>
  );
}
