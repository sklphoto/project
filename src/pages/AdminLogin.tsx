import { useState } from 'react';
import { useAuth } from '@/lib/auth';
import { Aperture, LogIn } from 'lucide-react';

type Mode = 'signin' | 'signup';

export default function AdminLogin() {
  const { signIn, signUp } = useAuth();
  const [mode, setMode] = useState<Mode>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setNotice(null);
    setBusy(true);
    const result = mode === 'signin' ? await signIn(email, password) : await signUp(email, password);
    setBusy(false);
    if (result.error) setError(result.error);
    else if (mode === 'signup') setNotice('Account created. If this is the site-owner email, admin access is granted automatically.');
  };

  const field =
    'w-full border border-ink-300 bg-white px-4 py-3 text-sm text-ink-900 placeholder-ink-400 outline-none transition-colors focus:border-ink-900';

  return (
    <div className="flex min-h-screen items-center justify-center bg-ink-100 px-6 pt-16">
      <div className="w-full max-w-sm rounded-sm bg-ink-50 p-10 shadow-lg shadow-ink-900/5">
        <div className="mb-8 flex flex-col items-center gap-3 text-center">
          <Aperture className="h-7 w-7 text-ink-700" strokeWidth={1.5} />
          <h1 className="font-serif text-3xl font-light text-ink-900">Photo Manager</h1>
          <p className="text-xs tracking-wide text-ink-500">Sign in to manage your collection</p>
        </div>

        <form onSubmit={submit} className="space-y-5">
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            className={field}
            autoComplete="email"
          />
          <input
            type="password"
            required
            minLength={6}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            className={field}
            autoComplete={mode === 'signin' ? 'current-password' : 'new-password'}
          />

          {error && <p className="text-xs text-red-600">{error}</p>}
          {notice && <p className="text-xs text-green-700">{notice}</p>}

          <button
            type="submit"
            disabled={busy}
            className="inline-flex w-full items-center justify-center gap-2 bg-ink-900 px-6 py-3 text-[11px] uppercase tracking-widest2 text-ink-50 transition-colors hover:bg-ink-800 disabled:opacity-50"
          >
            <LogIn className="h-4 w-4" strokeWidth={1.5} />
            {busy ? 'Please wait...' : mode === 'signin' ? 'Sign In' : 'Create Account'}
          </button>
        </form>

        <button
          onClick={() => {
            setMode(mode === 'signin' ? 'signup' : 'signin');
            setError(null);
            setNotice(null);
          }}
          className="mt-6 w-full text-center text-xs text-ink-500 transition-colors hover:text-ink-900"
        >
          {mode === 'signin' ? 'First time? Create an owner account' : 'Already have an account? Sign in'}
        </button>
      </div>
    </div>
  );
}
