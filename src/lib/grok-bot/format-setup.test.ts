import assert from "node:assert/strict";
import test from "node:test";
import { formatBotSetup } from "./format-setup.ts";
import type { BotSetupRecipe } from "./types.ts";

const recipe: BotSetupRecipe = {
  id: "planner",
  name: "Homeschool Planner",
  shortDescription: "Weekly planner that waits for parent approval.",
  instructions: "Always wait for the parent to approve drafts.",
  suggestedRoutines: ["Sunday weekly plan", "Morning checklist"],
  firstRunSetupQuestions: ["What grades are you teaching?", "Which days do you school?"],
  summary: "A faith-friendly weekly planner.",
  included: ["Weekly plan draft", "Morning checklist"],
};

test("formatBotSetup includes every structured setup field", () => {
  const text = formatBotSetup(recipe);

  assert.match(text, /^Name: Homeschool Planner$/m);
  assert.match(text, /^Short Description: Weekly planner that waits for parent approval\.$/m);
  assert.match(text, /Always wait for the parent to approve drafts\./);
  assert.match(text, /^- Sunday weekly plan$/m);
  assert.match(text, /^1\. What grades are you teaching\?$/m);
  assert.match(text, /^2\. Which days do you school\?$/m);
});

test("formatBotSetup omits templateUrl from the copied setup", () => {
  const text = formatBotSetup({
    ...recipe,
    templateUrl: "https://example.com/bot",
  });

  assert.equal(text.includes("https://example.com/bot"), false);
});
