
-- 1. REVERT temporary public write access
DROP POLICY IF EXISTS "Temporary allow public insert" ON public.products;
DROP POLICY IF EXISTS "Temporary allow public update" ON public.products;
DROP POLICY IF EXISTS "Temporary allow public delete" ON public.products;

DROP POLICY IF EXISTS "Temporary allow public insert images" ON public.product_images;
DROP POLICY IF EXISTS "Temporary allow public update images" ON public.product_images;

DROP POLICY IF EXISTS "Temporary allow public insert categories" ON public.categories;
DROP POLICY IF EXISTS "Temporary allow public update categories" ON public.categories;

-- Re-enable clean policies
DROP POLICY IF EXISTS "Allow public read on products_v3" ON public.products;
CREATE POLICY "Allow public read on products_v3" ON public.products FOR SELECT TO public USING (true);

DROP POLICY IF EXISTS "Allow admin all on products_v3" ON public.products;
CREATE POLICY "Allow admin all on products_v3" ON public.products FOR ALL TO authenticated USING (public.has_role(auth.uid(), 'admin'));

DROP POLICY IF EXISTS "Allow public read on images_v3" ON public.product_images;
CREATE POLICY "Allow public read on images_v3" ON public.product_images FOR SELECT TO public USING (true);

DROP POLICY IF EXISTS "Allow admin all on images_v3" ON public.product_images;
CREATE POLICY "Allow admin all on images_v3" ON public.product_images FOR ALL TO authenticated USING (public.has_role(auth.uid(), 'admin'));

-- Cleanup grants
REVOKE ALL ON public.products FROM anon;
REVOKE ALL ON public.product_images FROM anon;
REVOKE ALL ON public.categories FROM anon;
GRANT SELECT ON public.products TO anon;
GRANT SELECT ON public.product_images TO anon;
GRANT SELECT ON public.categories TO anon;

-- Ensure admin has a role record if they exist
DO $$
DECLARE
    admin_id UUID;
BEGIN
    SELECT id INTO admin_id FROM auth.users WHERE email = 'admin@enkindle.com' LIMIT 1;
    IF admin_id IS NOT NULL THEN
        INSERT INTO public.user_roles (user_id, role)
        VALUES (admin_id, 'admin')
        ON CONFLICT (user_id, role) DO NOTHING;
    END IF;
END $$;
