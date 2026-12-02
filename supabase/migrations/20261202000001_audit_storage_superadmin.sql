-- =====================================================================
-- Audit du 02/12/2026 — à exécuter dans Supabase > SQL Editor
-- Idempotent : peut être relancé. Ne supprime aucun fichier ni aucune donnée.
--
-- Corrige :
--   1. URGENT — bucket « documentation » : les PDF payants étaient listables
--      et téléchargeables par n'importe qui, sans compte (constaté en direct).
--   2. Le super administrateur pouvait être rétrogradé ou supprimé par un autre
--      admin via l'API (la protection n'existait que dans l'interface).
--   (is_admin() reste exécutable par anon : des règles RLS publiques l'appellent,
--    la retirer casserait la lecture publique des images de services.)
-- =====================================================================

-- 1. Documents payants : bucket privé, lecture réservée aux admins
UPDATE storage.buckets SET public = false WHERE id = 'documentation';

DO $$
DECLARE p record;
BEGIN
  FOR p IN
    SELECT policyname FROM pg_policies
    WHERE schemaname = 'storage' AND tablename = 'objects'
      AND cmd IN ('SELECT', 'ALL')
      AND (coalesce(qual, '') ILIKE '%documentation%'
           OR coalesce(with_check, '') ILIKE '%documentation%'
           OR coalesce(qual, '') = 'true')
      AND coalesce(qual, '') NOT ILIKE '%admin%'
  LOOP
    EXECUTE format('DROP POLICY %I ON storage.objects', p.policyname);
    RAISE NOTICE 'Règle supprimée : %', p.policyname;
  END LOOP;
END $$;

DROP POLICY IF EXISTS "Admins can read documentation" ON storage.objects;
CREATE POLICY "Admins can read documentation"
  ON storage.objects FOR SELECT TO authenticated
  USING (bucket_id = 'documentation' AND public.is_admin());

-- 2. Super administrateur : ni rétrogradé, ni supprimé (sauf depuis le SQL Editor)
CREATE OR REPLACE FUNCTION public.protect_super_admin()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF auth.uid() IS NOT NULL AND OLD.email = 'contact@andoh-dohgad.com' THEN
    IF TG_OP = 'DELETE' THEN
      RAISE EXCEPTION 'Le super administrateur ne peut pas être supprimé' USING ERRCODE = '42501';
    ELSIF NEW.role IS DISTINCT FROM OLD.role OR NEW.email IS DISTINCT FROM OLD.email THEN
      RAISE EXCEPTION 'Le rôle du super administrateur ne peut pas être modifié' USING ERRCODE = '42501';
    END IF;
  END IF;
  RETURN COALESCE(NEW, OLD);
END;
$$;

DROP TRIGGER IF EXISTS protect_super_admin ON public.profiles;
CREATE TRIGGER protect_super_admin
  BEFORE UPDATE OR DELETE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.protect_super_admin();

NOTIFY pgrst, 'reload schema';

-- 3. Vérifications
SELECT id, public FROM storage.buckets WHERE id IN ('documentation', 'service-images', 'blog-images');
SELECT policyname, cmd, roles, qual FROM pg_policies
WHERE schemaname = 'storage' AND tablename = 'objects' ORDER BY policyname;
