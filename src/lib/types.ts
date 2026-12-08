export type Category = 'landscape' | 'impressionistic' | 'monochrome' | 'iphone' | 'video';

export interface Photo {
  id: string;
  title: string;
  category: string;
  subcollection: string | null;
  image_url: string;
  thumbnail_url: string | null;
  width: number | null;
  height: number | null;
  sort_order: number;
  created_at: string;
}

export const CATEGORY_LABELS: Record<string, string> = {
  landscape: 'Landscape',
  impressionistic: 'Impressionistic',
  monochrome: 'Monochrome',
  iphone: 'iPhone',
  video: 'Video',
};
