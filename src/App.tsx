import { useEffect, useMemo, useState } from 'react';
import { Navbar, Footer } from '@/components';
import { fetchPhotos } from '@/lib/photos';
import { AuthProvider, useAuth } from '@/lib/auth';
import type { Photo } from '@/lib/types';
import Home from '@/pages/Home';
import Gallery from '@/pages/Gallery';
import About from '@/pages/About';
import Contact from '@/pages/Contact';
import Privacy from '@/pages/Privacy';
import AdminLogin from '@/pages/AdminLogin';
import Admin from '@/pages/Admin';

function getCurrentTarget(): string {
  const hash = window.location.hash.replace('#/', '');
  return hash || 'home';
}

function Shell() {
  const [target, setTarget] = useState(getCurrentTarget);
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const onHash = () => setTarget(getCurrentTarget());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [target]);

  useEffect(() => {
    fetchPhotos()
      .then(setPhotos)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  const navigate = (next: string) => {
    window.location.hash = `#/${next}`;
    setTarget(next);
  };

  const heroPhoto = useMemo(
    () => photos.find((p) => p.title === 'Dawn over the Dolomites') ?? photos[0] ?? null,
    [photos],
  );

  const category = target.startsWith('gallery/') ? target.split('/')[1] : null;
  const { session, isAdmin, loading: authLoading } = useAuth();

  if (target === 'admin') {
    if (authLoading) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-ink-50 text-sm text-ink-400">Loading...</div>
      );
    }
    if (!session) return <AdminLogin />;
    if (!isAdmin) {
      return (
        <SignOutWrapper />
      );
    }
    return <Admin />;
  }

  return (
    <div className="flex min-h-screen flex-col bg-ink-50 font-sans text-ink-900 antialiased">
      <Navbar current={target} onNavigate={navigate} />

      <main className="flex-1">
        {target === 'home' && <Home heroPhoto={heroPhoto} onNavigate={navigate} />}
        {category && (
          <Gallery
            photos={photos}
            loading={loading}
            category={category}
            onCategoryChange={(cat) => navigate(`gallery/${cat}`)}
          />
        )}
        {target === 'about' && <About onNavigate={navigate} />}
        {target === 'contact' && <Contact />}
        {target === 'privacy' && <Privacy />}
        {target !== 'home' && !category && target !== 'about' && target !== 'contact' && target !== 'privacy' && (
          <div className="flex min-h-[60vh] items-center justify-center pt-24 text-sm text-ink-400">
            Page not found. <button onClick={() => navigate('home')} className="ml-2 underline">Go home</button>
          </div>
        )}
      </main>

      {error && (
        <div className="bg-red-50 px-6 py-3 text-center text-xs text-red-700">
          Could not load the photo collection: {error}
        </div>
      )}

      <Footer onNavigate={navigate} />
    </div>
  );
}

function SignOutWrapper() {
  const { signOut } = useAuth();
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-ink-50 px-6 pt-16 text-center">
      <p className="text-sm text-ink-600">This account does not have admin access.</p>
      <button
        onClick={async () => {
          await signOut();
          window.location.hash = '#/home';
        }}
        className="text-xs text-ink-400 underline hover:text-ink-900"
      >
        Sign out
      </button>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <Shell />
    </AuthProvider>
  );
}
