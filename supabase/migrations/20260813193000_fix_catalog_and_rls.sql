-- 1. Ensure RLS policies for products allow service_role and authenticated admins
-- The existing policies might be too restrictive or have recursive issues.

-- Drop old policies to ensure a clean state for products
DROP POLICY IF EXISTS "Allow public read on products" ON public.products;
DROP POLICY IF EXISTS "Allow admin all on products" ON public.products;
DROP POLICY IF EXISTS "Admins can select all rows" ON public.products;

-- Public read access
CREATE POLICY "Allow public read on products" ON public.products 
FOR SELECT TO public USING (true);

-- Admin full access using the has_role security definer function
CREATE POLICY "Allow admin all on products" ON public.products 
FOR ALL TO authenticated USING (public.has_role(auth.uid(), 'admin'));

-- 2. Repair categories RLS just in case
DROP POLICY IF EXISTS "Allow public read on categories" ON public.categories;
DROP POLICY IF EXISTS "Allow admin all on categories" ON public.categories;
CREATE POLICY "Allow public read on categories" ON public.categories FOR SELECT TO public USING (true);
CREATE POLICY "Allow admin all on categories" ON public.categories FOR ALL TO authenticated USING (public.has_role(auth.uid(), 'admin'));

-- 3. Repair product_images RLS
ALTER TABLE public.product_images ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Allow public read on product_images" ON public.product_images;
DROP POLICY IF EXISTS "Allow admin all on product_images" ON public.product_images;
CREATE POLICY "Allow public read on product_images" ON public.product_images FOR SELECT TO public USING (true);
CREATE POLICY "Allow admin all on product_images" ON public.product_images FOR ALL TO authenticated USING (public.has_role(auth.uid(), 'admin'));

-- 4. Set search_path globally for consistency
ALTER DATABASE postgres SET search_path TO public, auth, extensions;

-- 5. GRANTS for service_role (crucial for admin scripts and internal tools)
GRANT ALL ON public.products TO service_role;
GRANT ALL ON public.categories TO service_role;
GRANT ALL ON public.product_images TO service_role;
GRANT ALL ON public.collections TO service_role;
GRANT ALL ON public.product_features TO service_role;
GRANT ALL ON public.product_scent_journey TO service_role;
GRANT ALL ON public.product_specs TO service_role;
GRANT ALL ON public.product_perfect_for TO service_role;

-- 6. Add unique constraint on slug if not present (to allow upsert)
DO $$ 
BEGIN 
    IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'products_slug_key') THEN
        ALTER TABLE public.products ADD CONSTRAINT products_slug_key UNIQUE (slug);
    END IF;
END $$;

-- 7. Add unique constraint on product_id + image_type for image upsert
DO $$ 
BEGIN 
    IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'product_images_product_id_image_type_key') THEN
        ALTER TABLE public.product_images ADD CONSTRAINT product_images_product_id_image_type_key UNIQUE (product_id, image_type);
    END IF;
END $$;
