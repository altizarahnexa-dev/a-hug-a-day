
import { createClient } from '@supabase/supabase-js';
import { productDetails, flavorList } from '../src/data/products';

// Environment variables are not easily accessible in this sandbox for external scripts
// but we can use the ones injected into the environment if running via ts-node/bun
const supabaseUrl = process.env.VITE_SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error("Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY");
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

async function seed() {
  console.log("Starting data migration...");

  for (const [slug, detail] of Object.entries(productDetails)) {
    console.log(`Migrating product: ${detail.name}`);
    
    const { data: existingProduct } = await supabase
      .from("products")
      .select("id")
      .eq("slug", slug)
      .maybeSingle();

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
      const { data: newProd, error: insertError } = await supabase
        .from("products")
        .insert(productData)
        .select()
        .single();
      
      if (insertError) {
        console.error(`Error inserting product ${detail.name}:`, insertError);
        continue;
      }
      productId = newProd.id;
    }

    // Clear existing related data
    await Promise.all([
      supabase.from("product_images").delete().eq("product_id", productId),
      supabase.from("product_features").delete().eq("product_id", productId),
      supabase.from("product_scent_journey").delete().eq("product_id", productId),
      supabase.from("product_highlights").delete().eq("product_id", productId),
      supabase.from("product_specs").delete().eq("product_id", productId),
      supabase.from("product_perfect_for").delete().eq("product_id", productId),
      supabase.from("product_flavors").delete().eq("product_id", productId),
      supabase.from("product_rituals").delete().eq("product_id", productId)
    ]);

    // Images
    if (detail.images) {
      const imageData = detail.images.map((img, i) => ({
        product_id: productId,
        image_url: img,
        sort_order: i,
        is_primary: i === 0,
        image_type: i === 0 ? 'Primary' : 'Gallery'
      }));
      await supabase.from("product_images").insert(imageData);
    }

    // Features (Premium Details)
    if (detail.features) {
      const featureData = detail.features.map((f, i) => ({
        product_id: productId,
        top_label: f.top,
        sub_label: f.label,
        sort_order: i
      }));
      await supabase.from("product_features").insert(featureData);
    }

    // Scent Journey
    if (detail.scentJourney) {
      const journeyData = detail.scentJourney.map((s, i) => ({
        product_id: productId,
        label: s.label,
        notes: s.notes,
        sort_order: i
      }));
      await supabase.from("product_scent_journey").insert(journeyData);
    }

    // Highlights (Why You'll Love It)
    if (detail.highlights) {
      const highlightData = detail.highlights.map((h, i) => ({
        product_id: productId,
        content: h,
        sort_order: i
      }));
      await supabase.from("product_highlights").insert(highlightData);
    }

    // Specs
    if (detail.specs) {
      const specData = detail.specs.map((s, i) => ({
        product_id: productId,
        label: s.label,
        value: s.value,
        sort_order: i
      }));
      await supabase.from("product_specs").insert(specData);
    }

    // Perfect For
    if (detail.perfectFor) {
      const pfData = detail.perfectFor.map((p, i) => ({
        product_id: productId,
        item: p,
        sort_order: i
      }));
      await supabase.from("product_perfect_for").insert(pfData);
    }

    // Default Ritual Steps
    const defaultRituals = [
      { title: "Trim the Wick", description: "Always trim your wick to 1/4\" before each light for a clean, even burn.", icon_name: "Scissors" },
      { title: "The First Burn", description: "Allow the wax to melt to the edges of the vessel during your first light to prevent tunneling.", icon_name: "Flame" },
      { title: "Safe Placement", description: "Place on a stable, heat-resistant surface away from drafts and flammable objects.", icon_name: "Shield" }
    ];
    await supabase.from("product_rituals").insert(defaultRituals.map((r, i) => ({ ...r, product_id: productId, sort_order: i })));

    // Product-aware Flavor List
    await supabase.from("product_flavors").insert(flavorList.map((f, i) => ({
      product_id: productId,
      name: f.name,
      notes: f.notes,
      sort_order: i,
      display_number: (i + 1).toString().padStart(2, '0')
    })));
  }

  console.log("Migration complete.");
}

seed().catch(err => {
  console.error(err);
  process.exit(1);
});
