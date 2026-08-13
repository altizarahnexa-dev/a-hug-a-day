import { supabase } from "../src/integrations/supabase/client";
import { productDetails } from "../src/data/products";

async function migrate() {
  console.log("Starting product migration...");

  // 1. Get Categories
  const { data: categories } = await supabase.from("categories").select("*");
  const catMap = categories?.reduce((acc: any, cat: any) => {
    acc[cat.name] = cat.id;
    return acc;
  }, {});

  for (const slug of Object.keys(productDetails)) {
    const detail = productDetails[slug];
    console.log(`Migrating: ${detail.name}`);

    // Create main product entry
    const productData = {
      name: detail.name,
      slug: detail.slug,
      tagline: detail.tagline,
      fragrance: detail.fragrance,
      price_bdt: detail.priceBDT,
      description: detail.description + (detail.descriptionExtra ? "\n\n" + detail.descriptionExtra.join("\n\n") : ""),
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
      show_why_love_it: !!detail.highlights,
      show_specs: !!detail.specs,
      show_perfect_for: !!detail.perfectFor,
      seo_title: detail.seoTitle,
      seo_description: detail.seoDescription,
      seo_keywords: detail.seoKeywords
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

    // Features (Premium Details)
    const features = detail.features.map(f => ({
      top_label: f.top,
      sub_label: f.label,
      icon_name: "Clock"
    }));
    await sync("product_features", features);

    // Scent Journey
    const journey = detail.scentJourney.map(s => ({
      label: s.label,
      notes: s.notes,
      icon_name: "Sparkles"
    }));
    await sync("product_scent_journey", journey);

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
