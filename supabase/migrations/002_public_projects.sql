-- Allow projects to be visible to other users when marked public

ALTER TABLE public.projects
  ADD COLUMN IF NOT EXISTS is_public BOOLEAN NOT NULL DEFAULT false;

CREATE INDEX IF NOT EXISTS idx_projects_is_public ON public.projects(is_public) WHERE is_public = true;

-- Any authenticated user can read projects that are public
CREATE POLICY "Authenticated users can view public projects"
  ON public.projects
  FOR SELECT
  TO authenticated
  USING (is_public = true);

-- Allow authenticated users to read profile display names (for "By ..." on public projects)
CREATE POLICY "Authenticated users can view profiles for attribution"
  ON public.profiles
  FOR SELECT
  TO authenticated
  USING (true);
