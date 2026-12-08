import { ArrowRight } from 'lucide-react';
import type { Photo } from '@/lib/types';
import { PhotoImage } from '@/components';

interface Props {
  heroPhoto: Photo | null;
  onNavigate: (target: string) => void;
}

export default function Home({ heroPhoto, onNavigate }: Props) {
  const goGallery = () => onNavigate('gallery/landscape');

  return (
    <div>
      {/* Hero */}
      <section className="relative flex h-[100svh] min-h-[560px] items-center justify-center overflow-hidden bg-ink-950">
        {heroPhoto && (
          <>
            <img
              src={heroPhoto.image_url}
              alt="Mountain landscape at dawn"
              className="absolute inset-0 h-full w-full object-cover animate-fade-in"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-ink-950/60 via-ink-950/30 to-ink-950/80" />
          </>
        )}

        <div className="relative z-10 flex flex-col items-center px-6 text-center text-ink-50 animate-fade-up">
          <p className="mb-6 text-[11px] uppercase tracking-widest2 opacity-80">Steve Liu · Fine Art Photography</p>
          <h1 className="font-serif text-5xl font-light leading-[1.15] md:text-7xl lg:text-8xl">
            Let There Be Light...
          </h1>
          <p className="mt-8 max-w-xl text-sm leading-relaxed tracking-wide opacity-90 md:text-base">
            Capturing the beauty of nature, landscapes and unforgettable moments around the world.
          </p>
          <button
            onClick={goGallery}
            className="group mt-12 inline-flex items-center gap-3 border border-ink-50/60 px-8 py-4 text-[11px] uppercase tracking-widest2 transition-all duration-300 hover:bg-ink-50 hover:text-ink-950"
          >
            Explore Photo Gallery
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={1.5} />
          </button>
        </div>

        <button
          onClick={goGallery}
          aria-label="Scroll to gallery"
          className="absolute bottom-10 left-1/2 z-10 -translate-x-1/2 text-ink-50/70 transition-colors hover:text-ink-50"
        >
          <svg width="18" height="30" viewBox="0 0 18 30" fill="none" className="animate-bounce">
            <path d="M9 1v26M2 21l7 7 7-7" stroke="currentColor" strokeWidth="1.2" />
          </svg>
        </button>
      </section>

      {/* Introduction */}
      <section className="bg-ink-50">
        <div className="mx-auto max-w-3xl px-6 py-28 text-center md:py-36">
          <p className="text-[11px] uppercase tracking-widest2 text-ink-400">Introduction</p>
          <p className="mt-8 font-serif text-2xl font-light leading-relaxed text-ink-800 md:text-3xl">
            “I am a photography enthusiast who enjoys capturing the beauty of nature, landscapes,
            architecture and the world through my travels.”
          </p>
          <button
            onClick={() => onNavigate('about')}
            className="mt-10 text-[11px] uppercase tracking-widest2 text-ink-500 underline-offset-8 transition-colors hover:text-ink-900 hover:underline"
          >
            Behind the Lens
          </button>
        </div>
      </section>

      {/* Featured preview */}
      {heroPhoto && (
        <section className="bg-ink-50 pb-28">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <button onClick={goGallery} className="group relative block w-full overflow-hidden text-left">
              <PhotoImage photo={heroPhoto} full className="w-full" />
              <div className="absolute inset-0 flex items-end justify-between bg-gradient-to-t from-ink-950/70 via-transparent to-transparent p-8 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                <div>
                  <p className="text-[10px] uppercase tracking-widest2 text-ink-100">Featured</p>
                  <p className="mt-1 font-serif text-2xl text-white">{heroPhoto.title}</p>
                </div>
                <ArrowRight className="h-6 w-6 text-white" strokeWidth={1.5} />
              </div>
            </button>
          </div>
        </section>
      )}
    </div>
  );
}
