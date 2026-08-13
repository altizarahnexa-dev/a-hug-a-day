-- Cleanup helper functions
DROP FUNCTION IF EXISTS public.repair_admin_account(TEXT, TEXT);
DROP FUNCTION IF EXISTS public.finalize_admin_repair(UUID);
