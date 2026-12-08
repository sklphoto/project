import { useState } from 'react';
import type { Photo } from '@/lib/types';
import { img, aspectRatio } from '@/lib/photos';

interface Props {
  photo: Photo;
  full?: boolean;
  className?: string;
  sizes?: string;
}

export default function PhotoImage({ photo, full = false, className = '', sizes }: Props) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const ratio = aspectRatio(photo);

  return (
    <div
      className={`relative overflow-hidden bg-ink-100 ${className}`}
      style={{ aspectRatio: `${ratio}` }}
    >
      {!loaded && !failed && (
        <div className="absolute inset-0 animate-pulse bg-gradient-to-br from-ink-100 via-ink-200 to-ink-100" />
      )}
      {failed ? (
        <div className="absolute inset-0 flex items-center justify-center text-ink-400 text-xs tracking-widest uppercase">
          Image unavailable
        </div>
      ) : (
        <img
          src={img(photo, full)}
          alt={photo.title}
          sizes={sizes}
          loading="lazy"
          decoding="async"
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={`h-full w-full object-cover transition-opacity duration-700 ${loaded ? 'opacity-100' : 'opacity-0'}`}
        />
      )}
    </div>
  );
}
