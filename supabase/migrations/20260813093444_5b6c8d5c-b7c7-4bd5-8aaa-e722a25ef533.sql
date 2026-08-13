-- Final Attempt: Standard Supabase Schema Access Permissions
-- Some Supabase environments require specific grants to the auth schema for the auth system to work.

-- 1. Grant usage on schemas
GRANT USAGE ON SCHEMA public TO anon, authenticated, service_role, postgres;
GRANT USAGE ON SCHEMA auth TO anon, authenticated, service_role, postgres;

-- 2. Grant access to all tables in auth schema to the service role (which auth uses)
GRANT ALL ON ALL TABLES IN SCHEMA auth TO service_role, postgres;
GRANT ALL ON ALL SEQUENCES IN SCHEMA auth TO service_role, postgres;
GRANT ALL ON ALL FUNCTIONS IN SCHEMA auth TO service_role, postgres;

-- 3. Grant access to all tables in public schema to roles
GRANT ALL ON ALL TABLES IN SCHEMA public TO authenticated, service_role, postgres;
GRANT SELECT ON ALL TABLES IN SCHEMA public TO anon;

-- 4. Specifically ensure user_roles and app_role type are accessible
GRANT USAGE ON TYPE public.app_role TO anon, authenticated, service_role, postgres;
GRANT SELECT ON public.user_roles TO anon, authenticated, service_role, postgres;

-- 5. Set search_path globally
ALTER ROLE authenticator SET search_path TO public, auth, extensions;
ALTER ROLE postgres SET search_path TO public, auth, extensions;
ALTER ROLE service_role SET search_path TO public, auth, extensions;
