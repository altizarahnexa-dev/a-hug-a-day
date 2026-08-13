-- Grant usage on auth and public schemas explicitly to roles
GRANT USAGE ON SCHEMA public TO anon, authenticated;
GRANT ALL ON ALL TABLES IN SCHEMA public TO authenticated;
GRANT ALL ON ALL SEQUENCES IN SCHEMA public TO authenticated;
GRANT ALL ON ALL FUNCTIONS IN SCHEMA public TO authenticated;

-- Ensure the auth schema is accessible for certain operations if needed by the provider
GRANT USAGE ON SCHEMA auth TO authenticated;
GRANT SELECT ON ALL TABLES IN SCHEMA auth TO authenticated;

-- Ensure the search path is set correctly for roles
ALTER ROLE authenticated SET search_path TO public, auth;
ALTER ROLE anon SET search_path TO public, auth;
