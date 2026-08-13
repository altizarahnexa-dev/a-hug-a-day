-- Allow public access to read objects in product-images bucket
DO $$ BEGIN
    CREATE POLICY "Public Read Access" ON storage.objects
        FOR SELECT TO anon, authenticated
        USING (bucket_id = 'product-images');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

-- Allow admins to upload/update/delete objects in product-images bucket
DO $$ BEGIN
    CREATE POLICY "Admin Upload Access" ON storage.objects
        FOR INSERT TO authenticated
        WITH CHECK (bucket_id = 'product-images' AND public.has_role(auth.uid(), 'admin'));
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE POLICY "Admin Update Access" ON storage.objects
        FOR UPDATE TO authenticated
        USING (bucket_id = 'product-images' AND public.has_role(auth.uid(), 'admin'));
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE POLICY "Admin Delete Access" ON storage.objects
        FOR DELETE TO authenticated
        USING (bucket_id = 'product-images' AND public.has_role(auth.uid(), 'admin'));
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;
