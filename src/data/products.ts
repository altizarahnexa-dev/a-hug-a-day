import mosquitoImage from "@/assets/mosquito-candle.png";
import sleepBlissImage from "@/assets/sleep-bliss-candle.png";

export type ProductDetail = {
  slug: string;
  name: string;
  tagline: string;
  category: string;
  priceBDT: number;
  fragrance: string;
  description: string;
  descriptionExtra?: string[];
  images: string[];
  features: { top: string; label: string }[];
  scentJourney: { label: string; notes: string }[];
  highlights?: string[];
  specs?: { label: string; value: string }[];
  perfectFor?: string[];
  fragranceMood?: string;
  seoTitle?: string;
  seoDescription?: string;
  seoKeywords?: string;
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
      "When the evening calls for calm, the last thing you want is the distraction of mosquitoes.",
    descriptionExtra: [
      "Enkindle Mosquito Repellent Perfume Candle transforms protection into a luxurious evening ritual. Crafted in a premium 220 ML glass vessel with a natural wooden wick, it fills your space with a soft, soothing atmosphere while helping keep mosquitoes away. It's not just about protection—it's about creating uninterrupted moments of comfort, warmth, and presence.",
      "Designed for modern homes, bedrooms, balconies, reading corners, cafés, patios, and intimate gatherings, this candle lets you enjoy every moment without compromising the ambience you love.",
      "Because at Enkindle, protection should feel as beautiful as the ritual itself.",
    ],
    images: [mosquitoImage],
    features: [
      { top: "220 ML", label: "Luxury Vessel" },
      { top: "Natural", label: "Wooden Wick" },
      { top: "Double-Wall", label: "Glass Jar" },
      { top: "Hand-Poured", label: "in Bangladesh" },
    ],
    scentJourney: [
      { label: "Top Note", notes: "Citronella, Lemongrass, Lemon Peel" },
      { label: "Heart Note", notes: "Geranium, Clove, Eucalyptus" },
      { label: "Base Note", notes: "Cedarwood, Vetiver, Soft Amber" },
      { label: "Emotion", notes: "Calm, Protection, Ease" },
      { label: "Memory", notes: "Open windows, monsoon nights, still air" },
    ],
    highlights: [
      "Premium 220 ML luxury candle",
      "Helps repel mosquitoes while creating a relaxing atmosphere",
      "Natural wooden wick with a soothing crackling flame",
      "Clean, elegant burn",
      "Handcrafted with premium ingredients",
      "Beautiful double-wall glass jar",
      "Perfect for indoor and semi-outdoor spaces",
      "Ideal for bedrooms, living rooms, balconies, cafés & patios",
      "A thoughtful luxury gift",
    ],
    specs: [
      { label: "Brand", value: "Enkindle" },
      { label: "Product", value: "Mosquito Repellent Perfume Candle" },
      { label: "Capacity", value: "220 ML" },
      { label: "Wick", value: "Natural Wooden Wick" },
      { label: "Container", value: "Premium Double-Wall Glass" },
      { label: "Price", value: "৳1,500" },
    ],
    perfectFor: [
      "Evening relaxation",
      "Reading rituals",
      "Balcony nights",
      "Bedroom ambience",
      "Dining settings",
      "Outdoor gatherings",
      "Café tables",
      "Luxury home décor",
    ],
  },
};
