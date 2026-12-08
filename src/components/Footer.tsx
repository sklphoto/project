import { Aperture, Instagram, Facebook, Youtube, Mail } from 'lucide-react';

interface Props {
  onNavigate: (target: string) => void;
}

export default function Footer({ onNavigate }: Props) {
  const links = [
    { label: 'Home', target: 'home' },
    { label: 'Portfolio', target: 'gallery/landscape' },
    { label: 'About Me', target: 'about' },
    { label: 'Contact', target: 'contact' },
  ];

  return (
    <footer className="bg-ink-950 text-ink-300">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <div className="flex flex-col items-center gap-10 md:flex-row md:items-start md:justify-between">
          <div className="flex flex-col items-center gap-3 md:items-start">
            <div className="flex items-center gap-2.5 text-ink-50">
              <Aperture className="h-5 w-5" strokeWidth={1.5} />
              <span className="font-serif text-2xl">Steve Liu · Photography</span>
            </div>
            <p className="max-w-xs text-center text-xs leading-relaxed tracking-wide md:text-left">
              Capturing the beauty of nature, landscapes and unforgettable moments around the world.
            </p>
            <div className="flex items-center gap-4 pt-1">
              {[
                { icon: Instagram, label: 'Instagram' },
                { icon: Facebook, label: 'Facebook' },
                { icon: Youtube, label: 'YouTube' },
                { icon: Mail, label: 'Email' },
              ].map(({ icon: Icon, label }) => (
                <a
                  key={label}
                  href={label === 'Email' ? 'mailto:skliu8@hotmail.com' : '#'}
                  aria-label={label}
                  className="text-ink-400 transition-colors hover:text-ink-50"
                >
                  <Icon className="h-4 w-4" strokeWidth={1.5} />
                </a>
              ))}
            </div>
          </div>

          <nav className="flex flex-col items-center gap-3 md:items-start" aria-label="Footer navigation">
            <p className="text-[11px] uppercase tracking-widest2 text-ink-500">Explore</p>
            {links.map((link) => (
              <button
                key={link.target}
                onClick={() => onNavigate(link.target)}
                className="text-sm transition-colors hover:text-ink-50"
              >
                {link.label}
              </button>
            ))}
          </nav>

          <div className="flex flex-col items-center gap-3 text-center md:items-start md:text-left">
            <p className="text-[11px] uppercase tracking-widest2 text-ink-500">Contact</p>
            <a href="mailto:skliu8@hotmail.com" className="text-sm transition-colors hover:text-ink-50">
              skliu8@hotmail.com
            </a>
            <p className="text-sm">Fremont, CA</p>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center gap-3 border-t border-ink-800 pt-8 text-xs text-ink-500 md:flex-row md:justify-between">
          <p>&copy; {new Date().getFullYear()} Steve Liu. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <button onClick={() => onNavigate('privacy')} className="transition-colors hover:text-ink-50">
              Privacy Policy
            </button>
            <button
              onClick={() => onNavigate('admin')}
              className="text-ink-700 transition-colors hover:text-ink-50"
              aria-label="Photo manager"
            >
              Admin
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
