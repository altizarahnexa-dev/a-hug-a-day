import type { Scent } from "./scents";

export type Mood = Scent["mood"];

export type QuizQuestion = {
  id: string;
  prompt: string;
  options: { label: string; mood: Mood }[];
};

export const quizQuestions: QuizQuestion[] = [
  {
    id: "time",
    prompt: "What hour are you drawn to?",
    options: [
      { label: "First light", mood: "bright" },
      { label: "Late morning", mood: "quiet" },
      { label: "Slow dusk", mood: "warm" },
      { label: "After midnight", mood: "grounding" },
    ],
  },
  {
    id: "room",
    prompt: "The room you'd rather be in.",
    options: [
      { label: "A sunlit kitchen", mood: "bright" },
      { label: "An empty chapel", mood: "quiet" },
      { label: "A fire-lit study", mood: "warm" },
      { label: "A wood-paneled library", mood: "grounding" },
    ],
  },
  {
    id: "texture",
    prompt: "Choose a texture.",
    options: [
      { label: "Cold linen", mood: "bright" },
      { label: "Raw plaster", mood: "quiet" },
      { label: "Waxed canvas", mood: "warm" },
      { label: "Worn leather", mood: "grounding" },
    ],
  },
  {
    id: "sound",
    prompt: "The sound in the background.",
    options: [
      { label: "Kettle on a stove", mood: "bright" },
      { label: "Rain on a window", mood: "quiet" },
      { label: "Vinyl crackle", mood: "warm" },
      { label: "A distant train", mood: "grounding" },
    ],
  },
];
