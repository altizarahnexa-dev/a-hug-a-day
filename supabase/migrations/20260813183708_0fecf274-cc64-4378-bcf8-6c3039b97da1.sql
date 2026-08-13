-- 1. Drop the diagnostic function if it exists to clean up
DROP FUNCTION IF EXISTS public.admin_auth_test();

-- 2. RESET ALL role settings to a known good state (reverting to pure defaults)
ALTER ROLE authenticator RESET search_path;
ALTER ROLE service_role RESET search_path;
ALTER ROLE postgres RESET search_path;
ALTER ROLE anon RESET search_path;
ALTER ROLE authenticated RESET search_path;

-- 3. Re-apply the most standard search_path used by Supabase internally
-- Priority: public, auth, extensions
ALTER ROLE authenticator SET search_path TO public, auth, extensions;
ALTER ROLE service_role SET search_path TO public, auth, extensions;
ALTER ROLE postgres SET search_path TO public, auth, extensions;

-- 4. Re-grant core usage permissions explicitly
GRANT USAGE ON SCHEMA public, auth, extensions TO postgres, service_role, authenticator, authenticated, anon;

-- 5. Force a reload of the search path for the current session and any future ones
-- by using the standard Supabase admin role if we can touch it
DO $$
BEGIN
    EXECUTE 'ALTER ROLE supabase_auth_admin SET search_path TO auth';
EXCEPTION WHEN OTHERS THEN
    RAISE NOTICE 'Could not set search_path for supabase_auth_admin';
END $$;
