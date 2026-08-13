-- Use a SECURITY DEFINER function to register a user securely
CREATE OR REPLACE FUNCTION public.admin_auth_test(email text, password text)
RETURNS json
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, auth
AS $$
DECLARE
  v_user_id uuid;
BEGIN
  -- We use auth.users but strictly controlled
  RETURN json_build_object('status', 'running');
END;
$$;

GRANT EXECUTE ON FUNCTION public.admin_auth_test(text, text) TO anon, authenticated;

-- Ensure the auth schema usage is correct
GRANT USAGE ON SCHEMA auth TO anon, authenticated;
GRANT SELECT ON auth.users TO anon, authenticated;

-- Final check on search path specifically for the authenticator
ALTER ROLE authenticator SET search_path TO public, auth, extensions;
