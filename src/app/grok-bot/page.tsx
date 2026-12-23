import type { Metadata } from "next";
import Link from "next/link";
import {
  Anchor,
  BookOpen,
  Check,
  ClipboardList,
  Compass,
  Shield,
  Sparkles,
} from "lucide-react";
import { pageMetadata } from "@/lib/seo/page-metadata";
import { brand } from "@/lib/brand-vocabulary";
import { getUserTier } from "@/lib/auth/session";
import {
  firstWeekSteps,
  freePlannerRecipe,
  paidKitRecipes,
  parentCheckSteps,
  starterPrompts,
} from "@/lib/grok-bot/content";
import { PromptCard } from "@/components/grok-bot/prompt-card";
import { BotRecipeCard } from "@/components/grok-bot/bot-recipe-card";
import { GrokBotKitPreview } from "@/components/grok-bot/kit-preview";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export const dynamic = "force-dynamic";

export const metadata: Metadata = pageMetadata({
  title: "Homeschool + Grok Bot",
  description:
    "A parent-first Grok Bot guide for homeschool planning, worksheets, reminders, and records. Free starter prompts plus the Full Beam Homeschool Kit.",
  path: "/grok-bot",
  keywords: [
    "Grok Bot homeschool",
    "homeschool AI planner",
    "homeschool lesson planner prompts",
    "Grok Bot Homeschool Kit",
  ],
});

const relatedTools = [
  {
    href: "/lighthouse-library",
    title: brand.bookshelf.title,
    body: "Find living books for read-alouds and unit studies.",
    icon: BookOpen,
  },
  {
    href: "/credit-logbook",
    title: brand.creditLogbook.title,
    body: "Enter confirmed high school courses, credits, and GPA.",
    icon: ClipboardList,
  },
  {
    href: "/navigator",
    title: brand.navigator.title,
    body: "Chart every remaining year through 12th grade — $47 standalone.",
    icon: Compass,
  },
  {
    href: "/pricing",
    title: "Pricing & Plans",
    body: `Full Beam is ${brand.pricing.yearly} or ${brand.pricing.lifetime}.`,
    icon: Sparkles,
  },
] as const;

export default async function GrokBotPage() {
  const tier = await getUserTier();
  const isPremium = tier === "premium";

  return (
    <div>
      <section className="border-b border-[var(--color-border)] bg-[var(--color-navy)] text-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-16">
          <p className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-[var(--color-beam)]">
            <Anchor className="h-4 w-4" aria-hidden="true" />
            Parent-first guide
          </p>
          <h1 className="font-display mt-3 max-w-3xl text-4xl font-semibold leading-tight sm:text-5xl">
            Homeschool + Grok Bot
          </h1>
          <p className="mt-2 text-lg font-medium text-[var(--color-beam)]">
            You stay the teacher. Grok Bot helps behind the scenes.
          </p>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-300">
            Homeschool parents use Grok Bot for weekly planning, practice worksheets, reminders, and
            logs. The parent still chooses the curriculum, teaches the lesson, and decides what a
            child sees. This hub gives you copy-ready prompts, a free Homeschool Planner recipe, and
            a Full Beam kit for records, missed-skill practice, and unit studies.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button asChild>
              <a href="#starter-prompts">Copy starter prompts</a>
            </Button>
            <Button asChild variant="outline" className="border-white/20 bg-white/10 text-white hover:bg-white/20">
              <a href="#full-beam-kit">See the Full Beam kit</a>
            </Button>
          </div>
        </div>
        <div className="wave-divider h-10 w-full" aria-hidden="true" />
      </section>

      <div className="mx-auto max-w-6xl space-y-16 px-4 py-14 sm:px-6">
        <section className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
          <div className="space-y-4 text-base leading-relaxed text-[var(--color-muted-foreground)]">
            <h2 className="font-display text-3xl font-semibold text-[var(--color-navy-deep)]">
              A helper for the parent, not a replacement teacher
            </h2>
            <p>
              Most families who ask how to use Grok Bot for homeschooling want the same thing: a
              calmer week. They paste last week&apos;s notes, ask for a Monday–Friday plan, and then
              edit it at the kitchen table. Grok Bot can draft a morning checklist, a practice sheet,
              or an attendance log. You still teach the lesson, listen to narration, and keep the
              records.
            </p>
            <p>
              Use it the way you would use a careful assistant in the next room. Give it the real
              ages, the real calendar, and the subjects you already chose. Then read every draft
              before it reaches a child or a binder.
            </p>
          </div>
          <Card className="border-amber-200 bg-amber-50">
            <CardHeader>
              <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-amber-800">
                <Shield className="h-4 w-4" aria-hidden="true" />
                Safety &amp; guardrails
              </p>
              <CardTitle>Parent-first notes</CardTitle>
              <CardDescription className="text-amber-950/80">
                Keep Grok Bot in the parent&apos;s hands.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3 text-sm leading-relaxed text-slate-800">
                <li>The parent runs Grok Bot. It is not a kid-facing chatbot.</li>
                <li>Double-check every draft and worksheet before using it with children.</li>
                <li>
                  Keep younger children off Grok Bot on their own, and follow Grok Bot&apos;s terms
                  of service.
                </li>
                <li>
                  For state compliance, use it to organize records, then check HSLDA or official
                  state guidelines for legal requirements.
                </li>
              </ul>
            </CardContent>
          </Card>
        </section>

        <section>
          <h2 className="font-display text-3xl font-semibold text-[var(--color-navy-deep)]">
            First-week setup
          </h2>
          <p className="mt-3 max-w-3xl text-[var(--color-muted-foreground)]">
            A short path for families who are new to homeschooling or starting again mid-year.
          </p>
          <ol className="mt-8 grid gap-4 md:grid-cols-2">
            {firstWeekSteps.map((step, index) => (
              <li key={step.title}>
                <Card className="h-full bg-white/90">
                  <CardHeader>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-accent)]">
                      Step {index + 1}
                    </p>
                    <CardTitle>{step.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm leading-relaxed text-[var(--color-muted-foreground)]">
                      {step.body}
                    </p>
                  </CardContent>
                </Card>
              </li>
            ))}
          </ol>
        </section>

        <section id="starter-prompts" className="scroll-mt-24">
          <h2 className="font-display text-3xl font-semibold text-[var(--color-navy-deep)]">
            10 copy-and-paste starter prompts
          </h2>
          <p className="mt-3 max-w-3xl text-[var(--color-muted-foreground)]">
            Fill in the brackets, paste the prompt into Grok Bot, and review the draft before you
            use it. Two prompts point to existing Lighthouse tools: the{" "}
            <Link href="/lighthouse-library" className="font-medium !text-[var(--color-secondary)] !underline underline-offset-4">
              Lighthouse Library
            </Link>{" "}
            and the{" "}
            <Link href="/credit-logbook" className="font-medium !text-[var(--color-secondary)] !underline underline-offset-4">
              Credit Logbook
            </Link>
            .
          </p>
          <div className="mt-8 grid gap-5">
            {starterPrompts.map((prompt, index) => (
              <PromptCard key={prompt.id} prompt={prompt} index={index + 1} />
            ))}
          </div>
        </section>

        <section>
          <h2 className="font-display text-3xl font-semibold text-[var(--color-navy-deep)]">
            Parent Checks It
          </h2>
          <p className="mt-3 max-w-3xl text-[var(--color-muted-foreground)]">
            A simple Draft → Review → Approve workflow keeps every plan, worksheet, and log in the
            parent&apos;s hands.
          </p>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {parentCheckSteps.map((item, index) => (
              <Card key={item.step} className="bg-white/90">
                <CardHeader>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-accent)]">
                    {index + 1}
                  </p>
                  <CardTitle>{item.step}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm leading-relaxed text-[var(--color-muted-foreground)]">
                    {item.body}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section>
          <h2 className="font-display text-3xl font-semibold text-[var(--color-navy-deep)]">
            Free bot setup recipe: Homeschool Planner
          </h2>
          <p className="mt-3 max-w-3xl text-[var(--color-muted-foreground)]">
            Copy the full setup into a new Grok Bot. This planner drafts weekly plans and morning
            checklists, then waits for you to approve them.
          </p>
          <div className="mt-8">
            <BotRecipeCard recipe={freePlannerRecipe} eyebrow="Free for every family" />
          </div>
        </section>

        <section id="full-beam-kit" className="scroll-mt-24">
          <p className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em] text-amber-700">
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            Full Beam
          </p>
          <h2 className="font-display mt-2 text-3xl font-semibold text-[var(--color-navy-deep)]">
            Full Beam: Grok Bot Homeschool Kit
          </h2>
          <p className="mt-3 max-w-3xl text-[var(--color-muted-foreground)]">
            Three complete Bot Setup Recipes for records, missed-skill practice, and faith-friendly
            unit studies. Included with Annual Pass ({brand.pricing.yearly}) and Lifetime Lantern (
            {brand.pricing.lifetime}).
          </p>
          <div className="mt-8">
            {isPremium ? (
              <div className="space-y-6">
                {paidKitRecipes.map((recipe) => (
                  <BotRecipeCard key={recipe.id} recipe={recipe} eyebrow="Full Beam recipe" />
                ))}
              </div>
            ) : (
              <GrokBotKitPreview />
            )}
          </div>
        </section>

        <section className="rounded-3xl border border-[var(--color-seafoam)]/40 bg-gradient-to-br from-white via-teal-50/40 to-[var(--color-cream)] p-8 shadow-lg">
          <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-seafoam)]">
            <Compass className="h-3.5 w-3.5" aria-hidden="true" />
            Separate from Full Beam
          </p>
          <h2 className="font-display mt-3 text-3xl font-semibold text-[var(--color-navy-deep)]">
            Need a full multi-year curriculum plan?
          </h2>
          <p className="mt-3 max-w-3xl text-[var(--color-muted-foreground)]">
            Grok Bot can help with this week&apos;s plan and records. If you want a chart of every
            remaining year through 12th grade, with matched curricula for each subject,{" "}
            {brand.navigator.title} is a standalone {brand.navigator.price} product.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button asChild>
              <Link href="/navigator">Open The Navigator</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/pricing">Compare plans</Link>
            </Button>
          </div>
        </section>

        <section>
          <h2 className="font-display text-3xl font-semibold text-[var(--color-navy-deep)]">
            Related Lighthouse tools
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {relatedTools.map((tool) => {
              const Icon = tool.icon;
              return (
                <Link
                  key={tool.href}
                  href={tool.href}
                  className="rounded-2xl border border-[var(--color-border)] bg-white/90 p-5 transition hover:border-[var(--color-primary)]/40 hover:bg-[var(--color-cream)]"
                >
                  <Icon className="h-5 w-5 text-[var(--color-accent)]" aria-hidden="true" />
                  <h3 className="mt-3 font-display text-lg font-semibold text-[var(--color-navy-deep)]">
                    {tool.title}
                  </h3>
                  <p className="mt-1 text-sm text-[var(--color-muted-foreground)]">{tool.body}</p>
                </Link>
              );
            })}
          </div>
          <p className="mt-6 flex items-start gap-2 text-sm text-[var(--color-muted-foreground)]">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent)]" aria-hidden="true" />
            Free Search stays $0. Full Beam adds the Grok Bot Homeschool Kit with Annual Pass and
            Lifetime Lantern. The Navigator remains a separate $47 purchase.
          </p>
        </section>
      </div>
    </div>
  );
}
