-- Comprehensive Schema and Auth Repair
-- Goal: Fix the "Database error querying schema" by ensuring 
-- PostgREST and Auth can correctly resolve objects.

-- 1. Reset everything to a clean slate regarding search_path
ALTER ROLE authenticator SET search_path TO public, auth, extensions;
ALTER ROLE anon SET search_path TO public, auth, extensions;
ALTER ROLE authenticated SET search_path TO public, auth, extensions;
ALTER ROLE service_role SET search_path TO public, auth, extensions;

-- 2. Ensure schemas are usable
GRANT USAGE ON SCHEMA public TO anon, authenticated, service_role;
GRANT USAGE ON SCHEMA auth TO anon, authenticated, service_role;
GRANT USAGE ON SCHEMA extensions TO anon, authenticated, service_role;

-- 3. Grant access to common types
GRANT USAGE ON TYPE public.app_role TO anon, authenticated, service_role;

-- 4. Re-grant permissions on tables to ensure the UI checks don't fail later
GRANT SELECT ON public.user_roles TO anon, authenticated, service_role;
GRANT SELECT ON public.products TO anon, authenticated, service_role;
GRANT SELECT ON public.inquiries TO anon, authenticated, service_role;

-- 5. Fix the search_path on the function level
CREATE OR REPLACE FUNCTION public.has_role(_user_id uuid, _role public.app_role)
RETURNS boolean
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1
    FROM public.user_roles
    WHERE user_id = _user_id
      AND role = _role
  );
END;
$$;

-- 6. Ensure the admin user exists in auth.users and has the role
-- We'll try to use a more robust check.
DO $$
DECLARE
    admin_id uuid;
BEGIN
    -- Try to find the user
    SELECT id INTO admin_id FROM auth.users WHERE email = 'admin@enkindle.com';
    
    IF admin_id IS NOT NULL THEN
        -- Ensure the role exists in user_roles
        IF NOT EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = admin_id AND role = 'admin') THEN
            INSERT INTO public.user_roles (user_id, role) VALUES (admin_id, 'admin');
        END IF;
    END IF;
END $$;

-- 7. Grant EXECUTE on common functions
GRANT EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) TO anon, authenticated, service_role;
