
-- 1) promotions: add explicit admin-only write policies
CREATE POLICY "Admins can insert promotions"
  ON public.promotions
  FOR INSERT
  TO authenticated
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can update promotions"
  ON public.promotions
  FOR UPDATE
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'))
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can delete promotions"
  ON public.promotions
  FOR DELETE
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

-- 2) profiles: ensure no anon access; only authenticated owners can access
REVOKE ALL ON public.profiles FROM anon;
GRANT SELECT, INSERT, UPDATE ON public.profiles TO authenticated;
GRANT ALL ON public.profiles TO service_role;

-- 3) bookings: restrict payment_intent_id at the column level
-- Revoke broad column privileges, then re-grant only the non-sensitive columns to authenticated.
REVOKE SELECT, INSERT, UPDATE ON public.bookings FROM authenticated;

GRANT SELECT (
  id, user_id, service_id, booking_date, booking_time,
  status, payment_status, total_amount, notes, created_at, updated_at
) ON public.bookings TO authenticated;

GRANT INSERT (
  user_id, service_id, booking_date, booking_time,
  status, payment_status, total_amount, notes
) ON public.bookings TO authenticated;

GRANT UPDATE (
  service_id, booking_date, booking_time,
  status, payment_status, total_amount, notes
) ON public.bookings TO authenticated;

GRANT DELETE ON public.bookings TO authenticated;
GRANT ALL ON public.bookings TO service_role;
