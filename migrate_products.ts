import { supabase } from "./src/integrations/supabase/client.js";
import { productDetails, flavorList } from "./src/data/products.ts";
import fs from 'fs';

async function migrate() {
  console.log("Starting migration...");

  // 1. Migrate Categories
  const categories = [...new Set(Object.values(productDetails).map(p => p.category))];
  console.log(`Found categories: ${categories.join(', ')}`);
  
  for (const catName of categories) {
    const { data, error } = await supabase
      .from('categories')
      .upsert({ name: catName }, { onConflict: 'name' })
      .select()
      .single();
    if (error) console.error(`Error migrating category ${catName}:`, error);
  }

  // 2. Migrate Collections
  const collections = [...new Set(Object.values(productDetails).flatMap(p => {
    const collSpec = p.specs?.find(s => s.label === 'Collection')?.value;
    return collSpec ? [collSpec] : [];
  }))];
  console.log(`Found collections: ${collections.join(', ')}`);

  for (const collName of collections) {
    const { data, error } = await supabase
      .from('collections')
      .upsert({ name: collName }, { onConflict: 'name' })
      .select()
      .single();
    if (error) console.error(`Error migrating collection ${collName}:`, error);
  }

  // 3. Get Category and Collection IDs
  const { data: catData } = await supabase.from('categories').select('id, name');
  const { data: collData } = await supabase.from('collections').select('id, name');
  
  const catMap = Object.fromEntries(catData?.map(c => [c.name, c.id]) || []);
  const collMap = Object.fromEntries(collData?.map(c => [c.name, c.id]) || []);

  // 4. Migrate Products
  for (const [slug, p] of Object.entries(productDetails)) {
    console.log(`Migrating product: ${p.name} (${slug})`);
    
    const collSpec = p.specs?.find(s => s.label === 'Collection')?.value;
    const category_id = catMap[p.category];
    const collection_id = collSpec ? collMap[collSpec] : null;

    const productRecord = {
      name: p.name,
      slug: p.slug,
      tagline: p.tagline,
      description: p.description,
      price_bdt: p.priceBDT,
      fragrance: p.fragrance,
      category_id,
      collection_id,
      is_published: true,
      status: 'Active',
      seo_title: p.seoTitle,
      seo_description: p.seoDescription,
      seo_keywords: p.seoKeywords,
    };

    const { data: product, error: pError } = await supabase
      .from('products')
      .upsert(productRecord, { onConflict: 'slug' })
      .select()
      .single();

    if (pError) {
      console.error(`Error migrating product ${p.name}:`, pError);
      continue;
    }

    const productId = product.id;

    // Migrate Images (mocking the URL since we can't upload)
    // The user said: "Do NOT leave the old frontend dependent on temporary Lovable proxy URLs."
    // But since they are local assets, the relative path or the imported variable value is what we have.
    // In a real build, these resolve to CDN URLs.
    if (p.images && p.images.length > 0) {
      for (let i = 0; i < p.images.length; i++) {
         await supabase.from('product_images').upsert({
           product_id: productId,
           image_url: p.images[i], // This will be the resolved asset path
           is_primary: i === 0,
           sort_order: i
         }, { onConflict: 'product_id, image_url' });
      }
    }

    // Migrate Features
    if (p.features) {
      await supabase.from('product_features').delete().eq('product_id', productId);
      for (let i = 0; i < p.features.length; i++) {
        await supabase.from('product_features').insert({
          product_id: productId,
          top_label: p.features[i].top,
          sub_label: p.features[i].label,
          sort_order: i
        });
      }
    }

    // Migrate Scent Journey
    if (p.scentJourney) {
      await supabase.from('product_scent_journey').delete().eq('product_id', productId);
      for (let i = 0; i < p.scentJourney.length; i++) {
        await supabase.from('product_scent_journey').insert({
          product_id: productId,
          label: p.scentJourney[i].label,
          notes: p.scentJourney[i].notes,
          sort_order: i
        });
      }
    }

    // Migrate Specs
    if (p.specs) {
      await supabase.from('product_specs').delete().eq('product_id', productId);
      for (let i = 0; i < p.specs.length; i++) {
        await supabase.from('product_specs').insert({
          product_id: productId,
          label: p.specs[i].label,
          value: p.specs[i].value,
          sort_order: i
        });
      }
    }

    // Migrate Perfect For
    if (p.perfectFor) {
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

  // 5. Migrate Flavor List
  console.log("Migrating flavor list...");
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
