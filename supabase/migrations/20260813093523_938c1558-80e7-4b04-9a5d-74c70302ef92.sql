-- 1. Ensure extensions schema usage
GRANT USAGE ON SCHEMA extensions TO anon, authenticated, service_role, postgres;

-- 2. Ensure authenticator can access all required objects
GRANT ALL ON SCHEMA auth TO authenticator, service_role, postgres;
GRANT ALL ON SCHEMA public TO authenticator, service_role, postgres;

-- 3. Reset search_path once more with extensions
ALTER ROLE authenticator SET search_path TO public, auth, extensions;
ALTER ROLE postgres SET search_path TO public, auth, extensions;
ALTER ROLE service_role SET search_path TO public, auth, extensions;
ALTER ROLE anon SET search_path TO public, auth, extensions;
ALTER ROLE authenticated SET search_path TO public, auth, extensions;
