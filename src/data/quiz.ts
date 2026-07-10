import type { Scent } from "./scents";

export type Mood = Scent["mood"];

export type QuizOption = {
  id: string;
  label: string;
  caption: string;
  mood: Mood;
};

export const quizPrompt = "What does your evening need today?";

export const quizOptions: QuizOption[] = [
  { id: "calm", label: "Calm", caption: "Loosen the shoulders", mood: "quiet" },
  { id: "focus", label: "Focus", caption: "A room that listens", mood: "grounding" },
  { id: "romance", label: "Romance", caption: "Low light, slow air", mood: "warm" },
  { id: "sleep", label: "Deep Sleep", caption: "The last hour, undone", mood: "quiet" },
  { id: "morning", label: "Slow Morning", caption: "A softer opening", mood: "bright" },
];
