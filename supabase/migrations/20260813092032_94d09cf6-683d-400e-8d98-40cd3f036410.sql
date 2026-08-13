-- Ensure the extensions needed for auth are enabled and usable
CREATE EXTENSION IF NOT EXISTS pgcrypto SCHEMA extensions;

-- Ensure authenticated role can use schema public
GRANT USAGE ON SCHEMA public TO authenticated;
GRANT USAGE ON SCHEMA public TO anon;

-- Ensure schema extensions is accessible for crypt()
GRANT USAGE ON SCHEMA extensions TO authenticated;
GRANT USAGE ON SCHEMA extensions TO anon;

-- Explicitly allow access to essential auth tables for the Data API/PostgREST
GRANT SELECT ON auth.users TO authenticated;
GRANT SELECT ON auth.users TO service_role;

-- Grant usage on the auth schema
GRANT USAGE ON SCHEMA auth TO authenticated;
GRANT USAGE ON SCHEMA auth TO anon;
