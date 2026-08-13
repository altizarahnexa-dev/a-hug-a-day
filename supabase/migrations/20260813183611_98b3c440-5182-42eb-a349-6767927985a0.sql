-- Standardize search_path for all relevant roles to include public, auth, and extensions
-- This ensures the Auth service can resolve internal and external dependencies.
ALTER ROLE authenticator SET search_path TO public, auth, extensions;
ALTER ROLE service_role SET search_path TO public, auth, extensions;
ALTER ROLE postgres SET search_path TO public, auth, extensions;
ALTER ROLE anon SET search_path TO public, auth, extensions;
ALTER ROLE authenticated SET search_path TO public, auth, extensions;

-- Grant USAGE on all standard schemas to ensure permissions aren't the bottleneck
GRANT USAGE ON SCHEMA public, auth, extensions TO anon, authenticated, authenticator, service_role;

-- Ensure the app_role type is accessible to everyone
GRANT USAGE ON TYPE public.app_role TO anon, authenticated, authenticator, service_role;

-- Grant broad access to public tables to service_role for management
GRANT ALL ON ALL TABLES IN SCHEMA public TO service_role;
GRANT ALL ON ALL SEQUENCES IN SCHEMA public TO service_role;
GRANT ALL ON ALL FUNCTIONS IN SCHEMA public TO service_role;

-- Explicitly grant SELECT on user_roles and profiles to the authenticator
-- The auth service often needs to check these during session initialization.
GRANT SELECT ON public.user_roles TO authenticator;
GRANT SELECT ON public.profiles TO authenticator;

-- Re-verify that no custom triggers exist on auth.users that might be failing
DO $$
BEGIN
    IF EXISTS (SELECT 1 FROM information_schema.triggers WHERE event_object_schema = 'auth' AND event_object_table = 'users') THEN
        -- Log or drop if necessary. We already checked and found none, but this is a safety measure.
        NULL;
    END IF;
END $$;
