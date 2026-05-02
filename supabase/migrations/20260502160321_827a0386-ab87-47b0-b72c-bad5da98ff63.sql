DROP POLICY IF EXISTS "Authenticated users can read leads" ON public.leads;

CREATE POLICY "Admins can read leads"
ON public.leads
FOR SELECT
TO authenticated
USING (has_role(auth.uid(), 'admin'::app_role));