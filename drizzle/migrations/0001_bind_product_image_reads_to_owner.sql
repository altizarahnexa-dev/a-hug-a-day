DROP POLICY IF EXISTS "Public Read Access" ON storage.objects;
CREATE POLICY "Public Read Access"
ON storage.objects
FOR SELECT
TO public
USING (
  bucket_id = 'products'
  AND (
    owner_id = (SELECT auth.uid()::text)
    OR EXISTS (
      SELECT 1
      FROM public.product_images AS pi
      JOIN public.products AS p ON p.id = pi.product_id
      WHERE pi.image_url = storage.objects.name
        AND p.is_published IS TRUE
    )
  )
);