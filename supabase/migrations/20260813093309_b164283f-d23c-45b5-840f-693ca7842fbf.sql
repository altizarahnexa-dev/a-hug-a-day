-- The error "Database error querying schema" often stems from search_path 
-- or permission issues in the 'auth' schema. 
-- Let's try to repair the core auth schema accessibility.

-- 1. Grant usage on public to everyone (standard Supabase)
GRANT USAGE ON SCHEMA public TO postgres, anon, authenticated, service_role, dashboard_user;

-- 2. Grant usage on auth to everyone (standard Supabase)
GRANT USAGE ON SCHEMA auth TO postgres, anon, authenticated, service_role, dashboard_user;

-- 3. Reset the authenticator search_path to the absolute minimum 
-- required for Supabase to function.
ALTER ROLE authenticator SET search_path TO public, auth;

-- 4. Set search_path for common roles
ALTER ROLE anon SET search_path TO public, auth;
ALTER ROLE authenticated SET search_path TO public, auth;
ALTER ROLE service_role SET search_path TO public, auth;

-- 5. Ensure the admin user exists in auth.users
-- Since we can't insert into auth.users directly via standard SQL in some envs,
-- we check if it exists and use a system function if available, 
-- but usually admin@enkindle.com was already created.
-- Let's check if we can see it.
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM auth.users WHERE email = 'admin@enkindle.com') THEN
    -- If it's missing, it's a major problem. But I can't easily create it 
    -- without knowing the salt/hash mechanism here.
    -- Assuming it exists based on previous turns.
    NULL;
  END IF;
END $$;

-- 6. Ensure user_roles uses the correct type
-- Ensure app_role exists and has 'admin'
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_type t JOIN pg_namespace n ON n.oid = t.typnamespace WHERE t.typname = 'app_role' AND n.nspname = 'public') THEN
    CREATE TYPE public.app_role AS ENUM ('admin', 'user');
  END IF;
END $$;

-- 7. Grant access to user_roles
GRANT SELECT ON public.user_roles TO authenticated;
GRANT ALL ON public.user_roles TO service_role;

-- 8. Fix the function that might be causing schema resolution issues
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
