import Link from "next/link";
import { Lock, Sparkles } from "lucide-react";
import { brand } from "@/lib/brand-vocabulary";
import { paidKitRecipes } from "@/lib/grok-bot/content";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export function GrokBotKitPreview() {
  return (
    <div className="space-y-6">
      <div className="grid gap-5 lg:grid-cols-3">
        {paidKitRecipes.map((recipe) => (
          <Card key={recipe.id} className="bg-white/90">
            <CardHeader>
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-amber-700">
                <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                Full Beam
              </p>
              <CardTitle>{recipe.name}</CardTitle>
              <CardDescription>{recipe.summary}</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-muted-foreground)]">
                What&apos;s included
              </p>
              <ul className="mt-3 space-y-2 text-sm text-[var(--color-muted-foreground)]">
                {recipe.included.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Lock className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="rounded-3xl border border-amber-200 bg-amber-50 p-8 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-amber-100">
          <Sparkles className="h-6 w-6 text-amber-700" aria-hidden="true" />
        </div>
        <h3 className="mt-4 text-2xl font-bold text-slate-900">Full Beam: Grok Bot Homeschool Kit</h3>
        <p className="mx-auto mt-3 max-w-xl text-sm text-amber-900">
          Unlock the three complete Bot Setup Recipes with Annual Pass ({brand.pricing.yearly}) or
          Lifetime Lantern ({brand.pricing.lifetime}).
        </p>
        <Button asChild className="mt-6">
          <Link href="/pricing">{brand.upgrade.title}</Link>
        </Button>
      </div>
    </div>
  );
}
