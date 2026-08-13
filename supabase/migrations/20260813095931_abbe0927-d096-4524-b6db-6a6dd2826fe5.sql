-- 1. Correct the search_path to 'public, auth'
ALTER ROLE authenticator SET search_path TO public, auth;
ALTER ROLE service_role SET search_path TO public, auth;
ALTER ROLE postgres SET search_path TO public, auth;

-- 2. Restore the trigger with extreme care
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id)
  VALUES (NEW.id)
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- 3. Grant usage on type to everyone
GRANT USAGE ON TYPE public.app_role TO anon, authenticated, authenticator, service_role, postgres;
