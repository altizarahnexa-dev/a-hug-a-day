-- The previous attempt at setting search_path might not have been broad enough 
-- or failed to propagate to the Supabase Auth internal role.
-- Let's try to set it specifically for the internal auth admin role if possible,
-- although usually 'authenticator' and 'postgres' cover it.

-- Let's also check if there are any broken views in public that might be scanned.
-- Sometimes Supabase Auth scans the public schema for types or views.

-- 1. Reset and broad grant
GRANT USAGE ON SCHEMA public, auth, extensions TO postgres, service_role, authenticator, authenticated, anon;
GRANT ALL ON ALL TABLES IN SCHEMA public TO postgres, service_role;

-- 2. Try an even broader search path for the main roles
ALTER ROLE authenticator SET search_path TO auth, public, extensions;
ALTER ROLE service_role SET search_path TO auth, public, extensions;
ALTER ROLE postgres SET search_path TO auth, public, extensions;

-- 3. Check for any 'profiles' or 'user_roles' dependencies
-- If the auth service is trying to access these but fails due to a missing type or something.
GRANT SELECT ON public.user_roles TO authenticated, anon, authenticator;
GRANT SELECT ON public.profiles TO authenticated, anon, authenticator;

-- 4. Re-check the search path for the specific auth admin role if it's visible
-- (Usually managed by Supabase, but let's try to influence it)
DO $$
BEGIN
    EXECUTE 'ALTER ROLE supabase_auth_admin SET search_path TO auth, public, extensions';
EXCEPTION WHEN OTHERS THEN
    RAISE NOTICE 'Could not set search_path for supabase_auth_admin';
END $$;
