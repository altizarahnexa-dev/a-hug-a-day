-- 1. Try to set the search_path to just 'auth' (only auth)
ALTER ROLE authenticator SET search_path TO auth;
ALTER ROLE service_role SET search_path TO auth;
ALTER ROLE postgres SET search_path TO auth;

-- 2. Check for any non-standard schemas
SELECT nspname FROM pg_namespace WHERE nspname NOT LIKE 'pg_%' AND nspname != 'information_schema';

-- 3. Check for any cross-schema foreign keys in 'auth' schema specifically again
SELECT
    conname,
    conrelid::regclass,
    pg_get_constraintdef(oid)
FROM pg_constraint
WHERE connamespace = 'auth'::regnamespace;
