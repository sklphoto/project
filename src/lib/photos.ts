import { supabase } from './supabase';
import type { Photo } from './types';

export async function fetchPhotos(): Promise<Photo[]> {
  const { data, error } = await supabase
    .from('photos')
    .select('*')
    .order('category', { ascending: true })
    .order('sort_order', { ascending: true });

  if (error) throw new Error(error.message);
  return data ?? [];
}

export function img(photo: Photo, full: boolean): string {
  return full ? photo.image_url : photo.thumbnail_url ?? photo.image_url;
}

export function aspectRatio(photo: Photo): number {
  if (photo.width && photo.height && photo.height > 0) {
    return photo.width / photo.height;
  }
  return 3 / 2;
}
