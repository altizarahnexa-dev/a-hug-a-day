-- Final CMS sub-tables and policies

-- 1. Create missing table
CREATE TABLE IF NOT EXISTS public.product_perfect_for (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    product_id UUID REFERENCES public.products(id) ON DELETE CASCADE NOT NULL,
    content TEXT NOT NULL,
    sort_order INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT now()
);

-- 2. Grants for all product-related tables
GRANT SELECT ON public.product_rituals TO public;
GRANT ALL ON public.product_rituals TO authenticated;
GRANT ALL ON public.product_rituals TO service_role;

GRANT SELECT ON public.product_flavors TO public;
GRANT ALL ON public.product_flavors TO authenticated;
GRANT ALL ON public.product_flavors TO service_role;

GRANT SELECT ON public.product_highlights TO public;
GRANT ALL ON public.product_highlights TO authenticated;
GRANT ALL ON public.product_highlights TO service_role;

GRANT SELECT ON public.product_specs TO public;
GRANT ALL ON public.product_specs TO authenticated;
GRANT ALL ON public.product_specs TO service_role;

GRANT SELECT ON public.product_perfect_for TO public;
GRANT ALL ON public.product_perfect_for TO authenticated;
GRANT ALL ON public.product_perfect_for TO service_role;

GRANT SELECT ON public.product_reviews TO public;
GRANT ALL ON public.product_reviews TO authenticated;
GRANT ALL ON public.product_reviews TO service_role;

GRANT SELECT ON public.product_related TO public;
GRANT ALL ON public.product_related TO authenticated;
GRANT ALL ON public.product_related TO service_role;

-- 3. RLS and Policies for the new table
ALTER TABLE public.product_perfect_for ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Allow public read on product_perfect_for" ON public.product_perfect_for;
DROP POLICY IF EXISTS "Allow admin all on product_perfect_for" ON public.product_perfect_for;
CREATE POLICY "Allow public read on product_perfect_for" ON public.product_perfect_for FOR SELECT TO public USING (true);
CREATE POLICY "Allow admin all on product_perfect_for" ON public.product_perfect_for FOR ALL TO authenticated USING (public.has_role(auth.uid(), 'admin'));

-- 4. Storage Policies (dropping first to be safe)
DROP POLICY IF EXISTS "Public Read Access" ON storage.objects;
DROP POLICY IF EXISTS "Admin Full Access" ON storage.objects;

CREATE POLICY "Public Read Access" ON storage.objects FOR SELECT TO public USING (bucket_id = 'products');
CREATE POLICY "Admin Full Access" ON storage.objects FOR ALL TO authenticated USING (bucket_id = 'products' AND public.has_role(auth.uid(), 'admin'));
