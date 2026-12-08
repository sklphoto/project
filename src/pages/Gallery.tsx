import { useEffect, useMemo, useState } from 'react';
import type { Photo } from '@/lib/types';
import { PhotoImage, Lightbox } from '@/components';

const SUBCOLLECTIONS = ['All', 'Italy', 'Germany', 'Japan', 'China', 'England', 'Switzerland', 'Spain', 'Taiwan'] as const;

function categoryTitle(category: string): string {
  switch (category) {
    case 'landscape':
      return 'Landscape';
    case 'impressionistic':
      return 'Impressionistic';
    case 'monochrome':
      return 'Monochrome';
    case 'iphone':
      return 'iPhone';
    case 'video':
      return 'Video';
    default:
      return category;
  }
}

interface Props {
  photos: Photo[];
  loading: boolean;
  category: string;
  onCategoryChange: (category: string) => void;
}

export default function Gallery({ photos, loading, category, onCategoryChange }: Props) {
  const [subcategory, setSubcategory] = useState<string>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    setSubcategory('All');
  }, [category]);

  const visible = useMemo(
    () =>
      photos.filter(
        (p) => p.category === category && (subcategory === 'All' || p.subcollection === subcategory),
      ),
    [photos, category, subcategory],
  );

  const hasSubcollections = useMemo(
    () => photos.some((p) => p.category === category && p.subcollection),
    [photos, category],
  );

  const showSubmenu = category === 'landscape' && hasSubcollections;

  const prev = () =>
    setLightboxIndex((i) => (i === null ? null : (i - 1 + visible.length) % visible.length));
  const next = () =>
    setLightboxIndex((i) => (i === null ? null : (i + 1) % visible.length));

  return (
    <div className="bg-ink-50 pb-28 pt-28 md:pt-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <p className="text-[11px] uppercase tracking-widest2 text-ink-400">Portfolio</p>
        <h1 className="mt-3 font-serif text-4xl font-light text-ink-900 md:text-5xl">{categoryTitle(category)}</h1>

        {/* Category tabs */}
        <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 border-b border-ink-200 pb-5">
          {["landscape", "impressionistic", "monochrome", "iphone", "video"].map((cat) => (
            <button
              key={cat}
              onClick={() => onCategoryChange(cat)}
              className={`text-[11px] font-medium uppercase tracking-widest2 transition-colors ${
                category === cat ? 'font-semibold text-ink-900' : 'text-ink-500 hover:text-ink-900'
              }`}
            >
              {categoryTitle(cat)}
            </button>
          ))}
        </div>

        {/* Landscape sub-menu */}
        {showSubmenu && (
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
            {SUBCOLLECTIONS.map((sub) => (
              <button
                key={sub}
                onClick={() => setSubcategory(sub)}
                className={`text-xs tracking-wide transition-colors ${
                  subcategory === sub ? 'text-ink-900 underline underline-offset-4' : 'text-ink-400 hover:text-ink-600'
                }`}
              >
                {sub}
              </button>
            ))}
          </div>
        )}

        {/* Masonry grid */}
        {loading ? (
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="animate-pulse rounded-sm bg-ink-200" style={{ height: 280 + (i % 3) * 60 }} />
            ))}
          </div>
        ) : visible.length === 0 ? (
          <p className="mt-16 text-center text-sm text-ink-400">No photographs in this collection yet.</p>
        ) : (
          <div className="mt-12 columns-1 gap-6 sm:columns-2 lg:columns-3 [&>*]:mb-6">
            {visible.map((photo, i) => (
              <button
                key={photo.id}
                onClick={() => setLightboxIndex(i)}
                className="group relative block w-full overflow-hidden rounded-sm text-left"
                aria-label={`Open ${photo.title}`}
              >
                <PhotoImage
                  photo={photo}
                  className="w-full transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                <div className="pointer-events-none absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-ink-950/70 via-transparent to-transparent p-5 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                  <p className="font-serif text-lg text-white">{photo.title}</p>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      <Lightbox
        photos={visible}
        index={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onPrev={prev}
        onNext={next}
      />
    </div>
  );
}
