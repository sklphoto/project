/*
# Trigger: auto-mark admin profile on sign-up

1. Purpose
- When the site owner signs up with the admin email, a trigger inserts a
  user_profiles row with is_admin = true automatically (the seed function
  only covers accounts created before this migration).

2. Security
- Function is SECURITY DEFINER (needs to write across auth/users boundary),
  execute revoked from PUBLIC and anon; trigger only fires on auth.users
  inserts, which only Supabase Auth itself performs.
*/

CREATE OR REPLACE FUNCTION public.handle_new_user_admin()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER SET search_path = public
AS $$
BEGIN
IF lower(NEW.email) = 'skliu8@hotmail.com' THEN
INSERT INTO user_profiles (id, email, is_admin)
VALUES (NEW.id, NEW.email, true)
ON CONFLICT (id) DO UPDATE SET is_admin = true;
END IF;
RETURN NEW;
END;
$$;

REVOKE EXECUTE ON FUNCTION public.handle_new_user_admin() FROM PUBLIC, anon;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
AFTER INSERT ON auth.users
FOR EACH ROW EXECUTE FUNCTION public.handle_new_user_admin();