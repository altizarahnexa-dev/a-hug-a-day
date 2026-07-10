export type JournalEntry = {
  id: string;
  date: string;
  kicker: string;
  title: string;
  excerpt: string;
  read: string;
};

export const journal: JournalEntry[] = [
  {
    id: "j1",
    date: "07.24",
    kicker: "Studio Notes",
    title: "On the discipline of doing less.",
    excerpt:
      "We stopped adding scents to the line. The catalogue shrank. The rooms grew larger.",
    read: "8 min",
  },
  {
    id: "j2",
    date: "06.24",
    kicker: "Perfumer's Log",
    title: "Why we age our oud for eighteen months.",
    excerpt: "Patience is not a marketing choice. It is what the material asks for.",
    read: "5 min",
  },
  {
    id: "j3",
    date: "05.24",
    kicker: "Field Notes",
    title: "A weekend without electricity in Vermont.",
    excerpt: "Three days. One candle. The rest of it was already there.",
    read: "9 min",
  },
];
