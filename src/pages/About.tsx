import { Camera, Globe, Mountain } from 'lucide-react';

interface Props {
  onNavigate: (target: string) => void;
}

export default function About({ onNavigate }: Props) {
  return (
    <div className="bg-ink-50 pb-28 pt-28 md:pt-36">
      <div className="mx-auto max-w-5xl px-6 lg:px-10">
        <p className="text-center text-[11px] uppercase tracking-widest2 text-ink-400">About Me</p>
        <h1 className="mt-4 text-center font-serif text-4xl font-light text-ink-900 md:text-6xl">
          Behind the Lens
        </h1>

        <div className="mt-16 grid items-start gap-12 md:grid-cols-2 md:gap-16">
          <div className="overflow-hidden rounded-sm bg-ink-200">
            <img
              src="https://images.pexels.com/photos/18781953/pexels-photo-18781953.jpeg?auto=compress&cs=tinysrgb&h=627&fit=crop&w=1200"
              alt="Steve Liu — photographer"
              loading="lazy"
              className="aspect-[4/5] w-full object-cover"
            />
          </div>

          <div>
            <p className="font-serif text-2xl font-light leading-relaxed text-ink-800">
              “I am a photography enthusiast who enjoys capturing the beauty of nature, landscapes,
              architecture and the world through my travels.”
            </p>
            <p className="mt-8 text-sm leading-relaxed text-ink-500">
              Every journey is an opportunity to see the world differently — through the shifting
              light of early morning, the geometry of a city facade, or the quiet stillness of an
              alpine lake. This collection gathers those moments across Italy, Germany, Japan,
              China and beyond.
            </p>

            <div className="mt-12 space-y-8">
              {[
                {
                  icon: Mountain,
                  title: 'Landscape & Nature',
                  text: 'From the Dolomites to the Great Wall — chasing light across mountains, lakes and open skies.',
                },
                {
                  icon: Globe,
                  title: 'Travel & Culture',
                  text: 'Temples, villages and streets: photographing the character of places and the people who shape them.',
                },
                {
                  icon: Camera,
                  title: 'Fine Art & Monochrome',
                  text: 'Reducing a scene to form, tone and texture — photography as quiet, considered art.',
                },
              ].map(({ icon: Icon, title, text }) => (
                <div key={title} className="flex gap-5">
                  <Icon className="mt-0.5 h-5 w-5 shrink-0 text-ink-400" strokeWidth={1.5} />
                  <div>
                    <p className="text-sm font-medium tracking-wide text-ink-900">{title}</p>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-500">{text}</p>
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={() => onNavigate('gallery/landscape')}
              className="mt-12 border border-ink-900 px-8 py-4 text-[11px] uppercase tracking-widest2 text-ink-900 transition-colors hover:bg-ink-900 hover:text-ink-50"
            >
              View My Work
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
