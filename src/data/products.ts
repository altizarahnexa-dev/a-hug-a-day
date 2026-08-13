import mosquitoImage from "@/assets/mosquito-candle.png";
import sleepBlissImage from "@/assets/sleep-bliss-candle.png";
import lavenderLatteImage from "@/assets/lavender-latte-candle.png";
import coffeeLatteImage from "@/assets/coffee-latte-candle.png";
import fishbowlImage from "@/assets/fishbowl-candle.png";
import roseRoundImage from "@/assets/rose-round-candle.jpg";
import matchaLatteImage from "@/assets/matcha-latte-candle.png";
import imperialVelvetImage from "@/assets/imperial-velvet-candle.png";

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
export const flavorList = [
  { id: 1, name: "Social Bride", notes: "𝑩𝒖𝒍𝒈𝒂𝒓𝒊𝒂𝒏 𝑹𝒐𝒔𝒆 • 𝑳𝒊𝒍𝒍𝒚 • 𝑺𝒂𝒏𝒅𝒂𝒍𝒘𝒐𝒐𝒅" },
  { id: 2, name: "Pearl Bloom", notes: "𝑪𝒉𝒆𝒓𝒓𝒚 𝑩𝒍𝒐𝒔𝒔𝒐𝒎𝒔 • 𝑷𝒆𝒐𝒏𝒚 • 𝑴𝒂𝒈𝒏𝒐𝒍𝒊𝒂 • 𝑵𝒆𝒓𝒐𝒍𝒊 • 𝑽𝒂𝒏𝒊𝒍𝒍𝒂" },
  { id: 3, name: "Purple Sky", notes: "𝑳𝒂𝒗𝒆𝒏𝒅𝒆𝒓 • 𝑱𝒂𝒔𝒎𝒊𝒏" },
  { id: 4, name: "Sun Club", notes: "𝑷𝒊𝒏𝒆𝒂𝒑𝒑𝒍𝒆 • 𝑶𝒓𝒂𝒏𝒈𝒆 • 𝑨𝒑𝒑𝒍𝒆" },
  { id: 5, name: "Noir Cuir", notes: "𝑹𝒐𝒂𝒔𝒕𝒆𝒅 𝑪𝒐𝒇𝒇𝒆𝒆 • 𝑳𝒆𝒂𝒕𝒉𝒆𝒓 • 𝑪𝒉𝒐𝒄𝒐𝒍𝒂𝒕𝒆" },
  { id: 6, name: "By the Sea", notes: "𝑭𝒓𝒆𝒔𝒉 𝑶𝒄𝒆𝒂𝒏 𝑬𝒖𝒄𝒂𝒍𝒚𝒑𝒕𝒖𝒔 𝑮𝒓𝒆𝒆𝒏 𝑻𝒆𝒂 𝑪𝒉𝒂𝒎𝒐𝒎𝒊𝒍𝒆" },
];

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
  "lavender-latte-candle": {
    slug: "lavender-latte-candle",
    name: "Enkindle Lavender Latte",
    tagline: "220 ml Handcrafted Dessert Candle",
    category: "Artisan Dessert Candle",
    priceBDT: 750,
    fragrance: "Lavender · Creamy Vanilla · Warm Milk",
    description: "Comfort isn't always a place.",
    descriptionExtra: [
      "Sometimes, it's a quiet cup. A slow evening. A moment that asks nothing from you.",
      "Enkindle Lavender Latte is inspired by the gentle comfort of a handcrafted lavender latte—soft florals, creamy warmth, and peaceful stillness captured in candle form. Every detail is designed to transform ordinary evenings into comforting rituals where your space feels calmer, warmer, and entirely your own.",
      "Handcrafted with premium wax and presented in an elegant glass mug, Lavender Latte brings together fragrance, artistry, and atmosphere in one unforgettable experience.",
      "Light it when your day deserves a softer ending.",
    ],
    images: [lavenderLatteImage],
    features: [
      { top: "220 ML", label: "Glass Mug" },
      { top: "Handcrafted", label: "Dessert Candle" },
      { top: "Floral", label: "Decorative Finish" },
      { top: "Hand-Poured", label: "in Bangladesh" },
    ],
    scentJourney: [
      { label: "Top Note", notes: "Lavender, Soft Bergamot" },
      { label: "Heart Note", notes: "Steamed Milk, Delicate Florals" },
      { label: "Base Note", notes: "Creamy Vanilla, Soft Sugar" },
      { label: "Emotion", notes: "Comfort, Calm, Stillness" },
      { label: "Memory", notes: "A quiet café, a slow afternoon cup" },
    ],
    highlights: [
      "Handcrafted dessert-inspired candle",
      "Elegant glass mug design",
      "Creates a calm and comforting atmosphere",
      "Beautiful decorative floral finish",
      "Premium fragrance blend",
      "Perfect for cozy evenings and self-care rituals",
      "A unique luxury gift",
      "Crafted for both décor and ambience",
    ],
    fragranceMood:
      "A delicate lavender-inspired atmosphere wrapped in creamy warmth, designed for slow mornings, peaceful afternoons, and quiet evenings.",
    specs: [
      { label: "Brand", value: "Enkindle" },
      { label: "Product", value: "Lavender Latte Candle" },
      { label: "Collection", value: "Artisan Dessert Candle" },
      { label: "Container", value: "Premium Glass Mug" },
      { label: "Handcrafted", value: "Yes" },
      { label: "Price", value: "৳750" },
    ],
    perfectFor: [
      "Coffee corners",
      "Reading rituals",
      "Work desk styling",
      "Bedroom décor",
      "Cozy cafés",
      "Housewarming gifts",
      "Self-care evenings",
      "Luxury gifting",
    ],
    seoTitle: "Enkindle Lavender Latte Candle | Handcrafted Luxury Dessert Candle",
    seoDescription:
      "Discover the handcrafted Enkindle Lavender Latte Candle, a luxury dessert-inspired candle designed to create a calm, cozy atmosphere with elegant artisan craftsmanship. Perfect for gifting, décor, and everyday rituals.",
    seoKeywords:
      "Lavender Latte Candle, Dessert Candle Bangladesh, Handmade Candle Bangladesh, Decorative Candle, Coffee Candle, Lavender Candle, Artisan Candle, Luxury Candle Bangladesh, Glass Mug Candle, Aesthetic Candle, Enkindle Lavender Latte, Premium Gift Candle, Home Décor Candle, Luxury Home Fragrance",
  },
  "coffee-latte-candle": {
    slug: "coffee-latte-candle",
    name: "Enkindle Coffee Latte",
    tagline: "220 ML Handcrafted Coffee-Inspired Perfume Candle",
    category: "Artisan Dessert Candle",
    priceBDT: 750,
    fragrance: "Espresso · Steamed Milk · Vanilla Cream",
    description: "There's something timeless about the aroma of freshly brewed coffee.",
    descriptionExtra: [
      "It slows the pace of the day, softens the atmosphere, and turns ordinary moments into comforting rituals.",
      "Enkindle Coffee Latte captures that feeling in a handcrafted candle inspired by the warmth of your favorite café. With rich coffee-inspired notes and creamy visual artistry, it creates an inviting ambience perfect for slow mornings, focused afternoons, and peaceful evenings.",
      "Whether placed on your work desk, coffee corner, or bedside table, Coffee Latte transforms your space into a sanctuary of comfort and quiet luxury.",
      "Because sometimes, the richest moments begin with a little warmth.",
    ],
    images: [coffeeLatteImage],
    features: [
      { top: "220 ML", label: "Glass Jar" },
      { top: "Handcrafted", label: "Artisan Wax" },
      { top: "Café", label: "Inspired Notes" },
      { top: "Hand-Poured", label: "in Bangladesh" },
    ],
    scentJourney: [
      { label: "Top Note", notes: "Freshly Ground Espresso" },
      { label: "Heart Note", notes: "Steamed Milk, Cocoa" },
      { label: "Base Note", notes: "Vanilla Cream, Soft Caramel" },
      { label: "Emotion", notes: "Warmth, Focus, Comfort" },
      { label: "Memory", notes: "A quiet café, first cup of the morning" },
    ],
    highlights: [
      "Handcrafted coffee-inspired candle",
      "Rich café-inspired fragrance",
      "Beautiful artisan wax design",
      "Creates a warm and cozy atmosphere",
      "Premium fragrance blend",
      "Perfect for home décor and everyday rituals",
      "Long, clean burn",
      "An elegant gift for coffee lovers",
    ],
    fragranceMood:
      "A comforting blend inspired by freshly brewed coffee and creamy latte notes, designed to create a warm, relaxing, café-like atmosphere.",
    specs: [
      { label: "Brand", value: "Enkindle" },
      { label: "Product", value: "Coffee Latte Candle" },
      { label: "Collection", value: "Artisan Dessert Candle" },
      { label: "Container", value: "Premium Glass Jar" },
      { label: "Handcrafted", value: "Yes" },
      { label: "Price", value: "৳750" },
    ],
    perfectFor: [
      "Coffee lovers",
      "Reading corners",
      "Home office desks",
      "Cozy mornings",
      "Café-inspired interiors",
      "Living room décor",
      "Housewarming gifts",
      "Everyday self-care rituals",
    ],
    seoTitle: "Enkindle Coffee Latte Candle | Luxury Handcrafted Coffee Candle",
    seoDescription:
      "Experience the comforting aroma of the Enkindle Coffee Latte Candle. A handcrafted luxury candle inspired by freshly brewed coffee, designed to create a warm, cozy atmosphere for everyday rituals and thoughtful gifting.",
    seoKeywords:
      "Coffee Latte Candle, Coffee Candle Bangladesh, Coffee Scented Candle, Handmade Candle Bangladesh, Dessert Candle, Luxury Candle Bangladesh, Artisan Candle, Home Fragrance Candle, Coffee Lover Gift, Decorative Candle, Premium Coffee Candle, Enkindle Coffee Latte, Café Inspired Candle, Luxury Home Décor Candle",
  },
  "fishbowl-candle": {
    slug: "fishbowl-candle",
    name: "Enkindle Fishbowl Candle",
    tagline: "Luxury Floral Artisan Candle | 220 ML",
    category: "Artisan Floral Collection",
    priceBDT: 1000,
    fragrance: "Soft Florals · Warm Petals · Quiet Elegance",
    description: "Beauty has a way of slowing time.",
    descriptionExtra: [
      "The Enkindle Fishbowl Candle is handcrafted to celebrate the quiet elegance of blooming florals captured inside a timeless glass vessel. Every candle is thoughtfully designed to bring warmth, artistry, and serenity into your space—turning everyday moments into meaningful rituals.",
      "Whether placed on a coffee table, bedside, dining space, or gifted to someone special, its sculpted floral details and soft glow create an atmosphere that feels calm, welcoming, and beautifully intentional.",
      "More than décor. More than fragrance.",
      "A handcrafted ritual of beauty.",
    ],
    images: [fishbowlImage],
    features: [
      { top: "220 ML", label: "Fishbowl Glass" },
      { top: "Handcrafted", label: "Floral Wax" },
      { top: "Artisan", label: "Floral Collection" },
      { top: "Hand-Poured", label: "in Bangladesh" },
    ],
    scentJourney: [
      { label: "Top Note", notes: "Fresh Petals, Soft Rose" },
      { label: "Heart Note", notes: "Peony, Jasmine" },
      { label: "Base Note", notes: "Warm Musk, Soft Powder" },
      { label: "Emotion", notes: "Calm, Elegance, Warmth" },
      { label: "Memory", notes: "A bloom-filled room, late afternoon light" },
    ],
    highlights: [
      "Premium 220 ML artisan candle",
      "Elegant fishbowl-inspired glass vessel",
      "Intricately handcrafted floral wax design",
      "Creates a warm and inviting ambience",
      "Premium fragrance blend",
      "Beautiful statement piece for home décor",
      "Long, clean burn",
      "Perfect for gifting and special occasions",
    ],
    fragranceMood:
      "A soft floral atmosphere crafted to bring warmth, comfort, and quiet elegance into every room.",
    specs: [
      { label: "Brand", value: "Enkindle" },
      { label: "Product", value: "Fishbowl Candle" },
      { label: "Capacity", value: "220 ML" },
      { label: "Container", value: "Premium Fishbowl Glass" },
      { label: "Collection", value: "Artisan Floral Collection" },
      { label: "Handcrafted", value: "Yes" },
      { label: "Price", value: "৳1,000" },
    ],
    perfectFor: [
      "Living room décor",
      "Bedroom styling",
      "Coffee table centrepiece",
      "Wedding gifts",
      "Housewarming gifts",
      "Birthday gifts",
      "Luxury home styling",
      "Everyday self-care rituals",
    ],
    seoTitle: "Enkindle Fishbowl Candle | Handcrafted Luxury Floral Candle | 220 ML",
    seoDescription:
      "Discover the Enkindle Fishbowl Candle, a handcrafted 220 ML luxury floral candle designed to bring elegance, warmth, and premium home fragrance to your everyday rituals and décor.",
    seoKeywords:
      "Fishbowl Candle Bangladesh, Luxury Floral Candle, Artisan Candle Bangladesh, Decorative Candle, Handmade Candle Bangladesh, Premium Candle Gift, Glass Bowl Candle, Home Décor Candle, Luxury Home Fragrance, Floral Candle, Enkindle Fishbowl Candle, Premium Scented Candle, Luxury Gift Bangladesh, Handcrafted Floral Candle",
  },
  "rose-round-candle": {
    slug: "rose-round-candle",
    name: "Enkindle Rose Round Candle",
    tagline: "Luxury Floral Artisan Candle | 220 ML",
    category: "Artisan Floral Collection",
    priceBDT: 1500,
    fragrance: "Red Rose · Soft Petals · Warm Musk",
    description: "Some flowers bloom for a season.",
    descriptionExtra: [
      "Others become memories that stay with us forever.",
      "The Enkindle Rose Round Candle is a celebration of timeless romance and handcrafted artistry. Featuring an exquisitely sculpted rose nestled inside a premium glass vessel, this candle transforms any room into a sanctuary of warmth, elegance, and quiet beauty.",
      "Every detail is carefully handcrafted to evoke the feeling of receiving a single perfect rose—thoughtful, intimate, and unforgettable. Whether you're creating a peaceful evening ritual or gifting someone special, the Rose Round Candle brings together luxurious fragrance, artistic craftsmanship, and emotional ambience in one extraordinary piece.",
      "Light the flame, and let every evening bloom beautifully.",
    ],
    images: [roseRoundImage],
    features: [
      { top: "220 ML", label: "Glass Vessel" },
      { top: "Handcrafted", label: "Sculpted Rose" },
      { top: "Artisan", label: "Floral Collection" },
      { top: "Hand-Poured", label: "in Bangladesh" },
    ],
    scentJourney: [
      { label: "Top Note", notes: "Fresh Rose Petals" },
      { label: "Heart Note", notes: "Peony, Soft Jasmine" },
      { label: "Base Note", notes: "Warm Musk, Powdered Amber" },
      { label: "Emotion", notes: "Romance, Calm, Sophistication" },
      { label: "Memory", notes: "A single perfect rose, given quietly" },
    ],
    highlights: [
      "Premium 220 ML luxury artisan candle",
      "Handcrafted sculpted rose centerpiece",
      "Elegant premium glass vessel",
      "Creates a romantic and calming atmosphere",
      "Premium fragrance blend",
      "Long, clean burn",
      "A beautiful statement décor piece",
      "Perfect for luxury gifting and special occasions",
    ],
    fragranceMood:
      "A graceful floral atmosphere designed to fill your space with warmth, romance, and quiet sophistication.",
    specs: [
      { label: "Brand", value: "Enkindle" },
      { label: "Product", value: "Rose Round Candle" },
      { label: "Capacity", value: "220 ML" },
      { label: "Container", value: "Premium Glass Vessel" },
      { label: "Collection", value: "Artisan Floral Collection" },
      { label: "Handcrafted", value: "Yes" },
      { label: "Price", value: "৳1,500" },
    ],
    perfectFor: [
      "Romantic evenings",
      "Bedroom décor",
      "Living room styling",
      "Anniversary gifts",
      "Wedding gifts",
      "Valentine's Day gifts",
      "Luxury home décor",
      "Everyday self-care rituals",
    ],
    seoTitle: "Enkindle Rose Round Candle | Handcrafted Luxury Floral Candle | 220 ML",
    seoDescription:
      "Experience the elegance of the Enkindle Rose Round Candle, a handcrafted 220 ML luxury floral candle featuring a sculpted rose design, premium fragrance, and timeless décor for romantic evenings and meaningful gifting.",
    seoKeywords:
      "Rose Round Candle, Rose Candle Bangladesh, Luxury Floral Candle, Handcrafted Candle Bangladesh, Decorative Rose Candle, Premium Scented Candle, Romantic Candle Gift, Luxury Home Décor Candle, Glass Candle Bangladesh, Floral Artisan Candle, Enkindle Rose Round Candle, Luxury Gift Bangladesh, Romantic Home Fragrance, Premium Floral Candle",
  },
  "matcha-latte-candle": {
    slug: "matcha-latte-candle",
    name: "Enkindle Matcha Latte Candle",
    tagline: "Artisan Dessert Candle | 220 ML",
    category: "Artisan Dessert Collection",
    priceBDT: 750,
    fragrance: "Matcha Green Tea · Steamed Milk · Creamy Vanilla",
    description: "Peace often begins with the simplest rituals.",
    descriptionExtra: [
      "A warm cup in your hands. A quiet corner. A moment that belongs only to you.",
      "Inspired by the calming essence of a freshly prepared matcha latte, the Enkindle Matcha Latte Candle transforms everyday spaces into peaceful sanctuaries. Handcrafted with premium wax and artistic detailing, it blends modern elegance with soothing ambience, creating an experience that feels both refreshing and comforting.",
      "Whether you're reading, journaling, working, or simply slowing down after a long day, Matcha Latte fills your surroundings with quiet warmth and mindful comfort.",
      "Because the most beautiful rituals are the ones that help you return to yourself.",
    ],
    images: [matchaLatteImage],
    features: [
      { top: "220 ML", label: "Glass Vessel" },
      { top: "Handcrafted", label: "Dessert Candle" },
      { top: "Artisan", label: "Dessert Collection" },
      { top: "Hand-Poured", label: "in Bangladesh" },
    ],
    scentJourney: [
      { label: "Top Note", notes: "Fresh Matcha, Green Tea Leaf" },
      { label: "Heart Note", notes: "Steamed Milk, Soft Jasmine" },
      { label: "Base Note", notes: "Creamy Vanilla, Light Sugar" },
      { label: "Emotion", notes: "Calm, Clarity, Comfort" },
      { label: "Memory", notes: "A slow morning cup, quiet daylight" },
    ],
    highlights: [
      "Premium 220 ML artisan candle",
      "Inspired by the calming essence of matcha latte",
      "Handcrafted dessert-style design",
      "Elegant glass vessel with artistic detailing",
      "Creates a fresh, peaceful atmosphere",
      "Long, clean burn",
      "Perfect for modern home décor",
      "A thoughtful luxury gift for every occasion",
    ],
    fragranceMood:
      "A fresh, creamy, and soothing atmosphere inspired by the quiet comfort of a perfectly crafted matcha latte.",
    specs: [
      { label: "Brand", value: "Enkindle" },
      { label: "Product", value: "Matcha Latte Candle" },
      { label: "Capacity", value: "220 ML" },
      { label: "Collection", value: "Artisan Dessert Collection" },
      { label: "Container", value: "Premium Glass Vessel" },
      { label: "Handcrafted", value: "Yes" },
      { label: "Price", value: "৳750" },
    ],
    perfectFor: [
      "Morning rituals",
      "Reading corners",
      "Workspaces",
      "Coffee & tea lovers",
      "Bedroom décor",
      "Living room styling",
      "Housewarming gifts",
      "Everyday self-care rituals",
    ],
    seoTitle: "Enkindle Matcha Latte Candle | Handcrafted Artisan Candle | 220 ML",
    seoDescription:
      "Experience the calming elegance of the Enkindle Matcha Latte Candle. A handcrafted 220 ML artisan candle inspired by the soothing comfort of matcha, designed for mindful rituals, premium home décor, and thoughtful gifting.",
    seoKeywords:
      "Matcha Latte Candle, Matcha Candle Bangladesh, Matcha Scented Candle, Dessert Candle Bangladesh, Handmade Candle Bangladesh, Artisan Candle, Luxury Candle Bangladesh, Green Tea Candle, Premium Home Fragrance, Enkindle Matcha Latte Candle, Decorative Candle, Glass Candle, Self Care Candle, Luxury Gift Candle",
  },
  "imperial-velvet-candle": {
    slug: "imperial-velvet-candle",
    name: "Enkindle Imperial Velvet Candle",
    tagline: "Luxury Perfume Candle | 220 ML",
    category: "Signature Luxury Collection",
    priceBDT: 2000,
    fragrance: "Velvet Musk · Warm Amber · Soft Spice",
    description: "Luxury is often felt before it's seen.",
    descriptionExtra: [
      "The Enkindle Imperial Velvet Candle is crafted for evenings that deserve elegance, warmth, and quiet indulgence. Inspired by the richness of velvet and the timeless beauty of refined interiors, this handcrafted candle transforms your space into a sanctuary of sophistication.",
      "Housed in a premium glass vessel and infused with an exquisite perfume blend, Imperial Velvet fills your room with a rich, lingering fragrance while its gentle flame creates an atmosphere of comfort and stillness.",
      "Whether you're unwinding after a long day, entertaining guests, or embracing a quiet evening alone, this candle turns ordinary moments into unforgettable rituals.",
      "Because true luxury isn't loud—it's deeply felt.",
    ],
    images: [imperialVelvetImage],
    features: [
      { top: "220 ML", label: "Luxury Vessel" },
      { top: "Perfume", label: "Fragrance Blend" },
      { top: "Premium", label: "Glass Vessel" },
      { top: "Hand-Poured", label: "in Bangladesh" },
    ],
    scentJourney: [
      { label: "Top Note", notes: "Soft Spice, Bergamot" },
      { label: "Heart Note", notes: "Velvet Musk, Warm Amber" },
      { label: "Base Note", notes: "Sandalwood, Vanilla Resin" },
      { label: "Emotion", notes: "Elegance, Comfort, Sophistication" },
      { label: "Memory", notes: "Velvet drapes, candlelit evenings, quiet luxury" },
    ],
    highlights: [
      "Premium 220 ML luxury perfume candle",
      "Rich, long-lasting signature fragrance",
      "Elegant handcrafted design",
      "Creates a warm, sophisticated atmosphere",
      "Premium glass vessel with timeless aesthetics",
      "Clean, even burn",
      "Perfect for luxury home décor",
      "An exceptional gift for every special occasion",
    ],
    fragranceMood:
      "A rich, velvety fragrance that wraps your surroundings in warmth, elegance, and timeless sophistication.",
    specs: [
      { label: "Brand", value: "Enkindle" },
      { label: "Product", value: "Imperial Velvet Candle" },
      { label: "Capacity", value: "220 ML" },
      { label: "Collection", value: "Signature Luxury Collection" },
      { label: "Container", value: "Premium Glass Vessel" },
      { label: "Handcrafted", value: "Yes" },
      { label: "Price", value: "৳2,000" },
    ],
    perfectFor: [
      "Evening rituals",
      "Luxury living spaces",
      "Bedroom ambience",
      "Fine dining settings",
      "Hotel-inspired interiors",
      "Housewarming gifts",
      "Anniversary gifts",
      "Premium self-care moments",
    ],
    seoTitle: "Enkindle Imperial Velvet Candle | Luxury Perfume Candle | 220 ML",
    seoDescription:
      "Experience timeless elegance with the Enkindle Imperial Velvet Candle. A handcrafted 220 ML luxury perfume candle designed to create a rich, sophisticated atmosphere with long-lasting fragrance and premium craftsmanship.",
    seoKeywords:
      "Imperial Velvet Candle, Luxury Perfume Candle Bangladesh, Premium Scented Candle, Luxury Candle Bangladesh, Handcrafted Candle Bangladesh, Home Fragrance Candle, Decorative Candle, Premium Glass Candle, Luxury Home Décor Candle, Enkindle Imperial Velvet, Signature Candle, Long Lasting Fragrance Candle, Luxury Gift Candle, Premium Artisan Candle",
  },
};
