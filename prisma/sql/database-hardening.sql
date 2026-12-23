-- Database hardening for the Supabase PostgreSQL project.
--
-- Run this as the database owner/admin (the DIRECT_URL role, normally
-- `postgres`) after applying Prisma migrations:
--   psql "$DIRECT_URL" -v ON_ERROR_STOP=1 -f prisma/sql/database-hardening.sql
--
-- This file is idempotent and contains no credentials. Set the application
-- role's password separately with a strong secret (never commit it):
--   ALTER ROLE app_runtime WITH PASSWORD '<generated-secret>';
--
-- What it does:
--   1. Creates/repairs a least-privilege `app_runtime` login role.
--   2. Removes all Supabase Data API (anon/authenticated) and PUBLIC access to
--      the public schema, tables, sequences, and functions, including future
--      objects created by `postgres`.
--   3. Enables and forces RLS on every public table with no API policies.
--   4. Grants `app_runtime` only the table privileges each feature needs and
--      adds role-specific RLS policies for those operations.

BEGIN;

-- On PostgreSQL 16+, CREATEROLE does not automatically grant admin rights
-- over a newly created role. The `postgres` role needs ADMIN OPTION on
-- `app_runtime` so it can manage the runtime login (password rotation etc.).
-- This session setting grants it for the role created below.
SET LOCAL createrole_self_grant = 'set, inherit';

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'app_runtime') THEN
    CREATE ROLE app_runtime LOGIN NOSUPERUSER NOCREATEDB NOCREATEROLE NOINHERIT NOREPLICATION NOBYPASSRLS;
  END IF;
END
$$;

-- `CREATEROLE` can manage login/createdb/createrole/inherit flags, but only a
-- superuser can change SUPERUSER, REPLICATION, or BYPASSRLS. The CREATE ROLE
-- above sets safe values; fail loudly if an existing role was provisioned with
-- unsafe attributes instead of pretending the hardening succeeded.
ALTER ROLE app_runtime WITH LOGIN NOCREATEDB NOCREATEROLE NOINHERIT;

DO $$
DECLARE
  unsafe_attributes boolean;
BEGIN
  SELECT rolsuper OR rolreplication OR rolbypassrls
    INTO unsafe_attributes
    FROM pg_roles
   WHERE rolname = 'app_runtime';

  IF unsafe_attributes THEN
    RAISE EXCEPTION 'app_runtime has SUPERUSER, REPLICATION, or BYPASSRLS; revoke those attributes as a Supabase superuser and rerun this script';
  END IF;
END
$$;

-- Schema access: API roles lose the public schema entirely; app_runtime can
-- resolve names but cannot create objects.
REVOKE ALL ON SCHEMA public FROM PUBLIC, anon, authenticated;
REVOKE ALL ON SCHEMA public FROM app_runtime;
GRANT USAGE ON SCHEMA public TO app_runtime;

-- Existing objects: remove all Data API/PUBLIC privileges.
REVOKE ALL ON ALL TABLES IN SCHEMA public FROM PUBLIC, anon, authenticated;
REVOKE ALL ON ALL SEQUENCES IN SCHEMA public FROM PUBLIC, anon, authenticated;
REVOKE ALL ON ALL FUNCTIONS IN SCHEMA public FROM PUBLIC, anon, authenticated;

-- Future objects created by the migration/owner role (`postgres`).
ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA public
  REVOKE ALL ON TABLES FROM PUBLIC, anon, authenticated;
ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA public
  REVOKE ALL ON SEQUENCES FROM PUBLIC, anon, authenticated;
ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA public
  REVOKE ALL ON FUNCTIONS FROM PUBLIC, anon, authenticated;

-- `supabase_admin` owns platform defaults. This succeeds when the current role
-- is allowed to alter them; otherwise apply the same three REVOKE statements as
-- supabase_admin through Supabase support/dashboard administration.
DO $$
BEGIN
  IF pg_has_role(current_user, 'supabase_admin', 'MEMBER') THEN
    EXECUTE 'ALTER DEFAULT PRIVILEGES FOR ROLE supabase_admin IN SCHEMA public REVOKE ALL ON TABLES FROM PUBLIC, anon, authenticated';
    EXECUTE 'ALTER DEFAULT PRIVILEGES FOR ROLE supabase_admin IN SCHEMA public REVOKE ALL ON SEQUENCES FROM PUBLIC, anon, authenticated';
    EXECUTE 'ALTER DEFAULT PRIVILEGES FOR ROLE supabase_admin IN SCHEMA public REVOKE ALL ON FUNCTIONS FROM PUBLIC, anon, authenticated';
  ELSE
    RAISE NOTICE 'Skipped supabase_admin default privileges: current role lacks membership. Apply the documented manual step if required.';
  END IF;
END
$$;

-- Reset runtime grants, then grant only what the application uses.
REVOKE ALL ON ALL TABLES IN SCHEMA public FROM app_runtime;
REVOKE ALL ON ALL SEQUENCES IN SCHEMA public FROM app_runtime;
REVOKE ALL ON ALL FUNCTIONS IN SCHEMA public FROM app_runtime;

GRANT SELECT ON TABLE
  public."Artist",
  public."Music",
  public."Video",
  public."Media",
  public."Event",
  public."Testimonial",
  public."Service"
TO app_runtime;

GRANT SELECT, INSERT, UPDATE ON TABLE public."User" TO app_runtime;
GRANT SELECT, INSERT, DELETE ON TABLE public."Session" TO app_runtime;
GRANT SELECT, INSERT ON TABLE public."OAuthAccount" TO app_runtime;
GRANT SELECT, INSERT, DELETE ON TABLE public."VerificationToken" TO app_runtime;
GRANT INSERT ON TABLE public."ContactInquiry" TO app_runtime;
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public."AuthThrottle" TO app_runtime;
GRANT SELECT, INSERT, DELETE ON TABLE public."MusicLike" TO app_runtime;

-- RLS: enable and force on every public table. API roles have neither policies
-- nor grants; any future tables added without grants/policies remain denied.
DO $$
DECLARE
  table_record record;
BEGIN
  FOR table_record IN
    SELECT c.relname
    FROM pg_class c
    JOIN pg_namespace n ON n.oid = c.relnamespace
    WHERE n.nspname = 'public' AND c.relkind = 'r'
  LOOP
    EXECUTE format('ALTER TABLE public.%I ENABLE ROW LEVEL SECURITY', table_record.relname);
    EXECUTE format('ALTER TABLE public.%I FORCE ROW LEVEL SECURITY', table_record.relname);
  END LOOP;
END
$$;

-- Read-only content tables.
DROP POLICY IF EXISTS "app_runtime_select" ON public."Artist";
CREATE POLICY "app_runtime_select" ON public."Artist" FOR SELECT TO app_runtime USING (true);
DROP POLICY IF EXISTS "app_runtime_select" ON public."Music";
CREATE POLICY "app_runtime_select" ON public."Music" FOR SELECT TO app_runtime USING (true);
DROP POLICY IF EXISTS "app_runtime_select" ON public."Video";
CREATE POLICY "app_runtime_select" ON public."Video" FOR SELECT TO app_runtime USING (true);
DROP POLICY IF EXISTS "app_runtime_select" ON public."Media";
CREATE POLICY "app_runtime_select" ON public."Media" FOR SELECT TO app_runtime USING (true);
DROP POLICY IF EXISTS "app_runtime_select" ON public."Event";
CREATE POLICY "app_runtime_select" ON public."Event" FOR SELECT TO app_runtime USING (true);
DROP POLICY IF EXISTS "app_runtime_select" ON public."Testimonial";
CREATE POLICY "app_runtime_select" ON public."Testimonial" FOR SELECT TO app_runtime USING (true);
DROP POLICY IF EXISTS "app_runtime_select" ON public."Service";
CREATE POLICY "app_runtime_select" ON public."Service" FOR SELECT TO app_runtime USING (true);

-- User: read for sessions, insert on sign-up, update auth state/profile fields.
DROP POLICY IF EXISTS "app_runtime_select" ON public."User";
CREATE POLICY "app_runtime_select" ON public."User" FOR SELECT TO app_runtime USING (true);
DROP POLICY IF EXISTS "app_runtime_insert" ON public."User";
CREATE POLICY "app_runtime_insert" ON public."User" FOR INSERT TO app_runtime WITH CHECK (true);
DROP POLICY IF EXISTS "app_runtime_update" ON public."User";
CREATE POLICY "app_runtime_update" ON public."User" FOR UPDATE TO app_runtime USING (true) WITH CHECK (true);

-- Session: resolve, create, and revoke.
DROP POLICY IF EXISTS "app_runtime_select" ON public."Session";
CREATE POLICY "app_runtime_select" ON public."Session" FOR SELECT TO app_runtime USING (true);
DROP POLICY IF EXISTS "app_runtime_insert" ON public."Session";
CREATE POLICY "app_runtime_insert" ON public."Session" FOR INSERT TO app_runtime WITH CHECK (true);
DROP POLICY IF EXISTS "app_runtime_delete" ON public."Session";
CREATE POLICY "app_runtime_delete" ON public."Session" FOR DELETE TO app_runtime USING (true);

-- OAuthAccount: link and look up provider accounts.
DROP POLICY IF EXISTS "app_runtime_select" ON public."OAuthAccount";
CREATE POLICY "app_runtime_select" ON public."OAuthAccount" FOR SELECT TO app_runtime USING (true);
DROP POLICY IF EXISTS "app_runtime_insert" ON public."OAuthAccount";
CREATE POLICY "app_runtime_insert" ON public."OAuthAccount" FOR INSERT TO app_runtime WITH CHECK (true);

-- VerificationToken: issue, consume, and invalidate.
DROP POLICY IF EXISTS "app_runtime_select" ON public."VerificationToken";
CREATE POLICY "app_runtime_select" ON public."VerificationToken" FOR SELECT TO app_runtime USING (true);
DROP POLICY IF EXISTS "app_runtime_insert" ON public."VerificationToken";
CREATE POLICY "app_runtime_insert" ON public."VerificationToken" FOR INSERT TO app_runtime WITH CHECK (true);
DROP POLICY IF EXISTS "app_runtime_delete" ON public."VerificationToken";
CREATE POLICY "app_runtime_delete" ON public."VerificationToken" FOR DELETE TO app_runtime USING (true);

-- ContactInquiry: inbound submissions only.
DROP POLICY IF EXISTS "app_runtime_insert" ON public."ContactInquiry";
CREATE POLICY "app_runtime_insert" ON public."ContactInquiry" FOR INSERT TO app_runtime WITH CHECK (true);

-- AuthThrottle: atomic upsert, clear, and cleanup.
DROP POLICY IF EXISTS "app_runtime_select" ON public."AuthThrottle";
CREATE POLICY "app_runtime_select" ON public."AuthThrottle" FOR SELECT TO app_runtime USING (true);
DROP POLICY IF EXISTS "app_runtime_insert" ON public."AuthThrottle";
CREATE POLICY "app_runtime_insert" ON public."AuthThrottle" FOR INSERT TO app_runtime WITH CHECK (true);
DROP POLICY IF EXISTS "app_runtime_update" ON public."AuthThrottle";
CREATE POLICY "app_runtime_update" ON public."AuthThrottle" FOR UPDATE TO app_runtime USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "app_runtime_delete" ON public."AuthThrottle";
CREATE POLICY "app_runtime_delete" ON public."AuthThrottle" FOR DELETE TO app_runtime USING (true);

-- MusicLike: public counts, viewer state, idempotent like/unlike.
DROP POLICY IF EXISTS "app_runtime_select" ON public."MusicLike";
CREATE POLICY "app_runtime_select" ON public."MusicLike" FOR SELECT TO app_runtime USING (true);
DROP POLICY IF EXISTS "app_runtime_insert" ON public."MusicLike";
CREATE POLICY "app_runtime_insert" ON public."MusicLike" FOR INSERT TO app_runtime WITH CHECK (true);
DROP POLICY IF EXISTS "app_runtime_delete" ON public."MusicLike";
CREATE POLICY "app_runtime_delete" ON public."MusicLike" FOR DELETE TO app_runtime USING (true);

-- `_prisma_migrations` intentionally has RLS enabled, no policies, and no
-- app_runtime grants. Migrations run with DIRECT_URL only.

COMMIT;
