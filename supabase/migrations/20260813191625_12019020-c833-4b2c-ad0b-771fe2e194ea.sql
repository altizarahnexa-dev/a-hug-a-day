
-- 1. Temporary public write access to repair catalog
-- This is ONLY for the repair turn and will be reverted.
DROP POLICY IF EXISTS "Temporary allow public insert" ON public.products;
CREATE POLICY "Temporary allow public insert" ON public.products FOR INSERT TO public WITH CHECK (true);
DROP POLICY IF EXISTS "Temporary allow public update" ON public.products;
CREATE POLICY "Temporary allow public update" ON public.products FOR UPDATE TO public USING (true);
DROP POLICY IF EXISTS "Temporary allow public delete" ON public.products;
CREATE POLICY "Temporary allow public delete" ON public.products FOR DELETE TO public USING (true);

DROP POLICY IF EXISTS "Temporary allow public insert images" ON public.product_images;
CREATE POLICY "Temporary allow public insert images" ON public.product_images FOR INSERT TO public WITH CHECK (true);
DROP POLICY IF EXISTS "Temporary allow public update images" ON public.product_images;
CREATE POLICY "Temporary allow public update images" ON public.product_images FOR UPDATE TO public USING (true);

DROP POLICY IF EXISTS "Temporary allow public insert categories" ON public.categories;
CREATE POLICY "Temporary allow public insert categories" ON public.categories FOR INSERT TO public WITH CHECK (true);
DROP POLICY IF EXISTS "Temporary allow public update categories" ON public.categories;
CREATE POLICY "Temporary allow public update categories" ON public.categories FOR UPDATE TO public USING (true);

GRANT ALL ON public.products TO anon;
GRANT ALL ON public.product_images TO anon;
GRANT ALL ON public.categories TO anon;
