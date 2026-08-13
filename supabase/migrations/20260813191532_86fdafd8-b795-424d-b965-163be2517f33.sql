
-- Supabase SQL does not support CREATE POLICY IF NOT EXISTS
-- We drop first then create

-- Public read access
DROP POLICY IF EXISTS "Allow public read on products_v2" ON public.products;
CREATE POLICY "Allow public read on products_v2" ON public.products 
FOR SELECT TO public USING (true);

-- Admin full access
DROP POLICY IF EXISTS "Allow admin all on products_v2" ON public.products;
CREATE POLICY "Allow admin all on products_v2" ON public.products 
FOR ALL TO authenticated USING (public.has_role(auth.uid(), 'admin'));

-- Public read on images
DROP POLICY IF EXISTS "Allow public read on product_images_v2" ON public.product_images;
CREATE POLICY "Allow public read on product_images_v2" ON public.product_images 
FOR SELECT TO public USING (true);

-- Admin all on images
DROP POLICY IF EXISTS "Allow admin all on product_images_v2" ON public.product_images;
CREATE POLICY "Allow admin all on product_images_v2" ON public.product_images 
FOR ALL TO authenticated USING (public.has_role(auth.uid(), 'admin'));

GRANT ALL ON public.products TO service_role;
GRANT ALL ON public.categories TO service_role;
GRANT ALL ON public.product_images TO service_role;

-- Unique constraints for upsert
DO $$ 
BEGIN 
    IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'products_slug_key_manual') THEN
        ALTER TABLE public.products ADD CONSTRAINT products_slug_key_manual UNIQUE (slug);
    END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'product_images_upsert_key') THEN
        ALTER TABLE public.product_images ADD CONSTRAINT product_images_upsert_key UNIQUE (product_id, image_type);
    END IF;
END $$;
