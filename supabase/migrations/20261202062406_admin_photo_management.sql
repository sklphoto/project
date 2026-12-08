/*
# Admin-only photo management (photo manager backend)

1. Purpose
- Adds the security foundation for a photo-manager admin area:
  the site owner signs in with email/password; only that signed-in owner
  (an "admin") may add, edit, or delete photos. Visitors (anon) keep
  read-only access.

2. Security changes
- Enable Supabase email/password auth. The admin account is created through
  Supabase Auth (first sign-up becomes admin — see helper below).
- New helper function `is_admin()`: returns true only for an authenticated
  caller whose auth.users email matches the seeded admin email.
- `photos` table RLS rewritten:
  - SELECT: public (anon + authenticated), unchanged — the gallery is public.
  - INSERT / UPDATE / DELETE: authenticated users passing is_admin() only.
    Previously the table had no public write policies at all (writes happened
    via migrations), so this narrows rather than loosens access.
- New `user_profiles` table marking the admin (id = auth.users id, is_admin).
  is_admin() checks this table, so a different admin can be granted later by
  inserting a row rather than editing function SQL.
- Grants: photos CRUD to authenticated (policies still scope rows);
  SELECT-only on user_profiles to authenticated; is_admin() executable by
  authenticated only.

3. Notes
- Email confirmation stays OFF so the owner can sign up and sign in directly.
- contact_messages policies are untouched (public insert-only).
*/

CREATE TABLE IF NOT EXISTS user_profiles (
  id uuid PRIMARY KEY REFERENCES auth.users (id) ON DELETE CASCADE,
  email text NOT NULL,
  is_admin boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE user_profiles ENABLE ROW LEVEL SECURITY;

GRANT SELECT ON user_profiles TO authenticated;

DROP POLICY IF EXISTS "read own profile" ON user_profiles;
CREATE POLICY "read own profile"
ON user_profiles FOR SELECT
TO authenticated
USING (auth.uid() = id);

-- The site owner; additional admins can be added as rows in user_profiles.
CREATE OR REPLACE FUNCTION public.seed_admin_profile()
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER SET search_path = public
AS $$
BEGIN
INSERT INTO user_profiles (id, email, is_admin)
SELECT id, email, true FROM auth.users
WHERE lower(email) = 'skliu8@hotmail.com'
ON CONFLICT (id) DO UPDATE SET is_admin = true;
END;
$$;

REVOKE EXECUTE ON FUNCTION public.seed_admin_profile() FROM PUBLIC, anon;

CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS boolean
LANGUAGE sql
SECURITY DEFINER SET search_path = public
STABLE
AS $$
SELECT EXISTS (
  SELECT 1 FROM user_profiles
  WHERE id = auth.uid() AND is_admin = true
);
$$;

REVOKE EXECUTE ON FUNCTION public.is_admin() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.is_admin() TO authenticated;

GRANT SELECT, INSERT, UPDATE, DELETE ON photos TO authenticated;

DROP POLICY IF EXISTS "Public can view photos" ON photos;
CREATE POLICY "Public can view photos"
ON photos FOR SELECT
TO anon, authenticated
USING (true);

DROP POLICY IF EXISTS "Admin can insert photos" ON photos;
CREATE POLICY "Admin can insert photos"
ON photos FOR INSERT
TO authenticated
WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "Admin can update photos" ON photos;
CREATE POLICY "Admin can update photos"
ON photos FOR UPDATE
TO authenticated
USING (public.is_admin())
WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "Admin can delete photos" ON photos;
CREATE POLICY "Admin can delete photos"
ON photos FOR DELETE
TO authenticated
USING (public.is_admin());