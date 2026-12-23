import type { BotSetupRecipe } from "@/lib/grok-bot/types";

export function formatBotSetup(recipe: BotSetupRecipe): string {
  const routines = recipe.suggestedRoutines.map((item) => `- ${item}`).join("\n");
  const questions = recipe.firstRunSetupQuestions
    .map((item, index) => `${index + 1}. ${item}`)
    .join("\n");

  return [
    `Name: ${recipe.name}`,
    "",
    `Short Description: ${recipe.shortDescription}`,
    "",
    "Instructions:",
    recipe.instructions.trim(),
    "",
    "Suggested Routines:",
    routines,
    "",
    "First-Run Setup Questions:",
    questions,
  ].join("\n");
}
