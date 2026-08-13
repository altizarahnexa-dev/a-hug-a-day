-- 1. Try to set the search_path to just 'public, auth' (minimal)
-- to see if 'extensions' or something else in there is causing a resolution issue.
ALTER ROLE authenticator SET search_path TO public, auth;
ALTER ROLE service_role SET search_path TO public, auth;
ALTER ROLE postgres SET search_path TO public, auth;

-- 2. Ensure ALL objects in public that the auth service might hit are standard
-- We already dropped the trigger, so it shouldn't be hitting anything custom.

-- 3. Check for any views in auth that might be broken
SELECT table_name FROM information_schema.views WHERE table_schema = 'auth';

-- 4. Check for any other constraints on auth.users that might be cross-schema
SELECT
    conname,
    pg_get_constraintdef(oid)
FROM pg_constraint
WHERE conrelid = 'auth.users'::regclass;
