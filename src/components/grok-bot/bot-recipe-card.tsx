import Link from "next/link";
import { CopyButton } from "@/components/grok-bot/copy-button";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { formatBotSetup } from "@/lib/grok-bot/format-setup";
import type { BotSetupRecipe } from "@/lib/grok-bot/types";

function FieldBlock({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-muted-foreground)]">
        {label}
      </p>
      <div className="mt-2 text-sm leading-relaxed text-[var(--color-navy-deep)]">{children}</div>
    </div>
  );
}

export function BotRecipeCard({
  recipe,
  eyebrow,
}: {
  recipe: BotSetupRecipe;
  eyebrow?: string;
}) {
  const setupText = formatBotSetup(recipe);

  return (
    <Card className="bg-white/90">
      <CardHeader>
        {eyebrow ? (
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-accent)]">
            {eyebrow}
          </p>
        ) : null}
        <CardTitle className="text-2xl">{recipe.name}</CardTitle>
        <CardDescription>{recipe.shortDescription}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-5">
        <FieldBlock label="Name">{recipe.name}</FieldBlock>
        <FieldBlock label="Short Description">{recipe.shortDescription}</FieldBlock>
        <FieldBlock label="Instructions">
          <pre className="whitespace-pre-wrap rounded-2xl border border-[var(--color-border)] bg-[var(--color-cream)] p-4 font-sans text-sm leading-relaxed">
            {recipe.instructions}
          </pre>
        </FieldBlock>
        <FieldBlock label="Suggested Routines">
          <ul className="list-disc space-y-1 pl-5">
            {recipe.suggestedRoutines.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </FieldBlock>
        <FieldBlock label="First-Run Setup Questions">
          <ol className="list-decimal space-y-1 pl-5">
            {recipe.firstRunSetupQuestions.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ol>
        </FieldBlock>
        <div className="flex flex-wrap items-center gap-3">
          <CopyButton text={setupText} label="Copy Full Setup" variant="default" />
          {recipe.templateUrl ? (
            <Button asChild variant="secondary" size="sm">
              <a href={recipe.templateUrl} target="_blank" rel="noopener noreferrer">
                Import to Grok Bot
              </a>
            </Button>
          ) : null}
          {recipe.relatedHref && recipe.relatedLabel ? (
            <Link
              href={recipe.relatedHref}
              className="text-sm font-medium !text-[var(--color-secondary)] !underline underline-offset-4"
            >
              {recipe.relatedLabel}
            </Link>
          ) : null}
        </div>
      </CardContent>
    </Card>
  );
}
