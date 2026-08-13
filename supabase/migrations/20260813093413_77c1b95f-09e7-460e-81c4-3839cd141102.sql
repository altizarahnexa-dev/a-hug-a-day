-- Reset Search Path for roles
ALTER ROLE authenticator SET search_path TO public, auth;
ALTER ROLE anon SET search_path TO public, auth;
ALTER ROLE authenticated SET search_path TO public, auth;
ALTER ROLE service_role SET search_path TO public, auth;

-- Reset search_path for the database level as well
ALTER DATABASE postgres SET search_path TO public, auth;

-- Ensure schema usages
GRANT USAGE ON SCHEMA public TO anon, authenticated, service_role;
GRANT USAGE ON SCHEMA auth TO anon, authenticated, service_role;

-- Try to fix potential missing search_path in the session
SET search_path TO public, auth;
