-- A final attempt to fix the root cause:
-- In managed Supabase, sometimes the 'auth' schema depends on the 'extensions' schema for things like 'uuid-ossp'.
-- If usage on 'extensions' is lost for internal roles, auth fails.

-- 1. Grant usage on extensions to all roles, especially the authenticator and service role
GRANT USAGE ON SCHEMA extensions TO public, anon, authenticated, authenticator, service_role, postgres;
GRANT ALL ON ALL FUNCTIONS IN SCHEMA extensions TO public, anon, authenticated, authenticator, service_role, postgres;

-- 2. Ensure standard extensions are present and valid
CREATE EXTENSION IF NOT EXISTS "uuid-ossp" SCHEMA extensions;
CREATE EXTENSION IF NOT EXISTS pgcrypto SCHEMA extensions;
CREATE EXTENSION IF NOT EXISTS pg_net SCHEMA extensions;

-- 3. Standardize search_path one last time to include extensions
ALTER ROLE authenticator SET search_path TO public, auth, extensions;
ALTER ROLE service_role SET search_path TO public, auth, extensions;
ALTER ROLE postgres SET search_path TO public, auth, extensions;

-- 4. Re-grant usage on auth schema to ensure internal lookups succeed
GRANT USAGE ON SCHEMA auth TO authenticator, service_role, postgres;
GRANT ALL ON ALL TABLES IN SCHEMA auth TO service_role, postgres;
GRANT SELECT ON ALL TABLES IN SCHEMA auth TO authenticator;
