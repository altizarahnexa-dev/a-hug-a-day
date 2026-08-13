-- Fix Database Error Querying Schema
-- This usually happens because the auth schema cannot see the public schema's types
-- or the search_path is restricted.

-- 1. Explicitly set search_path for all relevant roles
ALTER ROLE authenticator SET search_path TO public, auth;
ALTER ROLE anon SET search_path TO public, auth;
ALTER ROLE authenticated SET search_path TO public, auth;
ALTER ROLE service_role SET search_path TO public, auth;

-- 2. Ensure schema usages
GRANT USAGE ON SCHEMA public TO anon, authenticated, service_role;
GRANT USAGE ON SCHEMA auth TO anon, authenticated, service_role;

-- 3. Ensure the admin user exists and has the role
DO $$
DECLARE
  v_user_id UUID;
BEGIN
  -- Get the admin user ID
  SELECT id INTO v_user_id FROM auth.users WHERE email = 'admin@enkindle.com';
  
  IF v_user_id IS NOT NULL THEN
    -- Ensure the user has the 'admin' role in user_roles
    INSERT INTO public.user_roles (user_id, role)
    VALUES (v_user_id, 'admin')
    ON CONFLICT (user_id, role) DO NOTHING;
  END IF;
END $$;

-- 4. Re-verify the has_role function
CREATE OR REPLACE FUNCTION public.has_role(_user_id uuid, _role public.app_role)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.user_roles
    WHERE user_id = _user_id
      AND role = _role
  );
$$;

GRANT EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) TO authenticated, service_role;
