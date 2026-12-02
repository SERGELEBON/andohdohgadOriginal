import { supabase } from './supabaseClient';

// Bucket public existant (images uniquement, 5 Mo max, écriture réservée aux admins).
// Le bucket « public » utilisé auparavant n'existe pas : les uploads échouaient.
export const MEDIA_BUCKET = 'service-images';
export const MEDIA_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
const EXT: Record<string, string> = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp' };
const MAX_BYTES = 5 * 1024 * 1024;

/** Envoie une image (JPG, PNG, WebP ; SVG refusé) et renvoie son URL publique. */
export async function uploadMediaImage(folder: string, baseName: string, file: File): Promise<string> {
  if (!MEDIA_TYPES.includes(file.type)) throw new Error('Format non accepté. Utilisez JPG, PNG ou WebP.');
  if (file.size > MAX_BYTES) throw new Error('Image trop lourde (5 Mo maximum).');
  const safe = baseName.replace(/[^a-zA-Z0-9_-]/g, '-').slice(0, 60);
  const filePath = `${folder}/${safe}-${Date.now()}.${EXT[file.type]}`;
  const { error } = await supabase.storage.from(MEDIA_BUCKET).upload(filePath, file, { upsert: false });
  if (error) throw error;
  return supabase.storage.from(MEDIA_BUCKET).getPublicUrl(filePath).data.publicUrl;
}
