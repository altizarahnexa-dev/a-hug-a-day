import { supabase } from "../src/integrations/supabase/client";

// Mapping of slugs to their image assets (as strings)
const productsToMigrate = [
  {
    slug: "mosquito-repellent-perfume-candle",
    name: "Enkindle Mosquito Repellent Perfume Candle",
    tagline: "For the Undisturbed Evening",
    category: "Luxury Candles",
    priceBDT: 1500,
    fragrance: "Citronella · Lemongrass · Cedar",
    description: "When the evening calls for calm, the last thing you want is the distraction of mosquitoes. Enkindle Mosquito Repellent Perfume Candle transforms protection into a luxurious evening ritual. Crafted in a premium 220 ML glass vessel with a natural wooden wick.",
    images: ["/src/assets/mosquito-candle.png"],
    highlights: ["Premium 220 ML luxury candle", "Helps repel mosquitoes while creating a relaxing atmosphere", "Natural wooden wick with a soothing crackling flame"],
    specs: [{ label: "Capacity", value: "220 ML" }, { label: "Wick", value: "Natural Wooden Wick" }],
    perfectFor: ["Evening relaxation", "Reading rituals", "Balcony nights"]
  },
  {
    slug: "sleep-bliss-perfume-candle",
    name: "Enkindle Sleep Bliss Perfume Candle",
    tagline: "For the Quiet Return",
    category: "Luxury Candles",
    priceBDT: 1000,
    fragrance: "Lavender · Soft Musk · Warm Vanilla",
    description: "Some nights ask for silence. Others ask for a gentle invitation to let go. Enkindle Sleep Bliss Perfume Candle is designed to transform your bedtime into a quiet evening ritual.",
    images: ["/src/assets/sleep-bliss-candle.png"],
    highlights: ["Premium 220 ML luxury perfume candle", "Crafted to create a calm evening atmosphere", "Natural wooden wick with a gentle crackling flame"],
    specs: [{ label: "Capacity", value: "220 ML" }, { label: "Wick", value: "Natural Wooden Wick" }],
    perfectFor: ["Bedtime rituals", "Self-care nights"]
  },
  {
    slug: "lavender-latte-candle",
    name: "Enkindle Lavender Latte",
    tagline: "220 ml Handcrafted Dessert Candle",
    category: "Artisan Dessert Candle",
    priceBDT: 750,
    fragrance: "Lavender · Creamy Vanilla · Warm Milk",
    description: "Enkindle Lavender Latte is inspired by the gentle comfort of a handcrafted lavender latte—soft florals, creamy warmth, and peaceful stillness captured in candle form.",
    images: ["/src/assets/lavender-latte-candle.png"],
    highlights: ["Handcrafted dessert-inspired candle", "Elegant glass mug design", "Beautiful decorative floral finish"],
    specs: [{ label: "Capacity", value: "220 ML" }, { label: "Container", value: "Premium Glass Mug" }],
    perfectFor: ["Coffee corners", "Reading rituals"]
  },
  {
    slug: "coffee-latte-candle",
    name: "Enkindle Coffee Latte",
    tagline: "220 ML Handcrafted Coffee-Inspired Perfume Candle",
    category: "Artisan Dessert Candle",
    priceBDT: 750,
    fragrance: "Espresso · Steamed Milk · Vanilla Cream",
    description: "There's something timeless about the aroma of freshly brewed coffee. It slows the pace of the day, softens the atmosphere, and turns ordinary moments into comforting rituals.",
    images: ["/src/assets/coffee-latte-candle.png"],
    highlights: ["Handcrafted coffee-inspired candle", "Rich café-inspired fragrance", "Beautiful artisan wax design"],
    specs: [{ label: "Capacity", value: "220 ML" }, { label: "Container", value: "Premium Glass Jar" }],
    perfectFor: ["Coffee lovers", "Cozy mornings"]
  },
  {
    slug: "fishbowl-candle",
    name: "Enkindle Fishbowl Candle",
    tagline: "Luxury Floral Artisan Candle | 220 ML",
    category: "Artisan Floral Collection",
    priceBDT: 1000,
    fragrance: "Soft Florals · Warm Petals · Quiet Elegance",
    description: "The Enkindle Fishbowl Candle is handcrafted to celebrate the quiet elegance of blooming florals captured inside a timeless glass vessel.",
    images: ["/src/assets/fishbowl-candle.png"],
    highlights: ["Premium 220 ML artisan candle", "Elegant fishbowl-inspired glass vessel", "Intricately handcrafted floral wax design"],
    specs: [{ label: "Capacity", value: "220 ML" }, { label: "Collection", value: "Artisan Floral Collection" }],
    perfectFor: ["Living room décor", "Coffee table centrepiece"]
  },
  {
    slug: "rose-round-candle",
    name: "Enkindle Rose Round Candle",
    tagline: "Luxury Floral Artisan Candle | 220 ML",
    category: "Artisan Floral Collection",
    priceBDT: 1500,
    fragrance: "Rose · Velvet · Soft Garden",
    description: "The Enkindle Rose Round Candle is a masterpiece of artisan floral craftsmanship.",
    images: ["/src/assets/rose-round-candle.jpg"],
    highlights: ["Premium 220 ML artisan candle", "Handcrafted rose petal wax design"],
    specs: [{ label: "Capacity", value: "220 ML" }],
    perfectFor: ["Luxury gifts", "Table centerpieces"]
  },
  {
    slug: "matcha-latte-candle",
    name: "Enkindle Matcha Latte",
    tagline: "220 ML Handcrafted Matcha-Inspired Perfume Candle",
    category: "Artisan Dessert Candle",
    priceBDT: 750,
    fragrance: "Matcha · Green Tea · Creamy Vanilla",
    description: "Inspired by the tranquility of a matcha ritual.",
    images: ["/src/assets/matcha-latte-candle.png"],
    highlights: ["Matcha green tea fragrance", "Creamy dessert aesthetic"],
    specs: [{ label: "Capacity", value: "220 ML" }],
    perfectFor: ["Morning focus", "Zen spaces"]
  },
  {
    slug: "imperial-velvet-candle",
    name: "Enkindle Imperial Velvet",
    tagline: "Signature Luxury Collection",
    category: "Signature Luxury",
    priceBDT: 2000,
    fragrance: "Oud · Amber · Midnight Spices",
    description: "The pinnacle of our signature collection.",
    images: ["/src/assets/imperial-velvet-candle.png"],
    highlights: ["Signature scent", "Premium Oud notes"],
    specs: [{ label: "Collection", value: "Signature Luxury" }],
    perfectFor: ["Grand entryways", "Evening statements"]
  }
];

async function migrate() {
  console.log("Starting product migration (Standalone)...");

  // 1. Get Categories
  const { data: categories } = await supabase.from("categories").select("*");
  const catMap = categories?.reduce((acc: any, cat: any) => {
    acc[cat.name] = cat.id;
    return acc;
  }, {});

  for (const detail of productsToMigrate) {
    console.log(`Migrating: ${detail.name}`);

    // Create main product entry
    const productData = {
      name: detail.name,
      slug: detail.slug,
      tagline: detail.tagline,
      fragrance: detail.fragrance,
      price_bdt: detail.priceBDT,
      description: detail.description,
      category_id: catMap[detail.category] || null,
      status: 'active',
      is_featured: false,
      is_new_arrival: false,
      is_best_seller: false,
      show_description: true,
      show_scent_journey: true,
      show_ritual_guide: true,
      show_premium_details: true,
      show_editorial_story: true,
      show_flavor_list: true,
      show_why_love_it: true,
      show_specs: true,
      show_perfect_for: true
    };

    const { data: product, error: pError } = await supabase
      .from("products")
      .upsert(productData, { onConflict: 'slug' })
      .select()
      .single();

    if (pError) {
      console.error(`Error migrating ${detail.name}:`, pError);
      continue;
    }

    const productId = product.id;

    // Helper to clear and re-insert
    const sync = async (table: string, items: any[]) => {
      await supabase.from(table).delete().eq("product_id", productId);
      if (items.length > 0) {
        await supabase.from(table).insert(items.map((it, i) => ({ ...it, product_id: productId, sort_order: i })));
      }
    };

    // Images
    const images = detail.images.map((url, i) => ({
      image_url: url,
      image_type: i === 0 ? 'Primary' : 'Gallery',
      is_primary: i === 0,
    }));
    await sync("product_images", images);

    // Highlights
    if (detail.highlights) {
      await sync("product_highlights", detail.highlights.map(h => ({ content: h })));
    }

    // Specs
    if (detail.specs) {
      await sync("product_specs", detail.specs.map(s => ({ label: s.label, value: s.value })));
    }

    // Perfect For
    if (detail.perfectFor) {
      await sync("product_perfect_for", detail.perfectFor.map(p => ({ content: p })));
    }

    console.log(`Successfully migrated: ${detail.name}`);
  }

  console.log("Migration complete.");
}

migrate();
