-- 1. Try to set search_path for the current DATABASE context
-- While ALTER ROLE is restricted for some roles, ALTER DATABASE might be allowed for the project database.
DO $$ 
BEGIN
  EXECUTE 'ALTER DATABASE ' || current_database() || ' SET search_path TO public, auth, extensions';
END $$;

-- 2. Explicitly Grant USAGE on public schema to EVERYONE involved again
GRANT USAGE ON SCHEMA public TO anon, authenticated, authenticator, service_role, postgres;
GRANT USAGE ON SCHEMA auth TO anon, authenticated, authenticator, service_role, postgres;
GRANT USAGE ON SCHEMA extensions TO anon, authenticated, authenticator, service_role, postgres;

-- 3. Ensure the auth service can see the types and tables in public explicitly
GRANT SELECT ON public.user_roles TO authenticator, service_role, postgres;
GRANT USAGE ON TYPE public.app_role TO authenticator, service_role, postgres;

-- 4. Re-verify the has_role function with a hardcoded schema for the type
-- This ensures that even if search_path fails, the type resolution is explicit.
CREATE OR REPLACE FUNCTION public.has_role(_user_id uuid, _role public.app_role)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.user_roles
    WHERE user_id = _user_id
      AND role = _role
  );
$$;

-- 5. Check if there are any orphaned or broken objects in public that might be interfering
SELECT * FROM pg_type WHERE typname = 'app_role' AND typnamespace != 'public'::regnamespace;
