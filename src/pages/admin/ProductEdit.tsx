import { useEffect, useState, useRef } from "react";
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
  EyeOff,
  Upload,
  X
} from "lucide-react";
import { motion, Reorder } from "framer-motion";
import { Field, Input, Textarea } from "@/components/ui/Field";
import { toast } from "sonner";
import { resolveImageUrl } from "@/utils/imageUtils";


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
      delete productData.product_reviews;
      delete productData.product_related;
      delete productData.categories;
      delete productData.collections;

      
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
        const { error: delError } = await supabase.from(table).delete().eq("product_id", productId);
        if (delError) {
          console.error(`Error deleting from ${table}:`, delError);
          throw delError;
        }
        
        if (items.length > 0) {
          const insertData = items.map((item, index) => {
            const { id: _, created_at: __, product_id: ___, ...rest } = item;
            return { ...rest, product_id: productId, sort_order: index };
          });
          
          // @ts-ignore
          const { error: insError } = await supabase.from(table).insert(insertData);
          if (insError) {
            console.error(`Error inserting into ${table}:`, insError);
            throw insError;
          }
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

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0 || !product.slug) {
      if (!product.slug) toast.error("Please set a product slug before uploading images");
      return;
    }

    setSaving(true);
    const newImages = [...images];

    try {
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        const fileExt = file.name.split('.').pop();
        const fileName = `${Math.random().toString(36).substring(2)}.${fileExt}`;
        const filePath = `${product.slug}/${fileName}`;

        const { error: uploadError } = await supabase.storage
          .from('products')
          .upload(filePath, file);

        if (uploadError) throw uploadError;

        newImages.push({
          image_url: filePath,
          image_type: 'Gallery',
          is_primary: newImages.length === 0,
          sort_order: newImages.length,
          alt_text: product.name
        });
      }
      setImages(newImages);
      toast.success(`${files.length} image(s) uploaded successfully`);
    } catch (error: any) {
      console.error('Error uploading image:', error);
      toast.error(`Upload failed: ${error.message}`);
    } finally {
      setSaving(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const addImageManual = () => {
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
    <div className="space-y-8 pb-20">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate(-1)} className="text-mist/50 hover:text-bone">
            <ArrowLeft className="h-6 w-6" />
          </button>
          <h1 className="font-serif text-4xl text-bone">
            {isNew ? "New Ritual" : "Edit Ritual"}
          </h1>
        </div>
        <button
          onClick={handleSave}
          disabled={saving}
          className="flex items-center gap-3 rounded-full bg-morocco px-8 py-3 font-sans text-[12px] uppercase tracking-wider text-bone transition-all hover:bg-ignite hover:shadow-[0_0_24px_rgba(229,56,52,0.4)] disabled:opacity-50"
        >
          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
          {isNew ? "Create Ritual" : "Save Changes"}
        </button>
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
            <div className="grid gap-6 md:grid-cols-2">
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
            </div>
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
                className="min-h-[120px]"
              />
            </Field>
            <Field label="Ritual Editorial Story">
              <Textarea 
                value={product.editorial_story || ""} 
                onChange={e => setProduct({...product, editorial_story: e.target.value})} 
                className="min-h-[120px]"
                placeholder="A deeper editorial narrative for the product page..."
              />
            </Field>
            <div className="grid gap-6 md:grid-cols-2">
              <Field label="Care Instructions">
                <Textarea 
                  value={product.care_instructions || ""} 
                  onChange={e => setProduct({...product, care_instructions: e.target.value})} 
                />
              </Field>
              <Field label="Ritual Instructions">
                <Textarea 
                  value={product.ritual_instructions || ""} 
                  onChange={e => setProduct({...product, ritual_instructions: e.target.value})} 
                />
              </Field>
            </div>
          </section>

          <section className="rounded-2xl border border-bone/10 bg-cosmos/20 p-6 space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="font-serif text-xl text-bone">Ritual Imagery</h2>
              <div className="flex items-center gap-4">
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  onChange={handleFileUpload} 
                  multiple 
                  accept="image/*" 
                  className="hidden" 
                />
                <button 
                  type="button" 
                  onClick={() => fileInputRef.current?.click()} 
                  className="flex items-center gap-2 text-xs uppercase tracking-widest text-ignite hover:text-ignite/80"
                >
                  <Upload className="h-4 w-4" /> Upload
                </button>
                <button 
                  type="button" 
                  onClick={addImageManual} 
                  className="flex items-center gap-2 text-xs uppercase tracking-widest text-mist/40 hover:text-mist/60"
                >
                  <Plus className="h-4 w-4" /> Add URL
                </button>
              </div>
            </div>
            <Reorder.Group axis="y" values={images} onReorder={setImages} className="space-y-4">
              {images.map((img, index) => (
                <Reorder.Item key={index} value={img} className="flex items-center gap-4 rounded-xl border border-bone/10 bg-ink/40 p-3">
                  <div className="cursor-grab text-mist/30">
                    <GripVertical className="h-5 w-5" />
                  </div>
                  <div className="h-16 w-16 overflow-hidden rounded-lg bg-ink">
                    <img src={resolveImageUrl(img.image_url)} alt="" className="h-full w-full object-cover" />
                  </div>
                  <div className="flex-1 space-y-2">
                    <Input 
                      value={img.alt_text || ""} 
                      onChange={e => {
                        const newImages = [...images];
                        newImages[index].alt_text = e.target.value;
                        setImages(newImages);
                      }}
                      placeholder="Alt text"
                      className="h-8 text-xs"
                    />
                  </div>
                  <div className="flex items-center gap-2">
                    <button 
                      type="button" 
                      onClick={() => setPrimaryImage(index)}
                      className={`p-2 rounded-full transition-colors ${img.is_primary ? 'text-ignite bg-ignite/10' : 'text-mist/30 hover:text-mist/50'}`}
                    >
                      <Star className="h-4 w-4" fill={img.is_primary ? "currentColor" : "none"} />
                    </button>
                    <button 
                      type="button" 
                      onClick={() => removeImage(index)}
                      className="p-2 text-mist/30 hover:text-morocco transition-colors"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </Reorder.Item>
              ))}
            </Reorder.Group>
          </section>


          <section className="rounded-2xl border border-bone/10 bg-cosmos/20 p-6 space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="font-serif text-xl text-bone">Scent Journey (Notes)</h2>
              <button type="button" onClick={() => setScentJourney([...scentJourney, { label: "", notes: "", icon_name: "Sparkles" }])} className="text-xs uppercase tracking-widest text-ignite">
                + Add Note
              </button>
            </div>
            <Reorder.Group axis="y" values={scentJourney} onReorder={setScentJourney} className="space-y-4">
              {scentJourney.map((s, index) => (
                <Reorder.Item key={index} value={s} className="flex gap-4 items-start rounded-xl border border-bone/5 bg-ink/20 p-4">
                   <div className="cursor-grab text-mist/30 pt-2">
                    <GripVertical className="h-5 w-5" />
                  </div>
                  <div className="flex-1 grid gap-4 md:grid-cols-2">
                    <Input value={s.label} onChange={e => {
                      const newJ = [...scentJourney];
                      newJ[index].label = e.target.value;
                      setScentJourney(newJ);
                    }} placeholder="Label (e.g. Top Note)" />
                    <Input value={s.notes} onChange={e => {
                      const newJ = [...scentJourney];
                      newJ[index].notes = e.target.value;
                      setScentJourney(newJ);
                    }} placeholder="Notes (e.g. Lavender, Bergamot)" />
                  </div>
                  <button type="button" onClick={() => setScentJourney(scentJourney.filter((_, i) => i !== index))} className="p-2 text-mist/30 hover:text-morocco mt-1">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </Reorder.Item>
              ))}
            </Reorder.Group>
          </section>

          <section className="rounded-2xl border border-bone/10 bg-cosmos/20 p-6 space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="font-serif text-xl text-bone">Flavor List</h2>
              <button type="button" onClick={() => setFlavors([...flavors, { name: "", notes: "", category_label: "Niche" }])} className="text-xs uppercase tracking-widest text-ignite">
                + Add Flavor
              </button>
            </div>
            <Reorder.Group axis="y" values={flavors} onReorder={setFlavors} className="space-y-4">
              {flavors.map((f, index) => (
                <Reorder.Item key={index} value={f} className="flex gap-4 items-start rounded-xl border border-bone/5 bg-ink/20 p-4">
                   <div className="cursor-grab text-mist/30 pt-2">
                    <GripVertical className="h-5 w-5" />
                  </div>
                  <div className="flex-1 grid gap-4 md:grid-cols-3">
                    <Input value={f.name} onChange={e => {
                      const newF = [...flavors];
                      newF[index].name = e.target.value;
                      setFlavors(newF);
                    }} placeholder="Flavor Name" />
                    <Input value={f.category_label} onChange={e => {
                      const newF = [...flavors];
                      newF[index].category_label = e.target.value;
                      setFlavors(newF);
                    }} placeholder="Label" />
                     <Input value={f.notes} onChange={e => {
                      const newF = [...flavors];
                      newF[index].notes = e.target.value;
                      setFlavors(newF);
                    }} placeholder="Notes" />
                  </div>
                  <button type="button" onClick={() => setFlavors(flavors.filter((_, i) => i !== index))} className="p-2 text-mist/30 hover:text-morocco mt-1">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </Reorder.Item>
              ))}
            </Reorder.Group>
          </section>
          <section className="rounded-2xl border border-bone/10 bg-cosmos/20 p-6 space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="font-serif text-xl text-bone">Ritual Guide (Steps)</h2>
              <button type="button" onClick={() => setRituals([...rituals, { title: "", description: "", icon_name: "Flame" }])} className="text-xs uppercase tracking-widest text-ignite">
                + Add Step
              </button>
            </div>
            <Reorder.Group axis="y" values={rituals} onReorder={setRituals} className="space-y-4">
              {rituals.map((r, index) => (
                <Reorder.Item key={index} value={r} className="flex gap-4 items-start rounded-xl border border-bone/5 bg-ink/20 p-4">
                   <div className="cursor-grab text-mist/30 pt-2">
                    <GripVertical className="h-5 w-5" />
                  </div>
                  <div className="flex-1 grid gap-4 md:grid-cols-2">
                    <Input value={r.title} onChange={e => {
                      const newR = [...rituals];
                      newR[index].title = e.target.value;
                      setRituals(newR);
                    }} placeholder="Step Title" />
                    <Input value={r.description} onChange={e => {
                      const newR = [...rituals];
                      newR[index].description = e.target.value;
                      setRituals(newR);
                    }} placeholder="Step Description" />
                  </div>
                  <button type="button" onClick={() => setRituals(rituals.filter((_, i) => i !== index))} className="p-2 text-mist/30 hover:text-morocco mt-1">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </Reorder.Item>
              ))}
            </Reorder.Group>
          </section>

          <section className="rounded-2xl border border-bone/10 bg-cosmos/20 p-6 space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="font-serif text-xl text-bone">Specifications</h2>
              <button type="button" onClick={() => setSpecs([...specs, { label: "", value: "" }])} className="text-xs uppercase tracking-widest text-ignite">
                + Add Spec
              </button>
            </div>
            <Reorder.Group axis="y" values={specs} onReorder={setSpecs} className="space-y-4">
              {specs.map((s, index) => (
                <Reorder.Item key={index} value={s} className="flex gap-4 items-start rounded-xl border border-bone/5 bg-ink/20 p-4">
                   <div className="cursor-grab text-mist/30 pt-2">
                    <GripVertical className="h-5 w-5" />
                  </div>
                  <div className="flex-1 grid gap-4 md:grid-cols-2">
                    <Input value={s.label} onChange={e => {
                      const newS = [...specs];
                      newS[index].label = e.target.value;
                      setSpecs(newS);
                    }} placeholder="Label (e.g. Volume)" />
                    <Input value={s.value} onChange={e => {
                      const newS = [...specs];
                      newS[index].value = e.target.value;
                      setSpecs(newS);
                    }} placeholder="Value (e.g. 250ml)" />
                  </div>
                  <button type="button" onClick={() => setSpecs(specs.filter((_, i) => i !== index))} className="p-2 text-mist/30 hover:text-morocco mt-1">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </Reorder.Item>
              ))}
            </Reorder.Group>
          </section>
          
          <section className="rounded-2xl border border-bone/10 bg-cosmos/20 p-6 space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="font-serif text-xl text-bone">Highlights (Why You'll Love It)</h2>
              <button type="button" onClick={() => setHighlights([...highlights, { content: "" }])} className="text-xs uppercase tracking-widest text-ignite">
                + Add Highlight
              </button>
            </div>
            <Reorder.Group axis="y" values={highlights} onReorder={setHighlights} className="space-y-4">
              {highlights.map((h, index) => (
                <Reorder.Item key={index} value={h} className="flex gap-4 items-start rounded-xl border border-bone/5 bg-ink/20 p-4">
                   <div className="cursor-grab text-mist/30 pt-2">
                    <GripVertical className="h-5 w-5" />
                  </div>
                  <div className="flex-1">
                    <Input value={h.content} onChange={e => {
                      const newH = [...highlights];
                      newH[index].content = e.target.value;
                      setHighlights(newH);
                    }} placeholder="Highlight content" />
                  </div>
                  <button type="button" onClick={() => setHighlights(highlights.filter((_, i) => i !== index))} className="p-2 text-mist/30 hover:text-morocco mt-1">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </Reorder.Item>
              ))}
            </Reorder.Group>
          </section>

          <section className="rounded-2xl border border-bone/10 bg-cosmos/20 p-6 space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="font-serif text-xl text-bone">Perfect For</h2>
              <button type="button" onClick={() => setPerfectFor([...perfectFor, { content: "" }])} className="text-xs uppercase tracking-widest text-ignite">
                + Add Target
              </button>
            </div>
            <Reorder.Group axis="y" values={perfectFor} onReorder={setPerfectFor} className="space-y-4">
              {perfectFor.map((p, index) => (
                <Reorder.Item key={index} value={p} className="flex gap-4 items-start rounded-xl border border-bone/5 bg-ink/20 p-4">
                   <div className="cursor-grab text-mist/30 pt-2">
                    <GripVertical className="h-5 w-5" />
                  </div>
                  <div className="flex-1">
                    <Input value={p.content} onChange={e => {
                      const newP = [...perfectFor];
                      newP[index].content = e.target.value;
                      setPerfectFor(newP);
                    }} placeholder="e.g. Bedtime rituals" />
                  </div>
                  <button type="button" onClick={() => setPerfectFor(perfectFor.filter((_, i) => i !== index))} className="p-2 text-mist/30 hover:text-morocco mt-1">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </Reorder.Item>
              ))}
            </Reorder.Group>
          </section>
        </div>


        <aside className="space-y-6">
          <div className="rounded-2xl border border-bone/10 bg-cosmos/20 p-6 space-y-6">
            <h2 className="font-serif text-lg text-bone">Status & Visibility</h2>
            <div className="space-y-4">
              <Field label="Product Status">
                <select 
                  value={product.status || 'draft'} 
                  onChange={e => setProduct({...product, status: e.target.value})}
                  className="w-full rounded-lg border border-bone/10 bg-cosmos/40 p-3 font-sans text-sm text-bone focus:border-ignite focus:outline-none appearance-none"
                >

                  <option value="draft">Draft</option>
                  <option value="active">Active</option>
                  <option value="archived">Archived</option>
                </select>
              </Field>
              
              <div className="space-y-3 pt-2">
                <label className="flex items-center justify-between cursor-pointer group">
                  <span className="font-sans text-sm text-mist/70 group-hover:text-bone transition-colors">Featured Ritual</span>
                  <input type="checkbox" checked={product.is_featured} onChange={e => setProduct({...product, is_featured: e.target.checked})} className="h-5 w-5 rounded border-bone/20 bg-ink text-ignite focus:ring-ignite/50" />
                </label>
                <label className="flex items-center justify-between cursor-pointer group">
                  <span className="font-sans text-sm text-mist/70 group-hover:text-bone transition-colors">New Arrival</span>
                  <input type="checkbox" checked={product.is_new_arrival} onChange={e => setProduct({...product, is_new_arrival: e.target.checked})} className="h-5 w-5 rounded border-bone/20 bg-ink text-ignite focus:ring-ignite/50" />
                </label>
                <label className="flex items-center justify-between cursor-pointer group">
                  <span className="font-sans text-sm text-mist/70 group-hover:text-bone transition-colors">Best Seller</span>
                  <input type="checkbox" checked={product.is_best_seller} onChange={e => setProduct({...product, is_best_seller: e.target.checked})} className="h-5 w-5 rounded border-bone/20 bg-ink text-ignite focus:ring-ignite/50" />
                </label>
              </div>

              <div className="h-px bg-bone/10 my-6" />
              <p className="font-sans text-[10px] uppercase tracking-widest text-mist/40">Section Visibility</p>
              
              {[
                { key: 'show_description', label: 'Description' },
                { key: 'show_scent_journey', label: 'Scent Journey' },
                { key: 'show_ritual_guide', label: 'Ritual Guide' },
                { key: 'show_premium_details', label: 'Premium Details' },
                { key: 'show_editorial_story', label: 'Editorial Story' },
                { key: 'show_flavor_list', label: 'Flavor List' },
                { key: 'show_why_love_it', label: 'Why Love It' },
                { key: 'show_specs', label: 'Specifications' },
                { key: 'show_perfect_for', label: 'Perfect For' },
                { key: 'show_reviews', label: 'Reviews' },
                { key: 'show_related', label: 'Related' },
              ].map(section => (
                <label key={section.key} className="flex items-center justify-between cursor-pointer group">
                  <span className="font-sans text-sm text-mist/70 group-hover:text-bone transition-colors">{section.label}</span>
                  <button 
                    type="button" 
                    onClick={() => setProduct({...product, [section.key]: !product[section.key]})}
                    className={`transition-colors ${product[section.key] ? 'text-ignite' : 'text-mist/20'}`}
                  >
                    {product[section.key] ? <Eye className="h-5 w-5" /> : <EyeOff className="h-5 w-5" />}
                  </button>
                </label>
              ))}

              <Field label="Category">
                <select 
                  value={product.category_id || ""} 
                  onChange={e => setProduct({...product, category_id: e.target.value || null})}
                  className="w-full rounded-lg border border-bone/10 bg-cosmos/40 p-3 font-sans text-sm text-bone focus:border-ignite focus:outline-none appearance-none"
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
                  className="w-full rounded-lg border border-bone/10 bg-cosmos/40 p-3 font-sans text-sm text-bone focus:border-ignite focus:outline-none appearance-none"
                >

                  <option value="">Select Collection</option>
                  {collections.map(col => (
                    <option key={col.id} value={col.id}>{col.name}</option>
                  ))}
                </select>
              </Field>
            </div>
            
            <div className="h-px bg-bone/10 my-6" />
            
            <Field label="WhatsApp Message Template">
              <Textarea 
                value={product.whatsapp_message || ""} 
                onChange={e => setProduct({...product, whatsapp_message: e.target.value})} 
                placeholder="Hello Enkindle, I'd like to order {{qty}}x {{product}}."
                className="min-h-[80px] text-xs"
              />
              <p className="text-[10px] text-mist/40 mt-1">Use {"{{qty}}"} and {"{{product}}"} as placeholders.</p>
            </Field>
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
