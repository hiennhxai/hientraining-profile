-- Before applying, set app_metadata.role = 'admin' for the existing site
-- administrators through Supabase Auth Admin. Refresh their sessions afterward.
-- Contact and booking writes use the server-only SUPABASE_SERVICE_ROLE_KEY.
BEGIN;

CREATE OR REPLACE FUNCTION public.is_site_admin()
RETURNS boolean
LANGUAGE sql
STABLE
SET search_path = ''
AS $$
  SELECT COALESCE(auth.jwt() -> 'app_metadata' ->> 'role' = 'admin', false)
$$;

ALTER TABLE public.site_config ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.leads ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contact_submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.bookings ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Cho phép khách xem cấu hình" ON public.site_config;
DROP POLICY IF EXISTS "Cho phép Admin lưu cấu hình" ON public.site_config;
DROP POLICY IF EXISTS "Cho phép Admin thêm cấu hình" ON public.site_config;
DROP POLICY IF EXISTS "Cho phép khách gửi Form" ON public.leads;
DROP POLICY IF EXISTS "Chỉ Admin xem Form" ON public.leads;
DROP POLICY IF EXISTS "Chỉ Admin quản lý Form" ON public.leads;

CREATE POLICY "Cho phép khách xem cấu hình" ON public.site_config FOR SELECT USING (true);
CREATE POLICY "Cho phép Admin lưu cấu hình" ON public.site_config FOR UPDATE TO authenticated
  USING (public.is_site_admin()) WITH CHECK (public.is_site_admin());
CREATE POLICY "Cho phép Admin thêm cấu hình" ON public.site_config FOR INSERT TO authenticated
  WITH CHECK (public.is_site_admin());

CREATE POLICY "Cho phép khách gửi Form" ON public.leads FOR INSERT WITH CHECK (true);
CREATE POLICY "Chỉ Admin quản lý Form" ON public.leads FOR ALL TO authenticated
  USING (public.is_site_admin()) WITH CHECK (public.is_site_admin());

-- Restrictive policies also protect projects that have additional permissive policies.
DROP POLICY IF EXISTS site_config_guard_insert ON public.site_config;
DROP POLICY IF EXISTS site_config_guard_update ON public.site_config;
DROP POLICY IF EXISTS site_config_guard_delete ON public.site_config;
CREATE POLICY site_config_guard_insert ON public.site_config AS RESTRICTIVE FOR INSERT
  WITH CHECK (public.is_site_admin());
CREATE POLICY site_config_guard_update ON public.site_config AS RESTRICTIVE FOR UPDATE
  USING (public.is_site_admin()) WITH CHECK (public.is_site_admin());
CREATE POLICY site_config_guard_delete ON public.site_config AS RESTRICTIVE FOR DELETE
  USING (public.is_site_admin());

DROP POLICY IF EXISTS leads_guard_select ON public.leads;
DROP POLICY IF EXISTS leads_guard_update ON public.leads;
DROP POLICY IF EXISTS leads_guard_delete ON public.leads;
CREATE POLICY leads_guard_select ON public.leads AS RESTRICTIVE FOR SELECT USING (public.is_site_admin());
CREATE POLICY leads_guard_update ON public.leads AS RESTRICTIVE FOR UPDATE
  USING (public.is_site_admin()) WITH CHECK (public.is_site_admin());
CREATE POLICY leads_guard_delete ON public.leads AS RESTRICTIVE FOR DELETE USING (public.is_site_admin());

DROP POLICY IF EXISTS contact_submissions_admin_read ON public.contact_submissions;
DROP POLICY IF EXISTS contact_submissions_guard ON public.contact_submissions;
CREATE POLICY contact_submissions_admin_read ON public.contact_submissions FOR SELECT TO authenticated
  USING (public.is_site_admin());
CREATE POLICY contact_submissions_guard ON public.contact_submissions AS RESTRICTIVE FOR ALL
  USING (public.is_site_admin()) WITH CHECK (public.is_site_admin());

DROP POLICY IF EXISTS bookings_admin_read ON public.bookings;
DROP POLICY IF EXISTS bookings_guard ON public.bookings;
CREATE POLICY bookings_admin_read ON public.bookings FOR SELECT TO authenticated USING (public.is_site_admin());
CREATE POLICY bookings_guard ON public.bookings AS RESTRICTIVE FOR ALL
  USING (public.is_site_admin()) WITH CHECK (public.is_site_admin());

COMMIT;
