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
  AlertCircle
} from "lucide-react";
import { motion } from "framer-motion";
import { Field, Input, Textarea } from "@/components/ui/Field";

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
    is_available: true,
    is_featured: false,
  });
  
  const [images, setImages] = useState<any[]>([]);

  useEffect(() => {
    if (!isNew) {
      fetchProduct();
    }
  }, [id]);

  async function fetchProduct() {
    try {
      const { data, error } = await supabase
        .from("products")
        .select(`
          *,
          product_images(*)
        `)
        .eq("id", id!)
        .single();

      if (error) throw error;
      setProduct(data);
      setImages(data.product_images || []);
    } catch (err) {
      console.error("Error fetching product:", err);
    } finally {
      setLoading(false);
    }
  }

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    
    try {
      const productData = { ...product };
      delete productData.product_images; // Remove related data before save
      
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

      navigate("/admin/products");
    } catch (err) {
      console.error("Error saving product:", err);
    } finally {
      setSaving(false);
    }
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
                  required 
                />
              </Field>
              <Field label="Slug (URL Path)">
                <Input 
                  value={product.slug} 
                  onChange={e => setProduct({...product, slug: e.target.value})} 
                  required 
                />
              </Field>
              <Field label="Price (BDT)">
                <Input 
                  type="number" 
                  value={product.price_bdt} 
                  onChange={e => setProduct({...product, price_bdt: parseInt(e.target.value)})} 
                  required 
                />
              </Field>
              <Field label="Fragrance Notes">
                <Input 
                  value={product.fragrance} 
                  onChange={e => setProduct({...product, fragrance: e.target.value})} 
                />
              </Field>
            </div>
            <Field label="Tagline">
              <Input 
                value={product.tagline} 
                onChange={e => setProduct({...product, tagline: e.target.value})} 
              />
            </Field>
            <Field label="Primary Description">
              <Textarea 
                value={product.description} 
                onChange={e => setProduct({...product, description: e.target.value})} 
              />
            </Field>
          </section>

          <section className="rounded-2xl border border-bone/10 bg-cosmos/20 p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-serif text-xl text-bone">Ritual Imagery</h2>
              <button type="button" className="text-xs uppercase tracking-widest text-ignite hover:text-ignite/80">
                Upload New
              </button>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              {images.map((img, i) => (
                <div key={i} className="relative aspect-square overflow-hidden rounded-xl border border-bone/10 bg-ink">
                  <img src={img.image_url} alt="" className="h-full w-full object-cover" />
                  <button type="button" className="absolute right-2 top-2 rounded-full bg-black/60 p-1.5 text-white hover:bg-morocco">
                    <Trash2 className="h-3 w-3" />
                  </button>
                </div>
              ))}
              <button type="button" className="flex aspect-square flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-bone/20 bg-bone/5 text-mist/40 hover:border-ignite/50 hover:text-ignite">
                <Plus className="h-6 w-6" />
                <span className="text-[10px] uppercase tracking-widest">Add Image</span>
              </button>
            </div>
          </section>
        </div>

        <aside className="space-y-6">
          <div className="rounded-2xl border border-bone/10 bg-cosmos/20 p-6 space-y-6">
            <h2 className="font-serif text-lg text-bone">Visibility</h2>
            <div className="space-y-4">
              <label className="flex items-center justify-between cursor-pointer">
                <span className="font-sans text-sm text-mist/70">In Stock</span>
                <input 
                  type="checkbox" 
                  checked={product.is_available} 
                  onChange={e => setProduct({...product, is_available: e.target.checked})}
                  className="h-5 w-5 rounded border-bone/20 bg-ink text-ignite focus:ring-ignite/50"
                />
              </label>
              <label className="flex items-center justify-between cursor-pointer">
                <span className="font-sans text-sm text-mist/70">Featured Ritual</span>
                <input 
                  type="checkbox" 
                  checked={product.is_featured} 
                  onChange={e => setProduct({...product, is_featured: e.target.checked})}
                  className="h-5 w-5 rounded border-bone/20 bg-ink text-ignite focus:ring-ignite/50"
                />
              </label>
            </div>
          </div>

          <div className="rounded-2xl border border-bone/10 bg-cosmos/20 p-6">
            <button
              disabled={saving}
              className="flex w-full items-center justify-center gap-3 rounded-full bg-morocco py-4 font-sans text-[12px] uppercase tracking-wider text-bone transition-all hover:bg-ignite hover:shadow-[0_0_24px_rgba(229,56,52,0.4)] disabled:opacity-50"
            >
              {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
              Save Changes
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
