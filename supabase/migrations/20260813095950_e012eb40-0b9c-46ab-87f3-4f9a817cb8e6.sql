-- 1. Try to set the search_path to the default Supabase recommended value
-- Sometimes 'public, auth, extensions' is the only one that works for the internal components
ALTER ROLE authenticator SET search_path TO public, auth, extensions;
ALTER ROLE service_role SET search_path TO public, auth, extensions;
ALTER ROLE postgres SET search_path TO public, auth, extensions;

-- 2. Check for any extensions that might be in a weird state
SELECT * FROM pg_extension;
