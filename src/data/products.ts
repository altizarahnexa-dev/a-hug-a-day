import mosquitoImage from "@/assets/gel-wax/875c71f8.png";

export type ProductDetail = {
  slug: string;
  name: string;
  tagline: string;
  category: string;
  priceBDT: number;
  fragrance: string;
  description: string;
  images: string[];
  features: { top: string; label: string }[];
  scentJourney: { label: string; notes: string }[];
};

/**
 * Products with dedicated detail content. Any slug not listed here falls back
 * to the default Noir Cuir content on the product page.
 */
export const productDetails: Record<string, ProductDetail> = {
  "mosquito-repellent-perfume-candle": {
    slug: "mosquito-repellent-perfume-candle",
    name: "Enkindle Mosquito Repellent Perfume Candle",
    tagline: "For the Undisturbed Evening",
    category: "Luxury Candles",
    priceBDT: 1500,
    fragrance: "Citronella · Lemongrass · Cedar",
    description:
      "A quiet defence, softly perfumed. Citronella and lemongrass keep the evening yours while cedar and clove settle the room into warmth. Light it on the balcony, by an open window, or anywhere the night drifts in.",
    // Placeholder photography — swap for the final product image when available.
    images: [mosquitoImage],
    features: [
      { top: "40+", label: "Hrs Burn" },
      { top: "Natural", label: "Soy Wax" },
      { top: "Cotton", label: "Wick" },
      { top: "Hand-Poured", label: "in Bangladesh" },
    ],
    scentJourney: [
      { label: "Top Note", notes: "Citronella, Lemongrass, Lemon Peel" },
      { label: "Heart Note", notes: "Geranium, Clove, Eucalyptus" },
      { label: "Base Note", notes: "Cedarwood, Vetiver, Soft Amber" },
      { label: "Emotion", notes: "Calm, Protection, Ease" },
      { label: "Memory", notes: "Open windows, monsoon nights, still air" },
    ],
  },
};
