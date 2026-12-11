ALTER TABLE public._test_access ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE public._test_access FROM PUBLIC, anon, authenticated;
REVOKE ALL ON SEQUENCE public._test_access_id_seq FROM PUBLIC, anon, authenticated;

DROP POLICY IF EXISTS "Allow public read on products_v2" ON public.products;
CREATE POLICY "Allow public read on products_v2"
ON public.products
FOR SELECT
TO public
USING (is_published IS TRUE);

DROP POLICY IF EXISTS "Allow public read on products_v3" ON public.products;
CREATE POLICY "Allow public read on products_v3"
ON public.products
FOR SELECT
TO public
USING (is_published IS TRUE);

DROP POLICY IF EXISTS "Allow public read on product_reviews" ON public.product_reviews;
CREATE POLICY "Allow public read on product_reviews"
ON public.product_reviews
FOR SELECT
TO public
USING (
  is_approved IS TRUE
  AND EXISTS (
    SELECT 1
    FROM public.products AS p
    WHERE p.id = product_reviews.product_id
      AND p.is_published IS TRUE
  )
);

DROP POLICY IF EXISTS "Allow anyone to insert inquiries" ON public.inquiries;
CREATE POLICY "Allow anyone to insert inquiries"
ON public.inquiries
FOR INSERT
TO public
WITH CHECK (
  product_name IS NOT NULL
  AND length(btrim(product_name)) BETWEEN 1 AND 200
  AND quantity IS NOT NULL
  AND quantity > 0
  AND (price_bdt IS NULL OR price_bdt >= 0)
  AND (message IS NULL OR length(message) <= 4000)
  AND status = 'New'
  AND (
    product_id IS NULL
    OR EXISTS (
      SELECT 1
      FROM public.products AS p
      WHERE p.id = inquiries.product_id
        AND p.is_published IS TRUE
    )
  )
);

DROP POLICY IF EXISTS "Public Access" ON storage.objects;
DROP POLICY IF EXISTS "Public Read Access" ON storage.objects;
CREATE POLICY "Public Read Access"
ON storage.objects
FOR SELECT
TO public
USING (
  bucket_id = 'products'
  AND EXISTS (
    SELECT 1
    FROM public.product_images AS pi
    JOIN public.products AS p ON p.id = pi.product_id
    WHERE pi.image_url = storage.objects.name
      AND p.is_published IS TRUE
  )
);