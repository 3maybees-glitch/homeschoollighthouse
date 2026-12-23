import Link from "next/link";
import { CopyButton } from "@/components/grok-bot/copy-button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { StarterPrompt } from "@/lib/grok-bot/types";

export function PromptCard({ prompt, index }: { prompt: StarterPrompt; index: number }) {
  return (
    <Card className="bg-white/90">
      <CardHeader>
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-accent)]">
          Prompt {index}
        </p>
        <CardTitle>{prompt.title}</CardTitle>
        <CardDescription>{prompt.summary}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <pre className="max-h-64 overflow-auto whitespace-pre-wrap rounded-2xl border border-[var(--color-border)] bg-[var(--color-cream)] p-4 font-sans text-sm leading-relaxed text-[var(--color-navy-deep)]">
          {prompt.prompt}
        </pre>
        <div className="flex flex-wrap items-center gap-3">
          <CopyButton text={prompt.prompt} label="Copy prompt" />
          {prompt.relatedHref && prompt.relatedLabel ? (
            <Link
              href={prompt.relatedHref}
              className="text-sm font-medium text-[var(--color-secondary)] underline-offset-4 hover:underline"
            >
              {prompt.relatedLabel}
            </Link>
          ) : null}
        </div>
      </CardContent>
    </Card>
  );
}
