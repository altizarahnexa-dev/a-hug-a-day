import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { 
  Plus, 
  Search, 
  Filter, 
  MoreVertical, 
  Edit2, 
  Trash2, 
  ExternalLink,
  Loader2,
  Package
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { resolveImageUrl } from "@/utils/imageUtils";

export default function AdminProducts() {

  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    fetchProducts();
  }, []);

  async function fetchProducts() {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from("products")
        .select(`
          *,
          product_images(image_url, image_type),
          categories(name)
        `)
        .order("created_at", { ascending: false });

      if (error) throw error;
      setProducts(data || []);
    } catch (err) {
      console.error("Error fetching products:", err);
    } finally {
      setLoading(false);
    }
  }

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.fragrance?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-serif text-4xl text-bone">Ritual Collection</h1>
          <p className="mt-2 font-sans text-sm text-mist/60">Manage your sanctuary's atmospheric offerings.</p>
        </div>
        <Link
          to="/admin/products/new"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-morocco px-6 py-3 font-sans text-[12px] uppercase tracking-wider text-bone transition-all hover:bg-ignite hover:shadow-[0_0_20px_rgba(229,56,52,0.3)]"
        >
          <Plus className="h-4 w-4" />
          Add New Ritual
        </Link>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col gap-4 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-mist/40" />
          <input
            type="text"
            placeholder="Search rituals..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-xl border border-bone/10 bg-cosmos/20 py-3 pl-11 pr-4 font-sans text-sm text-bone placeholder:text-mist/30 focus:border-ignite/50 focus:outline-none focus:ring-1 focus:ring-ignite/50"
          />
        </div>
        <button className="inline-flex items-center justify-center gap-2 rounded-xl border border-bone/10 bg-cosmos/20 px-4 py-3 font-sans text-sm text-mist/70 hover:bg-bone/5">
          <Filter className="h-4 w-4" />
          Filters
        </button>
      </div>

      {loading ? (
        <div className="flex h-64 items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-ignite" />
        </div>
      ) : filteredProducts.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-bone/20 p-12 text-center">
          <Package className="mx-auto h-12 w-12 text-mist/20" />
          <h3 className="mt-4 font-serif text-xl text-bone">No rituals found</h3>
          <p className="mt-2 font-sans text-sm text-mist/50">Try a different search or create a new product.</p>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-bone/10 bg-cosmos/20 transition-all hover:border-bone/30"
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-ink">
                  <img
                    src={resolveImageUrl(product.product_images?.find((img: any) => img.image_type === 'primary' || img.is_primary)?.image_url || product.product_images?.[0]?.image_url)}
                    alt={product.name}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />

                  <div className="absolute inset-x-0 top-0 p-3 flex justify-between items-start pointer-events-none">
                    <div className="flex flex-col gap-1">
                      {product.status !== 'active' && (
                        <span className="rounded-full bg-morocco/40 px-2 py-0.5 font-sans text-[8px] uppercase tracking-widest text-bone backdrop-blur-md">
                          {product.status}
                        </span>
                      )}
                      {product.is_new_arrival && (
                        <span className="rounded-full bg-morocco/80 px-2 py-0.5 font-sans text-[8px] uppercase tracking-widest text-bone backdrop-blur-md">
                          New
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                  <div className="absolute bottom-4 left-4 right-4 flex justify-center gap-2 translate-y-4 opacity-0 transition-all group-hover:translate-y-0 group-hover:opacity-100">
                    <Link
                      to={`/admin/products/${product.id}`}
                      className="flex h-10 w-10 items-center justify-center rounded-full bg-bone text-ink transition-transform hover:scale-110"
                    >
                      <Edit2 className="h-4 w-4" />
                    </Link>
                    <button className="flex h-10 w-10 items-center justify-center rounded-full bg-ignite text-bone transition-transform hover:scale-110">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
                <div className="p-5">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <h3 className="truncate font-serif text-lg text-bone">{product.name}</h3>
                      <div className="flex items-center gap-2">
                        <p className="truncate font-sans text-[10px] uppercase tracking-wider text-mist/50">
                          {product.categories?.name || "No Category"}
                        </p>
                        {product.sku && (
                          <span className="font-sans text-[10px] text-mist/30">#{product.sku}</span>
                        )}
                      </div>
                    </div>
                    <div className="text-right">
                      {product.sale_price_bdt ? (
                        <>
                          <p className="font-serif text-lg text-ignite">৳{product.sale_price_bdt.toLocaleString()}</p>
                          <p className="font-serif text-[10px] text-mist/40 line-through text-right">৳{product.price_bdt.toLocaleString()}</p>
                        </>
                      ) : (
                        <p className="font-serif text-lg text-bone">৳{product.price_bdt?.toLocaleString()}</p>
                      )}
                    </div>
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t border-bone/5 pt-4">
                    <div className="flex flex-col gap-0.5">
                      <div className="flex items-center gap-1.5 font-sans text-[10px] uppercase tracking-widest text-mist/40">
                        <span className={`h-1.5 w-1.5 rounded-full ${
                          product.track_inventory 
                            ? (product.stock_quantity > 0 ? 'bg-green-500' : 'bg-red-500')
                            : 'bg-green-500/50'
                        }`} />
                        {!product.track_inventory 
                          ? 'Available' 
                          : (product.stock_quantity > 0 ? `${product.stock_quantity} in stock` : 'Out of Stock')}
                      </div>
                    </div>
                    <Link
                      to={`/product/${product.slug}`}
                      target="_blank"
                      className="text-mist/40 hover:text-bone"
                    >
                      <ExternalLink className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
