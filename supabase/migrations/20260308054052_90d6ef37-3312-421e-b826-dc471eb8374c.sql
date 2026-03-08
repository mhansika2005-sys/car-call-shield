
DROP POLICY "Admins can insert vehicles" ON public.vehicles;

CREATE POLICY "Anyone can insert vehicles"
  ON public.vehicles FOR INSERT
  WITH CHECK (true);
