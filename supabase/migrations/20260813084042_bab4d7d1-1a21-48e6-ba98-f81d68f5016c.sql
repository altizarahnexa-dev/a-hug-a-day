-- Fix WARN 2: Function Search Path Mutable for handle_new_user
ALTER FUNCTION public.handle_new_user() SET search_path = public;

-- Fix WARN 3, 4, 5, 6: Revoke public/authenticated execute on SECURITY DEFINER functions
REVOKE EXECUTE ON FUNCTION public.has_role(UUID, public.app_role) FROM PUBLIC;
REVOKE EXECUTE ON FUNCTION public.has_role(UUID, public.app_role) FROM authenticated;
REVOKE EXECUTE ON FUNCTION public.has_role(UUID, public.app_role) FROM anon;

REVOKE EXECUTE ON FUNCTION public.handle_new_user() FROM PUBLIC;
REVOKE EXECUTE ON FUNCTION public.handle_new_user() FROM authenticated;
REVOKE EXECUTE ON FUNCTION public.handle_new_user() FROM anon;

-- Explicitly grant execute to service_role for system triggers/functions if needed
GRANT EXECUTE ON FUNCTION public.handle_new_user() TO service_role;
GRANT EXECUTE ON FUNCTION public.has_role(UUID, public.app_role) TO service_role;

-- INFO 1: RLS Enabled No Policy (user_roles table needs a policy even if it's internal-ish)
DO $$ BEGIN
    CREATE POLICY "Service role can do everything on user_roles" ON public.user_roles
        FOR ALL TO service_role USING (true);
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

-- Actually, user_roles is read by has_role (SECURITY DEFINER), so it doesn't strictly need public policies, 
-- but we can add one for authenticated users to see their own roles if needed for the UI.
DO $$ BEGIN
    CREATE POLICY "Users can view their own roles" ON public.user_roles
        FOR SELECT TO authenticated USING (auth.uid() = user_id);
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;
