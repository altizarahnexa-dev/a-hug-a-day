-- Fix has_role permission for anon and authenticated users
GRANT EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) TO anon, authenticated;

-- Also ensure the user_roles table is readable by everyone for this function to work
GRANT SELECT ON public.user_roles TO anon, authenticated;
