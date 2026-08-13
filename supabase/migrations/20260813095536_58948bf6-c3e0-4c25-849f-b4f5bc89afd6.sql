-- 1. Try to set search_path at the database level using a migration
ALTER DATABASE postgres SET search_path TO public, auth, extensions;

-- 2. Explicitly Grant USAGE on ALL schemas to EVERY role
GRANT USAGE ON SCHEMA public, auth, extensions TO anon, authenticated, authenticator, service_role, postgres;

-- 3. Check for any triggers on auth.users with extreme detail
SELECT 
    tgname, 
    tgrelid::regclass as table_name, 
    tgfoid::regprocedure as function_name,
    tgenabled
FROM pg_trigger 
WHERE tgrelid = 'auth.users'::regclass;
