import { supabase } from "./src/integrations/supabase/client";
import { productDetails, flavorList } from "./src/data/products";

async function seed() {
  console.log("Starting data migration...");

  // 1. Seed global flavor_list if needed (existing table)
  for (const f of flavorList) {
    await supabase.from("flavor_list").upsert({
      id: f.id.toString().padStart(36, '0'), // Fake UUID for now or just let it gen if we use it differently
      name: f.name,
      notes: f.notes,
      sort_order: f.id
    });
  }

  // 2. Iterate products
  for (const [slug, detail] of Object.entries(productDetails)) {
    console.log(`Migrating product: ${detail.name}`);
    
    // Check if product exists
    const { data: existingProduct } = await supabase
      .from("products")
      .select("id")
      .eq("slug", slug)
      .single();

    let productId;
    const productData = {
      name: detail.name,
      slug: slug,
      tagline: detail.tagline,
      price_bdt: detail.priceBDT,
      fragrance: detail.fragrance,
      description: detail.description,
      editorial_story: detail.descriptionExtra ? detail.descriptionExtra.join('\n\n') : null,
      seo_title: detail.seoTitle,
      seo_description: detail.seoDescription,
      seo_keywords: detail.seoKeywords,
      fragrance_mood: detail.fragranceMood,
      status: 'active',
      is_published: true
    };

    if (existingProduct) {
      productId = existingProduct.id;
      await supabase.from("products").update(productData).eq("id", productId);
    } else {
      const { data: newProd } = await supabase.from("products").insert(productData).select().single();
      productId = newProd.id;
    }

    // Clear existing related data to avoid duplicates (safest for seed)
    await supabase.from("product_images").delete().eq("product_id", productId);
    await supabase.from("product_features").delete().eq("product_id", productId);
    await supabase.from("product_scent_journey").delete().eq("product_id", productId);
    await supabase.from("product_highlights").delete().eq("product_id", productId);
    await supabase.from("product_specs").delete().eq("product_id", productId);
    await supabase.from("product_perfect_for").delete().eq("product_id", productId);
    await supabase.from("product_flavors").delete().eq("product_id", productId);

    // Images
    if (detail.images) {
      for (let i = 0; i < detail.images.length; i++) {
        await supabase.from("product_images").insert({
          product_id: productId,
          image_url: detail.images[i],
          sort_order: i,
          is_primary: i === 0,
          image_type: i === 0 ? 'Primary' : 'Gallery'
        });
      }
    }

    // Features (Premium Details)
    if (detail.features) {
      for (let i = 0; i < detail.features.length; i++) {
        await supabase.from("product_features").insert({
          product_id: productId,
          top_label: detail.features[i].top,
          sub_label: detail.features[i].label,
          sort_order: i
        });
      }
    }

    // Scent Journey
    if (detail.scentJourney) {
      for (let i = 0; i < detail.scentJourney.length; i++) {
        await supabase.from("product_scent_journey").insert({
          product_id: productId,
          label: detail.scentJourney[i].label,
          notes: detail.scentJourney[i].notes,
          sort_order: i
        });
      }
    }

    // Highlights (Why You'll Love It)
    if (detail.highlights) {
      for (let i = 0; i < detail.highlights.length; i++) {
        await supabase.from("product_highlights").insert({
          product_id: productId,
          content: detail.highlights[i],
          sort_order: i
        });
      }
    }

    // Specs
    if (detail.specs) {
      for (let i = 0; i < detail.specs.length; i++) {
        await supabase.from("product_specs").insert({
          product_id: productId,
          label: detail.specs[i].label,
          value: detail.specs[i].value,
          sort_order: i
        });
      }
    }

    // Perfect For
    if (detail.perfectFor) {
      for (let i = 0; i < detail.perfectFor.length; i++) {
        await supabase.from("product_perfect_for").insert({
          product_id: productId,
          item: detail.perfectFor[i],
          sort_order: i
        });
      }
    }

    // Default Ritual Steps (User wants them database driven)
    const defaultRituals = [
      { title: "Trim the Wick", description: "Always trim your wick to 1/4\" before each light for a clean, even burn.", icon: "Scissors" },
      { title: "The First Burn", description: "Allow the wax to melt to the edges of the vessel during your first light to prevent tunneling.", icon: "Flame" },
      { title: "Safe Placement", description: "Place on a stable, heat-resistant surface away from drafts and flammable objects.", icon: "Shield" }
    ];
    for (let i = 0; i < defaultRituals.length; i++) {
      await supabase.from("product_rituals").insert({
        product_id: productId,
        title: defaultRituals[i].title,
        description: defaultRituals[i].description,
        icon_name: defaultRituals[i].icon,
        sort_order: i
      });
    }

    // Seed Flavor List into product_flavors for this product if it's "Noir Cuir" or similar
    // Actually, user wants it product-aware, so let's copy global flavors to each for now as a starting point.
    for (let i = 0; i < flavorList.length; i++) {
      await supabase.from("product_flavors").insert({
        product_id: productId,
        name: flavorList[i].name,
        notes: flavorList[i].notes,
        sort_order: i,
        display_number: (i + 1).toString().padStart(2, '0')
      });
    }
  }

  console.log("Migration complete.");
}

seed().catch(console.error);
