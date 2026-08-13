-- Create a simple test table to see if it's accessible
CREATE TABLE IF NOT EXISTS public._test_access (id serial primary key, val text);
GRANT ALL ON public._test_access TO authenticated, anon, service_role;
INSERT INTO public._test_access (val) VALUES ('test');
