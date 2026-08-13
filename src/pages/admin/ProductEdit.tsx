import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { 
  ArrowLeft, 
  Save, 
  Plus, 
  Trash2, 
  Image as ImageIcon,
  Loader2,
  Check,
  AlertCircle,
  GripVertical,
  Star,
  Eye,
  EyeOff
} from "lucide-react";
import { motion, Reorder } from "framer-motion";
import { Field, Input, Textarea } from "@/components/ui/Field";
import { toast } from "sonner";

export default function AdminProductEdit() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isNew = !id;
  
  const [loading, setLoading] = useState(!isNew);
  const [saving, setSaving] = useState(false);
  const [product, setProduct] = useState<any>({
    name: "",
    slug: "",
    price_bdt: 0,
    fragrance: "",
    tagline: "",
    description: "",
    status: 'draft',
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
    show_perfect_for: true,
    show_reviews: true,
    show_related: true,
    ritual_title: 'Ritual Guide',
    ritual_subtitle: 'How to experience the essence',
    cta_text: 'Order via WhatsApp'
  });
  
  const [images, setImages] = useState<any[]>([]);
  const [features, setFeatures] = useState<any[]>([]);
  const [scentJourney, setScentJourney] = useState<any[]>([]);
  const [rituals, setRituals] = useState<any[]>([]);
  const [flavors, setFlavors] = useState<any[]>([]);
  const [highlights, setHighlights] = useState<any[]>([]);
  const [specs, setSpecs] = useState<any[]>([]);
  const [perfectFor, setPerfectFor] = useState<any[]>([]);

  const [categories, setCategories] = useState<any[]>([]);
  const [collections, setCollections] = useState<any[]>([]);

  useEffect(() => {
    fetchMetadata();
    if (!isNew) {
      fetchProduct();
    }
  }, [id]);

  async function fetchMetadata() {
    const [cats, cols] = await Promise.all([
      supabase.from("categories").select("id, name"),
      supabase.from("collections").select("id, name")
    ]);
    if (cats.data) setCategories(cats.data);
    if (cols.data) setCollections(cols.data);
  }

  async function fetchProduct() {
    try {
      const { data, error } = await supabase
        .from("products")
        .select(`
          *,
          product_images(*),
          product_features(*),
          product_scent_journey(*),
          product_rituals(*),
          product_flavors(*),
          product_highlights(*),
          product_specs(*),
          product_perfect_for(*)
        `)
        .eq("id", id!)
        .single();

      if (error) throw error;
      setProduct(data);
      setImages(data.product_images?.sort((a: any, b: any) => a.sort_order - b.sort_order) || []);
      setFeatures(data.product_features?.sort((a: any, b: any) => a.sort_order - b.sort_order) || []);
      setScentJourney(data.product_scent_journey?.sort((a: any, b: any) => a.sort_order - b.sort_order) || []);
      setRituals(data.product_rituals?.sort((a: any, b: any) => a.sort_order - b.sort_order) || []);
      setFlavors(data.product_flavors?.sort((a: any, b: any) => a.sort_order - b.sort_order) || []);
      setHighlights(data.product_highlights?.sort((a: any, b: any) => a.sort_order - b.sort_order) || []);
      setSpecs(data.product_specs?.sort((a: any, b: any) => a.sort_order - b.sort_order) || []);
      setPerfectFor(data.product_perfect_for?.sort((a: any, b: any) => a.sort_order - b.sort_order) || []);
    } catch (err) {
      console.error("Error fetching product:", err);
      toast.error("Failed to load product");
    } finally {
      setLoading(false);
    }
  }

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    
    try {
      const productData = { ...product };
      // Remove related data before save
      delete productData.product_images;
      delete productData.product_features;
      delete productData.product_scent_journey;
      delete productData.product_rituals;
      delete productData.product_flavors;
      delete productData.product_highlights;
      delete productData.product_specs;
      delete productData.product_perfect_for;
      
      let productId = id;
      
      if (isNew) {
        const { data, error } = await supabase
          .from("products")
          .insert(productData)
          .select()
          .single();
        if (error) throw error;
        productId = data.id;
      } else {
        const { error } = await supabase
          .from("products")
          .update(productData)
          .eq("id", id);
        if (error) throw error;
      }

      // Save related entities
      // For simplicity in this edit, we'll delete and re-insert for most relations
      // A more robust way would be differential updates.
      
      const syncRelation = async (table: string, items: any[]) => {
        // @ts-ignore
        await supabase.from(table).delete().eq("product_id", productId);
        if (items.length > 0) {
          // @ts-ignore
          await supabase.from(table).insert(
            items.map((item, index) => {
              const { id: _, created_at: __, ...rest } = item;
              return { ...rest, product_id: productId, sort_order: index };
            })
          );
        }
      };

      await Promise.all([
        syncRelation("product_images", images),
        syncRelation("product_features", features),
        syncRelation("product_scent_journey", scentJourney),
        syncRelation("product_rituals", rituals),
        syncRelation("product_flavors", flavors),
        syncRelation("product_highlights", highlights),
        syncRelation("product_specs", specs),
        syncRelation("product_perfect_for", perfectFor)
      ]);

      toast.success("Product saved successfully");
      navigate("/admin/products");
    } catch (err) {
      console.error("Error saving product:", err);
      toast.error("Failed to save product");
    } finally {
      setSaving(false);
    }
  };

  const addImage = () => {
    const url = prompt("Enter image URL:");
    if (url) {
      setImages([...images, { 
        image_url: url, 
        image_type: 'Gallery', 
        is_primary: images.length === 0,
        sort_order: images.length 
      }]);
    }
  };

  const setPrimaryImage = (index: number) => {
    setImages(images.map((img, i) => ({ ...img, is_primary: i === index })));
  };

  const removeImage = (index: number) => {
    setImages(images.filter((_, i) => i !== index));
  };

  if (loading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-ignite" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-4">
        <button onClick={() => navigate(-1)} className="text-mist/50 hover:text-bone">
          <ArrowLeft className="h-6 w-6" />
        </button>
        <h1 className="font-serif text-4xl text-bone">
          {isNew ? "New Ritual" : "Edit Ritual"}
        </h1>
      </div>

      <form onSubmit={handleSave} className="grid gap-8 lg:grid-cols-[1fr_350px]">
        <div className="space-y-8">
          <section className="rounded-2xl border border-bone/10 bg-cosmos/20 p-6 space-y-6">
            <h2 className="font-serif text-xl text-bone">General Information</h2>
            <div className="grid gap-6 md:grid-cols-2">
              <Field label="Ritual Name">
                <Input 
                  value={product.name} 
                  onChange={e => setProduct({...product, name: e.target.value})} 
                  placeholder="e.g. Midnight Jasmine"
                  required 
                />
              </Field>
              <Field label="Short Name (For Display)">
                <Input 
                  value={product.short_name || ""} 
                  onChange={e => setProduct({...product, short_name: e.target.value})} 
                  placeholder="e.g. Midnight"
                />
              </Field>
              <Field label="Slug (URL Path)">
                <Input 
                  value={product.slug} 
                  onChange={e => setProduct({...product, slug: e.target.value})} 
                  placeholder="midnight-jasmine"
                  required 
                />
              </Field>
              <Field label="SKU">
                <Input 
                  value={product.sku || ""} 
                  onChange={e => setProduct({...product, sku: e.target.value})} 
                  placeholder="EK-MJ-01"
                />
              </Field>
            </div>
            <Field label="Tagline / Ritual Intent">
              <Input 
                value={product.tagline || ""} 
                onChange={e => setProduct({...product, tagline: e.target.value})} 
                placeholder="Evoke the essence of midnight bloom"
              />
            </Field>
            <Field label="Product Subtitle">
              <Input 
                value={product.product_subtitle || ""} 
                onChange={e => setProduct({...product, product_subtitle: e.target.value})} 
                placeholder="Hand-poured gel wax artistry"
              />
            </Field>
          </section>

          <section className="rounded-2xl border border-bone/10 bg-cosmos/20 p-6 space-y-6">
            <h2 className="font-serif text-xl text-bone">Pricing & Inventory</h2>
            <div className="grid gap-6 md:grid-cols-3">
              <Field label="Regular Price (BDT)">
                <Input 
                  type="number" 
                  value={product.price_bdt} 
                  onChange={e => setProduct({...product, price_bdt: parseInt(e.target.value)})} 
                  required 
                />
              </Field>
              <Field label="Sale Price (BDT)">
                <Input 
                  type="number" 
                  value={product.sale_price_bdt || ""} 
                  onChange={e => setProduct({...product, sale_price_bdt: e.target.value ? parseInt(e.target.value) : null})} 
                />
              </Field>
              <Field label="Stock Quantity">
                <Input 
                  type="number" 
                  value={product.stock_quantity || 0} 
                  onChange={e => setProduct({...product, stock_quantity: parseInt(e.target.value)})} 
                />
              </Field>
            </div>
          </section>

          <section className="rounded-2xl border border-bone/10 bg-cosmos/20 p-6 space-y-6">
            <h2 className="font-serif text-xl text-bone">Editorial Content</h2>
            <Field label="Primary Description">
              <Textarea 
                value={product.description || ""} 
                onChange={e => setProduct({...product, description: e.target.value})} 
                className="min-h-[150px]"
              />
            </Field>
            <Field label="Why You'll Love It">
              <Textarea 
                value={product.why_you_love_it || ""} 
                onChange={e => setProduct({...product, why_you_love_it: e.target.value})} 
              />
            </Field>
            <div className="grid gap-6 md:grid-cols-2">
              <Field label="Fragrance Journey (Notes)">
                <Textarea 
                  value={product.fragrance || ""} 
                  onChange={e => setProduct({...product, fragrance: e.target.value})} 
                  placeholder="Top, Heart, and Base notes..."
                />
              </Field>
              <Field label="Care Instructions">
                <Textarea 
                  value={product.care_instructions || ""} 
                  onChange={e => setProduct({...product, care_instructions: e.target.value})} 
                />
              </Field>
            </div>
          </section>

          <section className="rounded-2xl border border-bone/10 bg-cosmos/20 p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-serif text-xl text-bone">Ritual Imagery</h2>
              <div className="flex gap-4">
                 <button type="button" className="text-xs uppercase tracking-widest text-ignite hover:text-ignite/80">
                  Bulk Actions
                </button>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              {images.map((img, i) => (
                <div key={i} className="relative aspect-[4/5] overflow-hidden rounded-xl border border-bone/10 bg-ink">
                  <img src={img.image_url} alt="" className="h-full w-full object-cover" />
                  <div className="absolute top-2 left-2">
                    <span className="rounded-full bg-black/60 px-2 py-0.5 text-[8px] uppercase tracking-widest text-bone backdrop-blur-md">
                      {img.image_type || 'Gallery'}
                    </span>
                  </div>
                  <button type="button" className="absolute right-2 top-2 rounded-full bg-black/60 p-1.5 text-white hover:bg-morocco">
                    <Trash2 className="h-3 w-3" />
                  </button>
                </div>
              ))}
              <button type="button" className="flex aspect-[4/5] flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-bone/20 bg-bone/5 text-mist/40 hover:border-ignite/50 hover:text-ignite">
                <Plus className="h-6 w-6" />
                <span className="text-[10px] uppercase tracking-widest">Add Image</span>
              </button>
            </div>
          </section>
        </div>

        <aside className="space-y-6">
          <div className="rounded-2xl border border-bone/10 bg-cosmos/20 p-6 space-y-6">
            <h2 className="font-serif text-lg text-bone">Status & Collections</h2>
            <div className="space-y-4">
              <Field label="Product Status">
                <select 
                  value={product.status || 'draft'} 
                  onChange={e => setProduct({...product, status: e.target.value})}
                  className="w-full rounded-lg border border-bone/10 bg-cosmos/40 p-3 font-sans text-sm text-bone focus:border-ignite focus:outline-none"
                >
                  <option value="draft">Draft</option>
                  <option value="active">Active</option>
                  <option value="archived">Archived</option>
                </select>
              </Field>
              <label className="flex items-center justify-between cursor-pointer">
                <span className="font-sans text-sm text-mist/70">Featured Ritual</span>
                <input 
                  type="checkbox" 
                  checked={product.is_featured} 
                  onChange={e => setProduct({...product, is_featured: e.target.checked})}
                  className="h-5 w-5 rounded border-bone/20 bg-ink text-ignite focus:ring-ignite/50"
                />
              </label>
              <label className="flex items-center justify-between cursor-pointer">
                <span className="font-sans text-sm text-mist/70">New Arrival</span>
                <input 
                  type="checkbox" 
                  checked={product.is_new_arrival} 
                  onChange={e => setProduct({...product, is_new_arrival: e.target.checked})}
                  className="h-5 w-5 rounded border-bone/20 bg-ink text-ignite focus:ring-ignite/50"
                />
              </label>
              <label className="flex items-center justify-between cursor-pointer">
                <span className="font-sans text-sm text-mist/70">Best Seller</span>
                <input 
                  type="checkbox" 
                  checked={product.is_best_seller} 
                  onChange={e => setProduct({...product, is_best_seller: e.target.checked})}
                  className="h-5 w-5 rounded border-bone/20 bg-ink text-ignite focus:ring-ignite/50"
                />
              </label>
              <Field label="Category">
                <select 
                  value={product.category_id || ""} 
                  onChange={e => setProduct({...product, category_id: e.target.value || null})}
                  className="w-full rounded-lg border border-bone/10 bg-cosmos/40 p-3 font-sans text-sm text-bone focus:border-ignite focus:outline-none"
                >
                  <option value="">Select Category</option>
                  {categories.map(cat => (
                    <option key={cat.id} value={cat.id}>{cat.name}</option>
                  ))}
                </select>
              </Field>
              <Field label="Collection">
                <select 
                  value={product.collection_id || ""} 
                  onChange={e => setProduct({...product, collection_id: e.target.value || null})}
                  className="w-full rounded-lg border border-bone/10 bg-cosmos/40 p-3 font-sans text-sm text-bone focus:border-ignite focus:outline-none"
                >
                  <option value="">Select Collection</option>
                  {collections.map(col => (
                    <option key={col.id} value={col.id}>{col.name}</option>
                  ))}
                </select>
              </Field>
            </div>
          </div>

          <div className="rounded-2xl border border-bone/10 bg-cosmos/20 p-6">
            <button
              disabled={saving}
              className="flex w-full items-center justify-center gap-3 rounded-full bg-morocco py-4 font-sans text-[12px] uppercase tracking-wider text-bone transition-all hover:bg-ignite hover:shadow-[0_0_24px_rgba(229,56,52,0.4)] disabled:opacity-50"
            >
              {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
              {isNew ? "Create Ritual" : "Save Changes"}
            </button>
            {!isNew && (
              <button
                type="button"
                className="mt-4 flex w-full items-center justify-center gap-3 rounded-full border border-bone/10 py-4 font-sans text-[12px] uppercase tracking-wider text-ignite hover:bg-ignite/5"
              >
                <Trash2 className="h-4 w-4" />
                Delete Ritual
              </button>
            )}
          </div>
        </aside>
      </form>
    </div>
  );
}
