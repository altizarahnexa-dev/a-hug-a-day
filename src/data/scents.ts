export type Scent = {
  id: string;
  name: string;
  tagline: string;
  notes: { top: string; heart: string; base: string };
  emotion: string;
  memory: string;
  mood: "grounding" | "quiet" | "warm" | "bright";
  priceCents: number;
  burnHours: number;
};

export const scents: Scent[] = [
  {
    id: "vellum",
    name: "Vellum",
    tagline: "A study at dusk.",
    notes: { top: "Bergamot", heart: "Tobacco Leaf", base: "Oud & Amber" },
    emotion: "Composure",
    memory: "The first cool day of autumn.",
    mood: "grounding",
    priceCents: 6800,
    burnHours: 55,
  },
  {
    id: "hush",
    name: "Hush",
    tagline: "First snow on cedar.",
    notes: { top: "Cold Air", heart: "Frankincense", base: "White Musk" },
    emotion: "Stillness",
    memory: "An empty chapel at 6 a.m.",
    mood: "quiet",
    priceCents: 6800,
    burnHours: 55,
  },
  {
    id: "ember",
    name: "Ember",
    tagline: "The last log of the night.",
    notes: { top: "Cardamom", heart: "Smoked Vetiver", base: "Birch Tar" },
    emotion: "Warmth",
    memory: "A fire that has burned for hours.",
    mood: "warm",
    priceCents: 7400,
    burnHours: 60,
  },
  {
    id: "linen",
    name: "Linen",
    tagline: "A window opened at first light.",
    notes: { top: "Wet Stone", heart: "Fig Leaf", base: "Iris & Cotton" },
    emotion: "Return",
    memory: "The morning after rain.",
    mood: "bright",
    priceCents: 6400,
    burnHours: 50,
  },
];

export const scentByMood = (mood: Scent["mood"]) =>
  scents.find((s) => s.mood === mood) ?? scents[0];
