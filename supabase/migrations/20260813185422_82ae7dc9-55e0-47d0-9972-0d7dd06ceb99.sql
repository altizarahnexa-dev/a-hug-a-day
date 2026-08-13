-- 1. Create New Tables for Catalog
CREATE TABLE IF NOT EXISTS public.categories (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL UNIQUE,
    slug TEXT NOT NULL UNIQUE,
    description TEXT,
    image_url TEXT,
    created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.collections (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL UNIQUE,
    slug TEXT NOT NULL UNIQUE,
    description TEXT,
    image_url TEXT,
    created_at TIMESTAMPTZ DEFAULT now()
);

-- 2. Enhance Products Table
ALTER TABLE public.products 
ADD COLUMN IF NOT EXISTS sku TEXT UNIQUE,
ADD COLUMN IF NOT EXISTS short_name TEXT,
ADD COLUMN IF NOT EXISTS product_subtitle TEXT,
ADD COLUMN IF NOT EXISTS brand TEXT DEFAULT 'Enkindle',
ADD COLUMN IF NOT EXISTS category_id UUID REFERENCES public.categories(id),
ADD COLUMN IF NOT EXISTS collection_id UUID REFERENCES public.collections(id),
ADD COLUMN IF NOT EXISTS product_type TEXT DEFAULT 'Candle',
ADD COLUMN IF NOT EXISTS status TEXT DEFAULT 'draft',
ADD COLUMN IF NOT EXISTS is_new_arrival BOOLEAN DEFAULT false,
ADD COLUMN IF NOT EXISTS is_best_seller BOOLEAN DEFAULT false,
ADD COLUMN IF NOT EXISTS short_description TEXT,
ADD COLUMN IF NOT EXISTS why_you_love_it TEXT,
ADD COLUMN IF NOT EXISTS perfect_for_intro TEXT,
ADD COLUMN IF NOT EXISTS care_instructions TEXT,
ADD COLUMN IF NOT EXISTS usage_instructions TEXT,
ADD COLUMN IF NOT EXISTS regular_price_bdt NUMERIC,
ADD COLUMN IF NOT EXISTS sale_price_bdt NUMERIC,
ADD COLUMN IF NOT EXISTS cost_price_bdt NUMERIC,
ADD COLUMN IF NOT EXISTS price_on_request BOOLEAN DEFAULT false,
ADD COLUMN IF NOT EXISTS stock_quantity INTEGER DEFAULT 0,
ADD COLUMN IF NOT EXISTS low_stock_threshold INTEGER DEFAULT 5,
ADD COLUMN IF NOT EXISTS track_inventory BOOLEAN DEFAULT true,
ADD COLUMN IF NOT EXISTS allow_backorders BOOLEAN DEFAULT false;

-- 3. Inventory Logs
CREATE TABLE IF NOT EXISTS public.inventory_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    product_id UUID REFERENCES public.products(id) ON DELETE CASCADE,
    previous_quantity INTEGER,
    new_quantity INTEGER,
    adjustment_amount INTEGER,
    reason TEXT,
    admin_id UUID REFERENCES auth.users(id),
    created_at TIMESTAMPTZ DEFAULT now()
);

-- 4. Media Enhancements
ALTER TABLE public.product_images 
ADD COLUMN IF NOT EXISTS image_type TEXT DEFAULT 'gallery', -- 'primary', 'thumbnail', 'lifestyle', 'mobile', 'gallery'
ADD COLUMN IF NOT EXISTS caption TEXT;

-- 5. GRANTS
GRANT SELECT, INSERT, UPDATE, DELETE ON public.categories TO authenticated;
GRANT ALL ON public.categories TO service_role;
GRANT SELECT ON public.categories TO anon;

GRANT SELECT, INSERT, UPDATE, DELETE ON public.collections TO authenticated;
GRANT ALL ON public.collections TO service_role;
GRANT SELECT ON public.collections TO anon;

GRANT SELECT, INSERT, UPDATE, DELETE ON public.inventory_logs TO authenticated;
GRANT ALL ON public.inventory_logs TO service_role;

-- 6. RLS
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.collections ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.inventory_logs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read on categories" ON public.categories FOR SELECT TO public USING (true);
CREATE POLICY "Allow admin all on categories" ON public.categories FOR ALL TO authenticated USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Allow public read on collections" ON public.collections FOR SELECT TO public USING (true);
CREATE POLICY "Allow admin all on collections" ON public.collections FOR ALL TO authenticated USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Allow admin all on inventory_logs" ON public.inventory_logs FOR ALL TO authenticated USING (public.has_role(auth.uid(), 'admin'));

-- 7. Add tags table if not exists
CREATE TABLE IF NOT EXISTS public.product_tags (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL UNIQUE,
    created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.product_tag_mappings (
    product_id UUID REFERENCES public.products(id) ON DELETE CASCADE,
    tag_id UUID REFERENCES public.product_tags(id) ON DELETE CASCADE,
    PRIMARY KEY (product_id, tag_id)
);

GRANT SELECT, INSERT, UPDATE, DELETE ON public.product_tags TO authenticated;
GRANT ALL ON public.product_tags TO service_role;
GRANT SELECT ON public.product_tags TO anon;

GRANT SELECT, INSERT, UPDATE, DELETE ON public.product_tag_mappings TO authenticated;
GRANT ALL ON public.product_tag_mappings TO service_role;
GRANT SELECT ON public.product_tag_mappings TO anon;

ALTER TABLE public.product_tags ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.product_tag_mappings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read on tags" ON public.product_tags FOR SELECT TO public USING (true);
CREATE POLICY "Allow admin all on tags" ON public.product_tags FOR ALL TO authenticated USING (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Allow public read on tag mappings" ON public.product_tag_mappings FOR SELECT TO public USING (true);
CREATE POLICY "Allow admin all on tag mappings" ON public.product_tag_mappings FOR ALL TO authenticated USING (public.has_role(auth.uid(), 'admin'));
