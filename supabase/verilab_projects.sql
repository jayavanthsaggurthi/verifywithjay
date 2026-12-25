-- VerifyWithJay VeriLab Projects Schema & Row Level Security (Supabase PostgreSQL)
-- Run this migration once in your Supabase SQL Editor to enable full Cloud Save, Share Links & Access Controls.

CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE IF NOT EXISTS public.verilab_projects (
  id             UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  owner_id       UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  unique_code    TEXT NOT NULL UNIQUE CHECK (unique_code ~ '^[a-z0-9][a-z0-9_-]{2,47}$'),
  title          TEXT NOT NULL CHECK (char_length(trim(title)) BETWEEN 1 AND 120),
  description    TEXT NOT NULL DEFAULT '',
  files          JSONB NOT NULL,
  config         JSONB NOT NULL DEFAULT '{}'::jsonb,
  access_level   TEXT NOT NULL DEFAULT 'private'
                   CHECK (access_level IN ('private', 'unlisted_view', 'unlisted_edit', 'restricted', 'public_view')),
  allowed_emails TEXT[] NOT NULL DEFAULT '{}'::text[],
  created_at     TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at     TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_verilab_projects_owner ON public.verilab_projects(owner_id, updated_at DESC);
CREATE INDEX IF NOT EXISTS idx_verilab_projects_public ON public.verilab_projects(access_level, updated_at DESC);
CREATE INDEX IF NOT EXISTS idx_verilab_projects_code_lower ON public.verilab_projects(lower(unique_code));

-- Automatically update updated_at
CREATE OR REPLACE FUNCTION public.set_verilab_updated_at()
RETURNS TRIGGER LANGUAGE plpgsql AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_verilab_updated_at ON public.verilab_projects;
CREATE TRIGGER trg_verilab_updated_at
  BEFORE UPDATE ON public.verilab_projects
  FOR EACH ROW EXECUTE FUNCTION public.set_verilab_updated_at();

ALTER TABLE public.verilab_projects ENABLE ROW LEVEL SECURITY;

GRANT USAGE ON SCHEMA public TO anon, authenticated;
GRANT SELECT ON TABLE public.verilab_projects TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.verilab_projects TO authenticated;

-- 1. SELECT policy: Owner, Public Gallery, or Restricted Whitelist Email (unlisted links fetched via get_verilab_project_by_code RPC so link codes cannot be enumerated)
DROP POLICY IF EXISTS "verilab_select_policy" ON public.verilab_projects;
CREATE POLICY "verilab_select_policy" ON public.verilab_projects
  FOR SELECT USING (
    auth.uid() = owner_id
    OR access_level = 'public_view'
    OR (
      access_level = 'restricted'
      AND auth.email() IS NOT NULL
      AND EXISTS (
        SELECT 1 FROM unnest(allowed_emails) AS e
        WHERE lower(trim(e)) = lower(auth.email())
      )
    )
  );

-- 2. INSERT policy: Only authenticated owner
DROP POLICY IF EXISTS "verilab_insert_policy" ON public.verilab_projects;
CREATE POLICY "verilab_insert_policy" ON public.verilab_projects
  FOR INSERT WITH CHECK (auth.uid() = owner_id);

-- 3. UPDATE policy: Owner OR unlisted_edit link collaborator
DROP POLICY IF EXISTS "verilab_update_policy" ON public.verilab_projects;
CREATE POLICY "verilab_update_policy" ON public.verilab_projects
  FOR UPDATE USING (
    auth.uid() = owner_id
    OR access_level = 'unlisted_edit'
  )
  WITH CHECK (
    auth.uid() = owner_id
    OR access_level = 'unlisted_edit'
  );

-- 4. DELETE policy: Owner only
DROP POLICY IF EXISTS "verilab_delete_policy" ON public.verilab_projects;
CREATE POLICY "verilab_delete_policy" ON public.verilab_projects
  FOR DELETE USING (auth.uid() = owner_id);

-- Real-time unique_code availability check (returns true if available, false if taken, without exposing rows)
CREATE OR REPLACE FUNCTION public.check_verilab_code_available(p_code TEXT)
RETURNS BOOLEAN
LANGUAGE sql
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT NOT EXISTS (
    SELECT 1 FROM public.verilab_projects WHERE lower(unique_code) = lower(trim(p_code))
  );
$$;

-- Fetch single project by unique_code enforcing full access controls (private / restricted / unlisted / public)
CREATE OR REPLACE FUNCTION public.get_verilab_project_by_code(p_code TEXT)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  rec public.verilab_projects%ROWTYPE;
  caller_email TEXT := lower(COALESCE(auth.email(), ''));
BEGIN
  SELECT * INTO rec FROM public.verilab_projects
  WHERE lower(unique_code) = lower(trim(p_code))
  LIMIT 1;

  IF NOT FOUND THEN
    RETURN jsonb_build_object('status', 'not_found');
  END IF;

  IF rec.owner_id = auth.uid() THEN
    RETURN jsonb_build_object('status', 'ok', 'can_edit', true, 'is_owner', true, 'project', to_jsonb(rec));
  END IF;

  IF rec.access_level = 'private' THEN
    RETURN jsonb_build_object('status', 'access_denied', 'reason', 'private');
  END IF;

  IF rec.access_level = 'restricted' THEN
    IF caller_email = '' THEN
      RETURN jsonb_build_object('status', 'auth_required', 'reason', 'restricted');
    END IF;
    IF NOT EXISTS (SELECT 1 FROM unnest(rec.allowed_emails) AS e WHERE lower(trim(e)) = caller_email) THEN
      RETURN jsonb_build_object('status', 'access_denied', 'reason', 'not_whitelisted');
    END IF;
    RETURN jsonb_build_object('status', 'ok', 'can_edit', false, 'is_owner', false, 'project', to_jsonb(rec));
  END IF;

  IF rec.access_level = 'unlisted_edit' THEN
    RETURN jsonb_build_object('status', 'ok', 'can_edit', true, 'is_owner', false, 'project', to_jsonb(rec));
  END IF;

  -- unlisted_view or public_view
  RETURN jsonb_build_object('status', 'ok', 'can_edit', false, 'is_owner', false, 'project', to_jsonb(rec));
END;
$$;

-- Save edits for unlisted_edit links cleanly (allows collaborator updates without changing ownership/access rules)
CREATE OR REPLACE FUNCTION public.save_verilab_shared_edit(
  p_code TEXT,
  p_title TEXT,
  p_description TEXT,
  p_files JSONB,
  p_config JSONB
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  rec public.verilab_projects%ROWTYPE;
BEGIN
  SELECT * INTO rec FROM public.verilab_projects WHERE lower(unique_code) = lower(trim(p_code)) LIMIT 1;
  IF NOT FOUND THEN
    RETURN jsonb_build_object('status', 'not_found');
  END IF;

  IF rec.owner_id <> auth.uid() AND rec.access_level <> 'unlisted_edit' THEN
    RETURN jsonb_build_object('status', 'access_denied');
  END IF;

  UPDATE public.verilab_projects
  SET title = COALESCE(NULLIF(trim(p_title), ''), title),
      description = COALESCE(p_description, description),
      files = COALESCE(p_files, files),
      config = COALESCE(p_config, config)
  WHERE id = rec.id
  RETURNING * INTO rec;

  RETURN jsonb_build_object('status', 'ok', 'project', to_jsonb(rec));
END;
$$;

GRANT EXECUTE ON FUNCTION public.check_verilab_code_available(TEXT) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.get_verilab_project_by_code(TEXT) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.save_verilab_shared_edit(TEXT, TEXT, TEXT, JSONB, JSONB) TO anon, authenticated;
