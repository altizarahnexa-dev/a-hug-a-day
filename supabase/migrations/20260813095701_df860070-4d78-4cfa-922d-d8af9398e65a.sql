-- 1. Try to set search_path for ALL roles we can touch
ALTER ROLE postgres SET search_path TO public, auth, extensions;
ALTER ROLE service_role SET search_path TO public, auth, extensions;

-- 2. Drop and recreate the trigger with extreme simplicity to see if it helps
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
DROP FUNCTION IF EXISTS public.handle_new_user();

CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, auth
AS $$
BEGIN
  -- Empty body to see if the trigger itself is the issue
  RETURN NEW;
END;
$$;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- 3. Grant usage on type to everyone
GRANT USAGE ON TYPE public.app_role TO anon, authenticated, authenticator, service_role, postgres;
