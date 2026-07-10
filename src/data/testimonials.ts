export type Confession = {
  id: string;
  quote: string;
  by: string;
  place: string;
};

export const confessions: Confession[] = [
  {
    id: "c1",
    quote:
      "I light Hush at 9 p.m. and something in the room agrees to be quiet with me.",
    by: "Sana R.",
    place: "Brooklyn",
  },
  {
    id: "c2",
    quote: "Vellum smells the way old libraries feel. I've stopped scrolling in the evenings.",
    by: "Idris K.",
    place: "London",
  },
  {
    id: "c3",
    quote: "Ember replaced my nightly glass of wine. I did not expect that.",
    by: "Marta L.",
    place: "Lisbon",
  },
  {
    id: "c4",
    quote: "Linen on a Sunday morning is the closest I get to prayer.",
    by: "Yuna S.",
    place: "Kyoto",
  },
];
