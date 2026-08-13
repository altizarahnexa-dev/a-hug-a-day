-- 1. Correct the search_path to the absolute minimum required by Supabase
-- Often it's just 'public' or 'auth, public'. 
-- Let's try 'auth, public' as the first schema is the priority.
ALTER ROLE authenticator SET search_path TO auth, public;
ALTER ROLE service_role SET search_path TO auth, public;
ALTER ROLE postgres SET search_path TO auth, public;

-- 2. Grant usage on ALL schemas TO PUBLIC role
-- This is a broad stroke to ensure no permission issues.
GRANT USAGE ON SCHEMA public, auth, extensions TO PUBLIC;

-- 3. Check for any other reserved objects in public
SELECT * FROM pg_type WHERE typnamespace = 'public'::regnamespace;

-- 4. Check for any roles that might be missing standard permissions
SELECT rolname, rolsuper, rolinherit, rolcreaterole, rolcreatedb, rolcanlogin, rolreplication, rolconnlimit, rolpassword, rolvaliduntil, rolbypassrls, rolconfig FROM pg_roles WHERE rolname IN ('supabase_auth_admin', 'authenticator');
