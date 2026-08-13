import { createClient } from '@supabase/supabase-client';

const supabaseUrl = process.env.VITE_SUPABASE_URL;
const supabaseKey = process.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error("Missing Supabase env vars");
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

// Product details extracted from src/data/products.ts
const productDetails = {
  "mosquito-repellent-perfume-candle": {
    slug: "mosquito-repellent-perfume-candle",
    name: "Enkindle Mosquito Repellent Perfume Candle",
    tagline: "For the Undisturbed Evening",
    category: "Luxury Candles",
    priceBDT: 1500,
    fragrance: "Citronella · Lemongrass · Cedar",
    description: "When the evening calls for calm, the last thing you want is the distraction of mosquitoes.",
    images: ["/src/assets/mosquito-candle.png"],
    features: [
      { top: "220 ML", label: "Luxury Vessel" },
      { top: "Natural", label: "Wooden Wick" },
      { top: "Double-Wall", label: "Glass Jar" },
      { top: "Hand-Poured", label: "in Bangladesh" }
    ],
    scentJourney: [
      { label: "Top Note", notes: "Citronella, Lemongrass, Lemon Peel" },
      { label: "Heart Note", notes: "Geranium, Clove, Eucalyptus" },
      { label: "Base Note", notes: "Cedarwood, Vetiver, Soft Amber" },
      { label: "Emotion", notes: "Calm, Protection, Ease" },
      { label: "Memory", notes: "Open windows, monsoon nights, still air" }
    ],
    specs: [
      { label: "Brand", value: "Enkindle" },
      { label: "Product", value: "Mosquito Repellent Perfume Candle" },
      { label: "Capacity", value: "220 ML" },
      { label: "Wick", value: "Natural Wooden Wick" },
      { label: "Container", value: "Premium Double-Wall Glass" },
      { label: "Price", value: "৳1,500" }
    ],
    perfectFor: ["Evening relaxation", "Reading rituals", "Balcony nights", "Bedroom ambience", "Dining settings", "Outdoor gatherings", "Café tables", "Luxury home décor"]
  },
  "sleep-bliss-perfume-candle": {
    slug: "sleep-bliss-perfume-candle",
    name: "Enkindle Sleep Bliss Perfume Candle",
    tagline: "For the Quiet Return",
    category: "Luxury Candles",
    priceBDT: 1000,
    fragrance: "Lavender · Soft Musk · Warm Vanilla",
    description: "Some nights ask for silence. Others ask for a gentle invitation to let go.",
    images: ["/src/assets/sleep-bliss-candle.png"],
    features: [
      { top: "220 ML", label: "Luxury Vessel" },
      { top: "Natural", label: "Wooden Wick" },
      { top: "Clean & Even", label: "Long Burn" },
      { top: "Hand-Poured", label: "in Bangladesh" }
    ],
    scentJourney: [
      { label: "Top Note", notes: "Lavender, Bergamot" },
      { label: "Heart Note", notes: "Chamomile, Soft Florals" },
      { label: "Base Note", notes: "Warm Vanilla, Soft Musk" },
      { label: "Emotion", notes: "Calm, Rest, Surrender" },
      { label: "Memory", notes: "Dim lamps, cool sheets, slow breathing" }
    ],
    specs: [
      { label: "Brand", value: "Enkindle" },
      { label: "Product", value: "Sleep Bliss Perfume Candle" },
      { label: "Capacity", value: "220 ML" },
      { label: "Wick", value: "Natural Wooden Wick" },
      { label: "Container", value: "Premium Glass Jar" },
      { label: "Burn", value: "Clean & Even" },
      { label: "Price", value: "৳1,000" }
    ],
    perfectFor: ["Bedtime rituals", "Evening relaxation", "Reading sessions", "Meditation", "Journaling", "Self-care nights", "Bedroom ambience", "Luxury gifting"]
  },
  "lavender-latte-candle": {
    slug: "lavender-latte-candle",
    name: "Enkindle Lavender Latte",
    tagline: "220 ml Handcrafted Dessert Candle",
    category: "Artisan Dessert Candle",
    priceBDT: 750,
    fragrance: "Lavender · Creamy Vanilla · Warm Milk",
    description: "Comfort isn't always a place.",
    images: ["/src/assets/lavender-latte-candle.png"],
    features: [
      { top: "220 ML", label: "Glass Mug" },
      { top: "Handcrafted", label: "Dessert Candle" },
      { top: "Floral", label: "Decorative Finish" },
      { top: "Hand-Poured", label: "in Bangladesh" }
    ],
    scentJourney: [
      { label: "Top Note", notes: "Lavender, Soft Bergamot" },
      { label: "Heart Note", notes: "Steamed Milk, Delicate Florals" },
      { label: "Base Note", notes: "Creamy Vanilla, Soft Sugar" },
      { label: "Emotion", notes: "Comfort, Calm, Stillness" },
      { label: "Memory", notes: "A quiet café, a slow afternoon cup" }
    ],
    specs: [
      { label: "Brand", value: "Enkindle" },
      { label: "Product", value: "Lavender Latte Candle" },
      { label: "Collection", value: "Artisan Dessert Candle" },
      { label: "Container", value: "Premium Glass Mug" },
      { label: "Handcrafted", value: "Yes" },
      { label: "Price", value: "৳750" }
    ],
    perfectFor: ["Coffee corners", "Reading rituals", "Work desk styling", "Bedroom décor", "Cozy cafés", "Housewarming gifts", "Self-care evenings", "Luxury gifting"]
  },
  "coffee-latte-candle": {
    slug: "coffee-latte-candle",
    name: "Enkindle Coffee Latte",
    tagline: "220 ML Handcrafted Coffee-Inspired Perfume Candle",
    category: "Artisan Dessert Candle",
    priceBDT: 750,
    fragrance: "Espresso · Steamed Milk · Vanilla Cream",
    description: "There's something timeless about the aroma of freshly brewed coffee.",
    images: ["/src/assets/coffee-latte-candle.png"],
    features: [
      { top: "220 ML", label: "Glass Jar" },
      { top: "Handcrafted", label: "Artisan Wax" },
      { top: "Café", label: "Inspired Notes" },
      { top: "Hand-Poured", label: "in Bangladesh" }
    ],
    scentJourney: [
      { label: "Top Note", notes: "Freshly Ground Espresso" },
      { label: "Heart Note", notes: "Steamed Milk, Cocoa" },
      { label: "Base Note", notes: "Vanilla Cream, Soft Caramel" },
      { label: "Emotion", notes: "Warmth, Focus, Comfort" },
      { label: "Memory", notes: "A quiet café, first cup of the morning" }
    ],
    specs: [
      { label: "Brand", value: "Enkindle" },
      { label: "Product", value: "Coffee Latte Candle" },
      { label: "Collection", value: "Artisan Dessert Candle" },
      { label: "Container", value: "Premium Glass Jar" },
      { label: "Handcrafted", value: "Yes" },
      { label: "Price", value: "৳750" }
    ],
    perfectFor: ["Coffee lovers", "Reading corners", "Home office desks", "Cozy mornings", "Café-inspired interiors", "Living room décor", "Housewarming gifts", "Everyday self-care rituals"]
  },
  "fishbowl-candle": {
    slug: "fishbowl-candle",
    name: "Enkindle Fishbowl Candle",
    tagline: "Luxury Floral Artisan Candle | 220 ML",
    category: "Artisan Floral Collection",
    priceBDT: 1000,
    fragrance: "Soft Florals · Warm Petals · Quiet Elegance",
    description: "Beauty has a way of slowing time.",
    images: ["/src/assets/fishbowl-candle.png"],
    features: [
      { top: "220 ML", label: "Fishbowl Glass" },
      { top: "Handcrafted", label: "Floral Wax" },
      { top: "Artisan", label: "Floral Collection" },
      { top: "Hand-Poured", label: "in Bangladesh" }
    ],
    scentJourney: [
      { label: "Top Note", notes: "Fresh Petals, Soft Rose" },
      { label: "Heart Note", notes: "Peony, Jasmine" },
      { label: "Base Note", notes: "Warm Musk, Soft Powder" },
      { label: "Emotion", notes: "Calm, Elegance, Warmth" },
      { label: "Memory", notes: "A bloom-filled room, late afternoon light" }
    ],
    specs: [
      { label: "Brand", value: "Enkindle" },
      { label: "Product", value: "Fishbowl Candle" },
      { label: "Capacity", value: "220 ML" },
      { label: "Container", value: "Premium Fishbowl Glass" },
      { label: "Collection", value: "Artisan Floral Collection" },
      { label: "Handcrafted", value: "Yes" },
      { label: "Price", value: "৳1,000" }
    ],
    perfectFor: ["Living room décor", "Bedroom styling", "Coffee table centrepiece", "Wedding gifts", "Housewarming gifts", "Birthday gifts", "Luxury home styling", "Everyday self-care rituals"]
  },
  "rose-round-candle": {
    slug: "rose-round-candle",
    name: "Enkindle Rose Round Candle",
    tagline: "Luxury Floral Artisan Candle | 220 ML",
    category: "Artisan Floral Collection",
    priceBDT: 1500,
    fragrance: "Red Rose · Soft Petals · Warm Musk",
    description: "Some flowers bloom for a season.",
    images: ["/src/assets/rose-round-candle.jpg"],
    features: [
      { top: "220 ML", label: "Glass Vessel" },
      { top: "Handcrafted", label: "Sculpted Rose" },
      { top: "Artisan", label: "Floral Collection" },
      { top: "Hand-Poured", label: "in Bangladesh" }
    ],
    scentJourney: [
      { label: "Top Note", notes: "Fresh Rose Petals" },
      { label: "Heart Note", notes: "Peony, Soft Jasmine" },
      { label: "Base Note", notes: "Warm Musk, Powdered Amber" },
      { label: "Emotion", notes: "Romance, Calm, Sophistication" },
      { label: "Memory", notes: "A single perfect rose, given quietly" }
    ],
    specs: [
      { label: "Brand", value: "Enkindle" },
      { label: "Product", value: "Rose Round Candle" },
      { label: "Capacity", value: "220 ML" },
      { label: "Container", value: "Premium Glass Vessel" },
      { label: "Collection", value: "Artisan Floral Collection" },
      { label: "Handcrafted", value: "Yes" },
      { label: "Price", value: "৳1,500" }
    ],
    perfectFor: ["Romantic evenings", "Bedroom décor", "Living room styling", "Anniversary gifts", "Wedding gifts", "Valentine's Day gifts", "Luxury home décor", "Everyday self-care rituals"]
  },
  "matcha-latte-candle": {
    slug: "matcha-latte-candle",
    name: "Enkindle Matcha Latte Candle",
    tagline: "Artisan Dessert Candle | 220 ML",
    category: "Artisan Dessert Collection",
    priceBDT: 750,
    fragrance: "Matcha Green Tea · Steamed Milk · Creamy Vanilla",
    description: "Peace often begins with the simplest rituals.",
    images: ["/src/assets/matcha-latte-candle.png"],
    features: [
      { top: "220 ML", label: "Glass Vessel" },
      { top: "Handcrafted", label: "Dessert Candle" },
      { top: "Artisan", label: "Dessert Collection" },
      { top: "Hand-Poured", label: "in Bangladesh" }
    ],
    scentJourney: [
      { label: "Top Note", notes: "Fresh Matcha, Green Tea Leaf" },
      { label: "Heart Note", notes: "Steamed Milk, Soft Jasmine" },
      { label: "Base Note", notes: "Creamy Vanilla, Light Sugar" },
      { label: "Emotion", notes: "Calm, Clarity, Comfort" },
      { label: "Memory", notes: "A slow morning cup, quiet daylight" }
    ],
    specs: [
      { label: "Brand", value: "Enkindle" },
      { label: "Product", value: "Matcha Latte Candle" },
      { label: "Capacity", value: "220 ML" },
      { label: "Collection", value: "Artisan Dessert Collection" },
      { label: "Container", value: "Premium Glass Vessel" },
      { label: "Handcrafted", value: "Yes" },
      { label: "Price", value: "৳750" }
    ],
    perfectFor: ["Morning rituals", "Reading corners", "Workspaces", "Coffee & tea lovers", "Bedroom décor", "Living room styling", "Housewarming gifts", "Everyday self-care rituals"]
  },
  "imperial-velvet-candle": {
    slug: "imperial-velvet-candle",
    name: "Enkindle Imperial Velvet Candle",
    tagline: "Luxury Perfume Candle | 220 ML",
    category: "Signature Luxury Collection",
    priceBDT: 2000,
    fragrance: "Velvet Musk · Warm Amber · Soft Spice",
    description: "Luxury is often felt before it's seen.",
    images: ["/src/assets/imperial-velvet-candle.png"],
    features: [
      { top: "220 ML", label: "Luxury Vessel" },
      { top: "Perfume", label: "Fragrance Blend" },
      { top: "Premium", label: "Glass Vessel" },
      { top: "Hand-Poured", label: "in Bangladesh" }
    ],
    scentJourney: [
      { label: "Top Note", notes: "Soft Spice, Bergamot" },
      { label: "Heart Note", notes: "Velvet Musk, Warm Amber" },
      { label: "Base Note", notes: "Sandalwood, Vanilla Resin" },
      { label: "Emotion", notes: "Elegance, Comfort, Sophistication" },
      { label: "Memory", notes: "Velvet drapes, candlelit evenings, quiet luxury" }
    ],
    specs: [
      { label: "Brand", value: "Enkindle" },
      { label: "Product", value: "Imperial Velvet Candle" },
      { label: "Capacity", value: "220 ML" },
      { label: "Collection", value: "Signature Luxury Collection" },
      { label: "Container", value: "Premium Glass Vessel" },
      { label: "Handcrafted", value: "Yes" },
      { label: "Price", value: "৳2,000" }
    ],
    perfectFor: ["Evening rituals", "Luxury living spaces", "Bedroom ambience", "Fine dining settings", "Hotel-inspired interiors", "Housewarming gifts", "Anniversary gifts", "Premium self-care moments"]
  }
};

const flavorList = [
  { name: "Social Bride", notes: "𝑩𝒖𝒍𝒈𝒂𝒓𝒊𝒂𝒏 𝑹𝒐𝒔𝒆 • 𝑳𝒊𝒍𝒍𝒚 • 𝑺𝒂𝒏𝒅𝒂𝒍𝒘𝒐𝒐𝒅" },
  { name: "Pearl Bloom", notes: "𝑪𝒉𝒆𝒓𝒓𝒚 𝑩𝒍𝒐𝒔𝒔𝒐𝒎𝒔 • 𝑷𝒆𝒐𝒏𝒚 • 𝑴𝒂𝒈𝒏𝒐𝒍𝒊𝒂 • 𝑵𝒆𝒓𝒐𝒍𝒊 • 𝑽𝒂𝒏𝒊𝒍𝒍𝒂" },
  { name: "Purple Sky", notes: "𝑳𝒂𝒗𝒆𝒏𝒅𝒆𝒓 • 𝑱𝒂𝒔𝒎𝒊𝒏" },
  { name: "Sun Club", notes: "𝑷𝒊𝒏𝒆𝒂𝒑𝒑𝒍𝒆 • 𝑶𝒓𝒂𝒏𝒈𝒆 • 𝑨𝒑𝒑𝒍𝒆" },
  { name: "Noir Cuir", notes: "𝑹𝒐𝒂𝒔𝒕𝒆𝒅 𝑪𝒐𝒇𝒇𝒆𝒆 • 𝑳𝒆𝒂𝒕𝒉𝒆𝒓 • 𝑪𝒉𝒐𝒄𝒐𝒍𝒂𝒕𝒆" },
  { name: "By the Sea", notes: "𝑭𝒓𝒆𝒔𝒉 𝑶𝒄𝒆𝒂𝒏 𝑬𝒖𝒄𝒂𝒍𝒚𝒑𝒕𝒖𝒔 𝑮𝒓𝒆𝒆𝒏 𝑻𝒆𝒂 𝑪𝒉𝒂𝒎𝒐𝒎𝒊𝒍𝒆" }
];

async function migrate() {
  console.log("Starting migration...");

  // 1. Migrate Categories
  const categories = [...new Set(Object.values(productDetails).map(p => p.category))];
  for (const catName of categories) {
    await supabase.from('categories').upsert({ name: catName }, { onConflict: 'name' });
  }

  // 2. Migrate Collections
  const collections = [...new Set(Object.values(productDetails).flatMap(p => {
    const collSpec = p.specs?.find(s => s.label === 'Collection')?.value;
    return collSpec ? [collSpec] : [];
  }))];
  for (const collName of collections) {
    await supabase.from('collections').upsert({ name: collName }, { onConflict: 'name' });
  }

  // 3. Get Category and Collection IDs
  const { data: catData } = await supabase.from('categories').select('id, name');
  const { data: collData } = await supabase.from('collections').select('id, name');
  const catMap = Object.fromEntries(catData?.map(c => [c.name, c.id]) || []);
  const collMap = Object.fromEntries(collData?.map(c => [c.name, c.id]) || []);

  // 4. Migrate Products
  for (const [slug, p] of Object.entries(productDetails)) {
    console.log(`Migrating: ${p.name}`);
    const collSpec = p.specs?.find(s => s.label === 'Collection')?.value;
    const { data: product } = await supabase.from('products').upsert({
      name: p.name,
      slug: p.slug,
      tagline: p.tagline,
      description: p.description,
      price_bdt: p.priceBDT,
      fragrance: p.fragrance,
      category_id: catMap[p.category],
      collection_id: collSpec ? collMap[collSpec] : null,
      is_published: true,
      status: 'Active'
    }, { onConflict: 'slug' }).select().single();

    if (product) {
      const productId = product.id;
      // Images
      for (let i = 0; i < p.images.length; i++) {
        await supabase.from('product_images').upsert({
          product_id: productId,
          image_url: p.images[i],
          is_primary: i === 0,
          sort_order: i
        }, { onConflict: 'product_id, image_url' });
      }
      // Features
      await supabase.from('product_features').delete().eq('product_id', productId);
      for (let i = 0; i < p.features.length; i++) {
        await supabase.from('product_features').insert({
          product_id: productId,
          top_label: p.features[i].top,
          sub_label: p.features[i].label,
          sort_order: i
        });
      }
      // Scent Journey
      await supabase.from('product_scent_journey').delete().eq('product_id', productId);
      for (let i = 0; i < p.scentJourney.length; i++) {
        await supabase.from('product_scent_journey').insert({
          product_id: productId,
          label: p.scentJourney[i].label,
          notes: p.scentJourney[i].notes,
          sort_order: i
        });
      }
      // Specs
      await supabase.from('product_specs').delete().eq('product_id', productId);
      for (let i = 0; i < p.specs.length; i++) {
        await supabase.from('product_specs').insert({
          product_id: productId,
          label: p.specs[i].label,
          value: p.specs[i].value,
          sort_order: i
        });
      }
      // Perfect For
      await supabase.from('product_perfect_for').delete().eq('product_id', productId);
      for (let i = 0; i < p.perfectFor.length; i++) {
        await supabase.from('product_perfect_for').insert({
          product_id: productId,
          benefit: p.perfectFor[i],
          sort_order: i
        });
      }
    }
  }

  // 5. Flavor List
  for (let i = 0; i < flavorList.length; i++) {
    await supabase.from('flavor_list').upsert({
      name: flavorList[i].name,
      notes: flavorList[i].notes,
      sort_order: i
    }, { onConflict: 'name' });
  }

  console.log("Migration complete!");
}

migrate();
