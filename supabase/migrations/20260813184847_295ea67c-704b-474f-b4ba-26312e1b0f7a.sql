-- Force confirm the new admin user and verify the state
UPDATE auth.users 
SET 
    email_confirmed_at = now(),
    updated_at = now()
WHERE email = 'admin@enkindle.com';

-- Final verification of roles and profiles for the NEW UUID
DO $$
DECLARE
    new_uuid UUID;
BEGIN
    SELECT id INTO new_uuid FROM auth.users WHERE email = 'admin@enkindle.com';
    
    -- Ensure user_roles mapping exists
    INSERT INTO public.user_roles (user_id, role)
    VALUES (new_uuid, 'admin')
    ON CONFLICT (user_id, role) DO NOTHING;
    
    -- Ensure profile exists
    INSERT INTO public.profiles (id, first_name, last_name)
    VALUES (new_uuid, 'Admin', 'Atelier')
    ON CONFLICT (id) DO UPDATE 
    SET first_name = EXCLUDED.first_name, last_name = EXCLUDED.last_name;
END $$;
