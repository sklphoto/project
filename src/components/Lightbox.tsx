import { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { Photo } from '@/lib/types';
import { img, aspectRatio } from '@/lib/photos';
import { PhotoImage } from './';

interface Props {
  photos: Photo[];
  index: number | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export default function Lightbox({ photos, index, onClose, onPrev, onNext }: Props) {
  const [loaded, setLoaded] = useState(false);
  const open = index !== null;
  const photo = open ? photos[index] : null;

  useEffect(() => {
    setLoaded(false);
  }, [index]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose, onPrev, onNext]);

  if (!open || !photo) return null;

  let touchStartX = 0;

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col bg-ink-950/97 animate-fade-in backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={`Photo: ${photo.title}`}
      onTouchStart={(e) => {
        touchStartX = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        const dx = e.changedTouches[0].clientX - touchStartX;
        if (Math.abs(dx) > 60) (dx < 0 ? onNext : onPrev)();
      }}
    >
      {/* Top bar */}
      <div className="flex items-center justify-between px-6 py-4 text-ink-300 md:px-10">
        <p className="text-[11px] uppercase tracking-widest2">
          {index + 1} / {photos.length}
        </p>
        <button
          onClick={onClose}
          aria-label="Close"
          className="rounded-full p-2 transition-colors hover:bg-ink-800 hover:text-ink-50"
        >
          <X className="h-6 w-6" strokeWidth={1.5} />
        </button>
      </div>

      {/* Image area */}
      <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 pb-6 md:px-20">
        <button
          onClick={onPrev}
          aria-label="Previous photo"
          className="absolute left-2 top-1/2 z-10 -translate-y-1/2 rounded-full p-3 text-ink-300 transition-colors hover:bg-ink-800 hover:text-ink-50 md:left-6"
        >
          <ChevronLeft className="h-8 w-8" strokeWidth={1.2} />
        </button>

        {photo && (
          <img
            key={photo.id}
            src={img(photo, true)}
            alt={photo.title}
            onLoad={() => setLoaded(true)}
            style={{ aspectRatio: `${aspectRatio(photo)}` }}
            className={`max-h-full max-w-full object-contain transition-opacity duration-500 ${loaded ? 'opacity-100' : 'opacity-0'}`}
          />
        )}
        {!loaded && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="h-10 w-10 animate-spin rounded-full border border-ink-700 border-t-ink-300" />
          </div>
        )}

        <button
          onClick={onNext}
          aria-label="Next photo"
          className="absolute right-2 top-1/2 z-10 -translate-y-1/2 rounded-full p-3 text-ink-300 transition-colors hover:bg-ink-800 hover:text-ink-50 md:right-6"
        >
          <ChevronRight className="h-8 w-8" strokeWidth={1.2} />
        </button>
      </div>

    </div>
  );
}
