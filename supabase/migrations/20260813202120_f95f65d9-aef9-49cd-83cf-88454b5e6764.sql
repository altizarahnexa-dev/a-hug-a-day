-- Enkindle Product CMS Production Upgrade

-- 1. Enhance products table with more editorial and control fields
ALTER TABLE public.products ADD COLUMN IF NOT EXISTS editorial_story TEXT;
ALTER TABLE public.products ADD COLUMN IF NOT EXISTS ritual_title TEXT DEFAULT 'Ritual Guide';
ALTER TABLE public.products ADD COLUMN IF NOT EXISTS ritual_subtitle TEXT DEFAULT 'How to experience the essence';
ALTER TABLE public.products ADD COLUMN IF NOT EXISTS ritual_instructions TEXT;
ALTER TABLE public.products ADD COLUMN IF NOT EXISTS why_love_it_title TEXT DEFAULT 'Why You''ll Love It';
ALTER TABLE public.products ADD COLUMN IF NOT EXISTS why_love_it_points TEXT[]; -- Simplified for simple bullets, or use separate table if needed. Let's use a separate table for maximum flexibility as per plan.
ALTER TABLE public.products ADD COLUMN IF NOT EXISTS cta_text TEXT DEFAULT 'Order via WhatsApp';
ALTER TABLE public.products ADD COLUMN IF NOT EXISTS whatsapp_message TEXT;

-- Visibility Controls
ALTER TABLE public.products ADD COLUMN IF NOT EXISTS show_description BOOLEAN DEFAULT true;
ALTER TABLE public.products ADD COLUMN IF NOT EXISTS show_scent_journey BOOLEAN DEFAULT true;
ALTER TABLE public.products ADD COLUMN IF NOT EXISTS show_ritual_guide BOOLEAN DEFAULT true;
ALTER TABLE public.products ADD COLUMN IF NOT EXISTS show_premium_details BOOLEAN DEFAULT true;
ALTER TABLE public.products ADD COLUMN IF NOT EXISTS show_editorial_story BOOLEAN DEFAULT true;
ALTER TABLE public.products ADD COLUMN IF NOT EXISTS show_flavor_list BOOLEAN DEFAULT true;
ALTER TABLE public.products ADD COLUMN IF NOT EXISTS show_why_love_it BOOLEAN DEFAULT true;
ALTER TABLE public.products ADD COLUMN IF NOT EXISTS show_specs BOOLEAN DEFAULT true;
ALTER TABLE public.products ADD COLUMN IF NOT EXISTS show_perfect_for BOOLEAN DEFAULT true;
ALTER TABLE public.products ADD COLUMN IF NOT EXISTS show_reviews BOOLEAN DEFAULT true;
ALTER TABLE public.products ADD COLUMN IF NOT EXISTS show_related BOOLEAN DEFAULT true;

-- 2. Enhanced Image Management
DO $$ 
BEGIN 
    IF NOT EXISTS (SELECT 1 FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_NAME = 'product_images' AND COLUMN_NAME = 'is_primary') THEN
        ALTER TABLE public.product_images ADD COLUMN is_primary BOOLEAN DEFAULT false;
    END IF;
END $$;

-- 3. Ritual Steps Table (Enhanced)
CREATE TABLE IF NOT EXISTS public.product_rituals (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    product_id UUID REFERENCES public.products(id) ON DELETE CASCADE NOT NULL,
    title TEXT NOT NULL,
    description TEXT,
    icon_name TEXT,
    sort_order INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT now()
);

-- 4. Flavor List Table (Product-Aware)
CREATE TABLE IF NOT EXISTS public.product_flavors (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    product_id UUID REFERENCES public.products(id) ON DELETE CASCADE NOT NULL,
    name TEXT NOT NULL,
    category_label TEXT,
    notes TEXT,
    display_number TEXT,
    sort_order INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT now()
);

-- 5. Why You'll Love It Points
CREATE TABLE IF NOT EXISTS public.product_highlights (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    product_id UUID REFERENCES public.products(id) ON DELETE CASCADE NOT NULL,
    content TEXT NOT NULL,
    sort_order INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT now()
);

-- 6. Reviews Table
CREATE TABLE IF NOT EXISTS public.product_reviews (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    product_id UUID REFERENCES public.products(id) ON DELETE CASCADE NOT NULL,
    customer_name TEXT NOT NULL,
    customer_role TEXT,
    review_text TEXT NOT NULL,
    rating DECIMAL(2,1) DEFAULT 5.0,
    avatar_url TEXT,
    is_verified BOOLEAN DEFAULT false,
    is_approved BOOLEAN DEFAULT true,
    sort_order INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT now()
);

-- 7. Related Products (Manual Mapping)
CREATE TABLE IF NOT EXISTS public.product_related (
    product_id UUID REFERENCES public.products(id) ON DELETE CASCADE NOT NULL,
    related_id UUID REFERENCES public.products(id) ON DELETE CASCADE NOT NULL,
    sort_order INTEGER DEFAULT 0,
    PRIMARY KEY (product_id, related_id)
);

-- 8. Enable RLS and GRANTS
ALTER TABLE public.product_rituals ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.product_flavors ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.product_highlights ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.product_reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.product_related ENABLE ROW LEVEL SECURITY;

GRANT SELECT ON public.product_rituals TO public;
GRANT ALL ON public.product_rituals TO authenticated;
GRANT ALL ON public.product_rituals TO service_role;

GRANT SELECT ON public.product_flavors TO public;
GRANT ALL ON public.product_flavors TO authenticated;
GRANT ALL ON public.product_flavors TO service_role;

GRANT SELECT ON public.product_highlights TO public;
GRANT ALL ON public.product_highlights TO authenticated;
GRANT ALL ON public.product_highlights TO service_role;

GRANT SELECT ON public.product_reviews TO public;
GRANT ALL ON public.product_reviews TO authenticated;
GRANT ALL ON public.product_reviews TO service_role;

GRANT SELECT ON public.product_related TO public;
GRANT ALL ON public.product_related TO authenticated;
GRANT ALL ON public.product_related TO service_role;

-- 9. Policies
CREATE POLICY "Allow public read on product_rituals" ON public.product_rituals FOR SELECT TO public USING (true);
CREATE POLICY "Allow admin all on product_rituals" ON public.product_rituals FOR ALL TO authenticated USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Allow public read on product_flavors" ON public.product_flavors FOR SELECT TO public USING (true);
CREATE POLICY "Allow admin all on product_flavors" ON public.product_flavors FOR ALL TO authenticated USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Allow public read on product_highlights" ON public.product_highlights FOR SELECT TO public USING (true);
CREATE POLICY "Allow admin all on product_highlights" ON public.product_highlights FOR ALL TO authenticated USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Allow public read on product_reviews" ON public.product_reviews FOR SELECT TO public USING (true);
CREATE POLICY "Allow admin all on product_reviews" ON public.product_reviews FOR ALL TO authenticated USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Allow public read on product_related" ON public.product_related FOR SELECT TO public USING (true);
CREATE POLICY "Allow admin all on product_related" ON public.product_related FOR ALL TO authenticated USING (public.has_role(auth.uid(), 'admin'));
