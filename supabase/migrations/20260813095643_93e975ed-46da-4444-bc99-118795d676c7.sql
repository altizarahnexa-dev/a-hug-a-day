-- 1. Correct the handle_new_user function to be robust and use explicit schema naming for everything
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, auth
AS $$
BEGIN
  -- Explicitly reference the table with schema
  BEGIN
    INSERT INTO public.profiles (id, first_name, last_name)
    VALUES (NEW.id, NEW.raw_user_meta_data->>'first_name', NEW.raw_user_meta_data->>'last_name')
    ON CONFLICT (id) DO NOTHING;
  EXCEPTION WHEN OTHERS THEN
    RAISE WARNING 'Failed to create profile: %', SQLERRM;
  END;
  RETURN NEW;
END;
$$;

-- 2. Revoke any usage on auth from non-admin roles if it was granted incorrectly
-- But keep it for service_role and authenticator
REVOKE ALL ON SCHEMA auth FROM anon, authenticated;
GRANT USAGE ON SCHEMA auth TO authenticator, service_role;

-- 3. Check for any triggers on auth.users AGAIN
-- I want to be 100% sure I didn't miss any other trigger.
SELECT tgname, tgfoid::regprocedure FROM pg_trigger WHERE tgrelid = 'auth.users'::regclass;
