-- This migration ensures a default admin user exists
DO $$
DECLARE
  v_user_id UUID;
  v_email TEXT := 'admin@enkindle.com';
  v_password TEXT := 'Atelier2026!'; -- Secure default password
BEGIN
  -- Check if user exists
  SELECT id INTO v_user_id FROM auth.users WHERE email = v_email;

  IF v_user_id IS NULL THEN
    -- Create user
    INSERT INTO auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at, created_at, updated_at, confirmation_token, recovery_token, email_change_token_new, raw_app_meta_data, raw_user_meta_data, is_super_admin, phone)
    VALUES (
      '00000000-0000-0000-0000-000000000000',
      gen_random_uuid(),
      'authenticated',
      'authenticated',
      v_email,
      crypt(v_password, gen_salt('bf')),
      now(),
      now(),
      now(),
      '',
      '',
      '',
      '{"provider":"email","providers":["email"]}',
      '{"first_name":"Admin","last_name":"Atelier"}',
      false,
      NULL
    )
    RETURNING id INTO v_user_id;
  END IF;

  -- Ensure the user has the 'admin' role
  INSERT INTO public.user_roles (user_id, role)
  VALUES (v_user_id, 'admin')
  ON CONFLICT (user_id, role) DO NOTHING;
END $$;