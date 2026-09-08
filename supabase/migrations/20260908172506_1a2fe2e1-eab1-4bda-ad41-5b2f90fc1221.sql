DO $$ BEGIN
  CREATE TYPE public.app_role AS ENUM ('school_admin', 'teacher');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

CREATE TABLE IF NOT EXISTS public.user_roles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  role public.app_role NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (user_id, role)
);

GRANT SELECT ON public.user_roles TO authenticated;
GRANT ALL ON public.user_roles TO service_role;

ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "user_roles_select_own" ON public.user_roles
  FOR SELECT TO authenticated
  USING (auth.uid() = user_id);

CREATE OR REPLACE FUNCTION public.has_role(_user_id uuid, _role public.app_role)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.user_roles
    WHERE user_id = _user_id AND role = _role
  )
$$;

ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS managed_by uuid REFERENCES auth.users(id) ON DELETE SET NULL;

CREATE INDEX IF NOT EXISTS profiles_managed_by_idx ON public.profiles (managed_by);

CREATE POLICY "profiles_admin_read_managed" ON public.profiles
  FOR SELECT TO authenticated
  USING (managed_by = auth.uid() AND public.has_role(auth.uid(), 'school_admin'));

CREATE POLICY "profiles_admin_update_managed" ON public.profiles
  FOR UPDATE TO authenticated
  USING (managed_by = auth.uid() AND public.has_role(auth.uid(), 'school_admin'))
  WITH CHECK (managed_by = auth.uid() AND public.has_role(auth.uid(), 'school_admin'));