export type Scent = {
  id: string;
  name: string;
  tagline: string;
  notes: [string, string, string];
  mood: "grounding" | "quiet" | "warm" | "bright";
  priceCents: number;
  burnHours: number;
};

export const scents: Scent[] = [
  {
    id: "vellum",
    name: "Vellum",
    tagline: "Study, dusk, worn leather.",
    notes: ["Oud", "Tobacco Leaf", "Amber"],
    mood: "grounding",
    priceCents: 6800,
    burnHours: 60,
  },
  {
    id: "hush",
    name: "Hush",
    tagline: "First snow on cedar.",
    notes: ["Frankincense", "Cedar", "White Musk"],
    mood: "quiet",
    priceCents: 6800,
    burnHours: 60,
  },
  {
    id: "ember",
    name: "Ember",
    tagline: "The last log of the night.",
    notes: ["Smoked Vetiver", "Cardamom", "Birch Tar"],
    mood: "warm",
    priceCents: 7400,
    burnHours: 65,
  },
  {
    id: "linen",
    name: "Linen",
    tagline: "Morning window, wet stone.",
    notes: ["Bergamot", "Fig Leaf", "Iris"],
    mood: "bright",
    priceCents: 6400,
    burnHours: 55,
  },
];
