-- 1. Create helper functions for the repair process (SECURITY DEFINER to bypass RLS)
CREATE OR REPLACE FUNCTION public.repair_admin_account(admin_email TEXT, admin_password TEXT)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, auth, extensions
AS $$
DECLARE
    old_id UUID;
    new_id UUID;
    result JSONB;
BEGIN
    -- Get old ID
    SELECT id INTO old_id FROM auth.users WHERE email = admin_email;
    
    -- 1. Delete old record (if exists)
    IF old_id IS NOT NULL THEN
        DELETE FROM auth.identities WHERE user_id = old_id;
        DELETE FROM auth.users WHERE id = old_id;
    END IF;
    
    -- The actual creation should happen via the Auth API to ensure hash generation
    -- So we will just clean up and let the client recreate.
    
    RETURN jsonb_build_object('success', true, 'old_id', old_id);
END;
$$;

GRANT EXECUTE ON FUNCTION public.repair_admin_account(TEXT, TEXT) TO service_role, authenticated, anon;

-- 2. Create a function to force confirm a user and map roles
CREATE OR REPLACE FUNCTION public.finalize_admin_repair(new_uuid UUID)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, auth, extensions
AS $$
BEGIN
    -- Force confirm
    UPDATE auth.users 
    SET 
        email_confirmed_at = now(),
        confirmed_at = now(),
        last_sign_in_at = now()
    WHERE id = new_uuid;
    
    -- Cleanup any existing mappings for this ID to be sure
    DELETE FROM public.user_roles WHERE user_id = new_uuid;
    DELETE FROM public.profiles WHERE id = new_uuid;
    
    -- Map roles
    INSERT INTO public.user_roles (user_id, role) VALUES (new_uuid, 'admin');
    INSERT INTO public.profiles (id, first_name, last_name) 
    VALUES (new_uuid, 'Admin', 'Atelier');
    
    RETURN jsonb_build_object('success', true, 'new_id', new_uuid);
END;
$$;

GRANT EXECUTE ON FUNCTION public.finalize_admin_repair(UUID) TO service_role, authenticated, anon;
