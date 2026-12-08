import { useEffect, useState } from 'react';
import { Menu, X, Aperture } from 'lucide-react';

export const NAV_ITEMS = [
  { label: 'Home', target: 'home' },
  { label: 'Landscape', target: 'gallery/landscape' },
  { label: 'Impressionistic', target: 'gallery/impressionistic' },
  { label: 'Monochrome', target: 'gallery/monochrome' },
  { label: 'iPhone', target: 'gallery/iphone' },
  { label: 'Video', target: 'gallery/video' },
  { label: 'About', target: 'about' },
  { label: 'Contact', target: 'contact' },
] as const;

interface Props {
  current: string;
  onNavigate: (target: string) => void;
}

export default function Navbar({ current, onNavigate }: Props) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const onHome = current === 'home' || current.startsWith('gallery');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const go = (target: string) => {
    setOpen(false);
    onNavigate(target);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        scrolled || open
          ? 'bg-ink-950/95 text-ink-50 shadow-lg shadow-black/10 backdrop-blur'
          : onHome
            ? 'text-ink-50'
            : 'bg-ink-50/95 text-ink-900 backdrop-blur'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 md:h-20 lg:px-10">
        <button
          onClick={() => go('home')}
          className="flex items-center gap-2.5 transition-opacity hover:opacity-80"
          aria-label="Photography — home"
        >
          <Aperture className="h-5 w-5" strokeWidth={1.5} />
          <span className="font-serif text-xl tracking-wide md:text-2xl">Steve Liu · Photography</span>
        </button>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => {
            const active = current === item.target;
            return (
              <button
                key={item.target}
                onClick={() => go(item.target)}
                className={`group relative text-[11px] font-medium uppercase tracking-widest2 transition-colors ${
                  active ? 'font-semibold' : 'hover:opacity-80'
                }`}
              >
                {item.label}
                <span
                  className={`absolute -bottom-1.5 left-0 h-px bg-current transition-all duration-300 ${
                    active ? 'w-full' : 'w-0 group-hover:w-full'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        <button
          className="lg:hidden"
          onClick={() => setOpen(!open)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <X className="h-6 w-6" strokeWidth={1.5} /> : <Menu className="h-6 w-6" strokeWidth={1.5} />}
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`fixed inset-0 top-16 z-30 bg-ink-950 transition-opacity duration-300 lg:hidden ${
          open ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
      >
        <nav className="flex h-full flex-col items-center justify-center gap-8" aria-label="Mobile navigation">
          {NAV_ITEMS.map((item, i) => (
            <button
              key={item.target}
              onClick={() => go(item.target)}
              className={`font-serif text-3xl transition-all duration-500 ${
                open ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
              } ${current === item.target ? 'text-ink-50' : 'text-ink-300'}`}
              style={{ transitionDelay: `${i * 50}ms` }}
            >
              {item.label}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
}
