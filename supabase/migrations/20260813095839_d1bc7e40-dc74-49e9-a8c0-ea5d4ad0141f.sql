-- 1. Try to set the search_path to just 'public'
ALTER ROLE authenticator SET search_path TO public;
ALTER ROLE service_role SET search_path TO public;
ALTER ROLE postgres SET search_path TO public;

-- 2. Grant usage on ALL schemas TO PUBLIC role AGAIN
GRANT USAGE ON SCHEMA public, auth, extensions TO PUBLIC;

-- 3. Check for any custom functions in 'auth' schema specifically
SELECT proname, prosrc FROM pg_proc WHERE pronamespace = 'auth'::regnamespace;

-- 4. Check for any custom tables in 'auth' schema specifically
SELECT tablename FROM pg_tables WHERE schemaname = 'auth';
