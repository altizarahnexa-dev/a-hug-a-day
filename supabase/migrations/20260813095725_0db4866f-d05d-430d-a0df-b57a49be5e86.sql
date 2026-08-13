-- 1. DROP THE TRIGGER ON auth.users COMPLETELY
-- This is a drastic measure to see if ANY trigger on auth.users is causing the 500.
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;

-- 2. Drop the handle_new_user function too
DROP FUNCTION IF EXISTS public.handle_new_user();

-- 3. Check for any other triggers on auth.users
SELECT tgname FROM pg_trigger WHERE tgrelid = 'auth.users'::regclass;

-- 4. Check the search_path for the authenticator role specifically again
SELECT rolname, rolconfig FROM pg_roles WHERE rolname = 'authenticator';
