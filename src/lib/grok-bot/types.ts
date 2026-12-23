export type StarterPrompt = {
  id: string;
  title: string;
  summary: string;
  prompt: string;
  relatedHref?: string;
  relatedLabel?: string;
};

export type BotSetupRecipe = {
  id: string;
  name: string;
  shortDescription: string;
  instructions: string;
  suggestedRoutines: string[];
  firstRunSetupQuestions: string[];
  /** Live Grok Bot share link. When set, the hub renders an Import button. */
  templateUrl?: string;
  summary: string;
  included: string[];
  relatedHref?: string;
  relatedLabel?: string;
};
