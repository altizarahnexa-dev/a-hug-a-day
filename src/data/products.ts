import mosquitoImage from "@/assets/mosquito-candle.png";
import sleepBlissImage from "@/assets/sleep-bliss-candle.png";
import lavenderLatteImage from "@/assets/lavender-latte-candle.png";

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
  "sleep-bliss-perfume-candle": {
    slug: "sleep-bliss-perfume-candle",
    name: "Enkindle Sleep Bliss Perfume Candle",
    tagline: "For the Quiet Return",
    category: "Luxury Candles",
    priceBDT: 1000,
    fragrance: "Lavender · Soft Musk · Warm Vanilla",
    description: "Some nights ask for silence. Others ask for a gentle invitation to let go.",
    descriptionExtra: [
      "Enkindle Sleep Bliss Perfume Candle is designed to transform your bedtime into a quiet evening ritual. Crafted with a natural wooden wick and housed in a premium glass vessel, it fills your space with a calming fragrance that encourages your mind to slow down and your surroundings to soften.",
      "Whether you're ending a long day, reading before bed, journaling, or simply enjoying a moment of stillness, Sleep Bliss creates an atmosphere where rest feels intentional—not rushed.",
      "Light the flame. Dim the noise. Let your evening return to you.",
    ],
    images: [sleepBlissImage],
    features: [
      { top: "220 ML", label: "Luxury Vessel" },
      { top: "Natural", label: "Wooden Wick" },
      { top: "Clean & Even", label: "Long Burn" },
      { top: "Hand-Poured", label: "in Bangladesh" },
    ],
    scentJourney: [
      { label: "Top Note", notes: "Lavender, Bergamot" },
      { label: "Heart Note", notes: "Chamomile, Soft Florals" },
      { label: "Base Note", notes: "Warm Vanilla, Soft Musk" },
      { label: "Emotion", notes: "Calm, Rest, Surrender" },
      { label: "Memory", notes: "Dim lamps, cool sheets, slow breathing" },
    ],
    highlights: [
      "Premium 220 ML luxury perfume candle",
      "Crafted to create a calm evening atmosphere",
      "Natural wooden wick with a gentle crackling flame",
      "Long, clean and even burn",
      "Elegant premium glass vessel",
      "Perfect for bedtime rituals and quiet evenings",
      "Hand-poured with premium fragrance oils",
      "Creates a warm, intimate ambience",
      "A thoughtful luxury gift for someone who deserves rest",
    ],
    fragranceMood:
      "A soft, comforting fragrance designed for slow evenings, peaceful bedrooms, and moments of quiet self-return.",
    specs: [
      { label: "Brand", value: "Enkindle" },
      { label: "Product", value: "Sleep Bliss Perfume Candle" },
      { label: "Capacity", value: "220 ML" },
      { label: "Wick", value: "Natural Wooden Wick" },
      { label: "Container", value: "Premium Glass Jar" },
      { label: "Burn", value: "Clean & Even" },
      { label: "Price", value: "৳1,000" },
    ],
    perfectFor: [
      "Bedtime rituals",
      "Evening relaxation",
      "Reading sessions",
      "Meditation",
      "Journaling",
      "Self-care nights",
      "Bedroom ambience",
      "Luxury gifting",
    ],
    seoTitle: "Enkindle Sleep Bliss Perfume Candle | Luxury Wooden Wick Candle 220 ML",
    seoDescription:
      "Experience peaceful evenings with the Enkindle Sleep Bliss Perfume Candle. A premium 220 ML wooden wick candle crafted to create a calm, luxurious atmosphere for bedtime rituals and quiet moments.",
    seoKeywords:
      "Sleep Bliss Candle, Sleep Candle Bangladesh, Relaxation Candle, Wooden Wick Candle Bangladesh, Luxury Perfume Candle, Bedroom Candle, Self Care Candle, Bedtime Candle, Premium Scented Candle Bangladesh, Enkindle Sleep Bliss, Luxury Home Fragrance, Candle for Relaxation, Luxury Gift Candle",
  },
};
