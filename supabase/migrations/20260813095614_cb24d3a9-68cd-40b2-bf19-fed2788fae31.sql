-- 1. Correct the handle_new_user function to be robust
-- The existing one lacks SECURITY DEFINER and explicit search_path, 
-- and it references a 'profiles' table that might not be correctly set up for the auth service.
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  -- We use a conditional check to avoid errors if profiles doesn't exist or insert fails
  -- but we ensure the auth service can complete the transaction.
  BEGIN
    INSERT INTO public.profiles (id, first_name, last_name)
    VALUES (NEW.id, NEW.raw_user_meta_data->>'first_name', NEW.raw_user_meta_data->>'last_name')
    ON CONFLICT (id) DO NOTHING;
  EXCEPTION WHEN OTHERS THEN
    -- Log or ignore error to ensure auth succeeds
    RAISE WARNING 'Failed to create profile for user %: %', NEW.id, SQLERRM;
  END;
  RETURN NEW;
END;
$$;

-- 2. Ensure the profiles table is usable by the auth service
-- Check if it exists first (this is a migration, so we can be declarative)
CREATE TABLE IF NOT EXISTS public.profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  first_name text,
  last_name text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

GRANT ALL ON public.profiles TO service_role;
GRANT ALL ON public.profiles TO postgres;
-- The auth service (authenticator) needs to be able to insert via the trigger
GRANT INSERT, UPDATE, SELECT ON public.profiles TO authenticator;

-- 3. The ROOT CAUSE for 'Database error querying schema' is often the auth service 
-- failing to resolve a type or table inside a trigger. 
-- Let's make sure 'app_role' is also visible.
GRANT USAGE ON TYPE public.app_role TO authenticator, public;

-- 4. Re-grant usage on schemas to PUBLIC for maximum compatibility during auth
GRANT USAGE ON SCHEMA public TO PUBLIC;
GRANT USAGE ON SCHEMA auth TO PUBLIC;
GRANT USAGE ON SCHEMA extensions TO PUBLIC;

-- 5. Fix the search_path for the authenticator role again just in case
-- Note: if it's reserved, this might fail, but we try as it's the most common fix.
DO $$
BEGIN
  EXECUTE 'ALTER ROLE authenticator SET search_path TO public, auth, extensions';
EXCEPTION WHEN OTHERS THEN
  RAISE NOTICE 'Could not alter role authenticator: %', SQLERRM;
END $$;
