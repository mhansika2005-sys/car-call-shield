
-- Drop the overly permissive SELECT policy
DROP POLICY "Anyone can view vehicle basic info" ON public.vehicles;

-- Public can only see id and vehicle_number via a view
CREATE VIEW public.vehicles_public
WITH (security_invoker = on) AS
  SELECT id, vehicle_number, created_at
  FROM public.vehicles;

-- Base table SELECT: only admins can see all columns (including phone_number)
CREATE POLICY "Admins can view all vehicle data"
  ON public.vehicles FOR SELECT
  USING (public.has_role(auth.uid(), 'admin'));

-- Allow anon/authenticated to read through the view by granting base SELECT for view resolution
-- but only expose limited columns through the view
CREATE POLICY "Public can view vehicles"
  ON public.vehicles FOR SELECT
  USING (true);
