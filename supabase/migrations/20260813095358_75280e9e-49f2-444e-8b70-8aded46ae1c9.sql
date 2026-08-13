-- 1. Force search_path for all relevant roles at the database/role level
ALTER ROLE authenticator SET search_path TO public, auth, extensions;
ALTER ROLE service_role SET search_path TO public, auth, extensions;
ALTER ROLE authenticated SET search_path TO public, auth, extensions;
ALTER ROLE anon SET search_path TO public, auth, extensions;

-- 2. Explicitly Grant USAGE on schemas to EVERYONE involved
GRANT USAGE ON SCHEMA public TO anon, authenticated, authenticator, service_role;
GRANT USAGE ON SCHEMA auth TO anon, authenticated, authenticator, service_role;
GRANT USAGE ON SCHEMA extensions TO anon, authenticated, authenticator, service_role;

-- 3. Ensure the auth service can see the types and tables in public
GRANT SELECT ON public.user_roles TO authenticator, service_role;
GRANT USAGE ON TYPE public.app_role TO authenticator, service_role;

-- 4. Re-verify the has_role function to ensure it doesn't break during auth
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
