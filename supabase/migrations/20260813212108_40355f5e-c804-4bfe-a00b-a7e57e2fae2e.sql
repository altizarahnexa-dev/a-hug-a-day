
-- Storage Policies for 'products' bucket
-- Allow public read access
DROP POLICY IF EXISTS "Public Access" ON storage.objects;
CREATE POLICY "Public Access"
ON storage.objects FOR SELECT
TO public
USING ( bucket_id = 'products' );

-- Allow authenticated admins to upload/update/delete
DROP POLICY IF EXISTS "Admin Upload" ON storage.objects;
CREATE POLICY "Admin Upload"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (
  bucket_id = 'products' 
  AND (public.has_role(auth.uid(), 'admin'))
);

DROP POLICY IF EXISTS "Admin Update" ON storage.objects;
CREATE POLICY "Admin Update"
ON storage.objects FOR UPDATE
TO authenticated
USING (
  bucket_id = 'products' 
  AND (public.has_role(auth.uid(), 'admin'))
);

DROP POLICY IF EXISTS "Admin Delete" ON storage.objects;
CREATE POLICY "Admin Delete"
ON storage.objects FOR DELETE
TO authenticated
USING (
  bucket_id = 'products' 
  AND (public.has_role(auth.uid(), 'admin'))
);

-- Ensure all product-related tables have public read grants and admin all grants
GRANT SELECT ON ALL TABLES IN SCHEMA public TO anon;
GRANT SELECT ON ALL TABLES IN SCHEMA public TO authenticated;
GRANT ALL ON ALL TABLES IN SCHEMA public TO service_role;

-- Specifically ensure admin role can do everything on product tables
GRANT ALL ON public.products TO authenticated;
GRANT ALL ON public.product_images TO authenticated;
GRANT ALL ON public.product_features TO authenticated;
GRANT ALL ON public.product_scent_journey TO authenticated;
GRANT ALL ON public.product_rituals TO authenticated;
GRANT ALL ON public.product_flavors TO authenticated;
GRANT ALL ON public.product_highlights TO authenticated;
GRANT ALL ON public.product_specs TO authenticated;
GRANT ALL ON public.product_perfect_for TO authenticated;
GRANT ALL ON public.product_reviews TO authenticated;
GRANT ALL ON public.product_related TO authenticated;
GRANT ALL ON public.categories TO authenticated;
GRANT ALL ON public.collections TO authenticated;
GRANT ALL ON public.inquiries TO authenticated;
GRANT ALL ON public.product_tags TO authenticated;
GRANT ALL ON public.product_tag_mappings TO authenticated;
GRANT ALL ON public.inventory_logs TO authenticated;
GRANT ALL ON public.user_roles TO authenticated;
GRANT ALL ON public.user_roles TO service_role;
