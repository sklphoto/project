import { useEffect, useMemo, useState } from 'react';
import { useAuth } from '@/lib/auth';
import { supabase } from '@/lib/supabase';
import type { Photo } from '@/lib/types';
import { PhotoImage } from '@/components';
import { Plus, Pencil, Trash2, X, Check, LogOut, ArrowUp, ArrowDown } from 'lucide-react';

const CATEGORIES = ['landscape', 'impressionistic', 'monochrome', 'iphone', 'video'] as const;
const SUBCOLLECTIONS = ['Italy', 'Germany', 'Japan', 'China', 'England', 'Switzerland', 'Spain', 'Taiwan'] as const;

interface FormState {
  title: string;
  category: string;
  subcollection: string;
  image_url: string;
  width: string;
  height: string;
  sort_order: string;
}

const EMPTY_FORM: FormState = {
  title: '',
  category: 'landscape',
  subcollection: '',
  image_url: '',
  width: '',
  height: '',
  sort_order: '0',
};

export default function Admin() {
  const { signOut } = useAuth();
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [editing, setEditing] = useState<Photo | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [filter, setFilter] = useState<string>('all');

  const load = async () => {
    setLoading(true);
    const { data, error: err } = await supabase
      .from('photos')
      .select('*')
      .order('category')
      .order('sort_order');
    if (err) setError('Could not load photos. Please refresh.');
    else setPhotos(data ?? []);
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  const visible = useMemo(
    () => (filter === 'all' ? photos : photos.filter((p) => p.category === filter)),
    [photos, filter],
  );

  const startAdd = () => {
    setEditing(null);
    setForm(EMPTY_FORM);
    setFormError(null);
    setShowForm(true);
  };

  const startEdit = (photo: Photo) => {
    setEditing(photo);
    setForm({
      title: photo.title,
      category: photo.category,
      subcollection: photo.subcollection ?? '',
      image_url: photo.image_url,
      width: photo.width?.toString() ?? '',
      height: photo.height?.toString() ?? '',
      sort_order: photo.sort_order.toString(),
    });
    setFormError(null);
    setShowForm(true);
  };

  const remove = async (photo: Photo) => {
    if (!window.confirm(`Delete "${photo.title}"? This cannot be undone.`)) return;
    const { error: err } = await supabase.from('photos').delete().eq('id', photo.id);
    if (err) setError('Could not delete the photo. Please try again.');
    else setPhotos((prev) => prev.filter((p) => p.id !== photo.id));
  };

  const move = async (photo: Photo, direction: -1 | 1) => {
    const swap = visible[visible.indexOf(photo) + direction];
    if (!swap) return;
    setPhotos((prev) => prev.map((p) => (p.id === photo.id ? { ...p, sort_order: swap.sort_order } : p.id === swap.id ? { ...p, sort_order: photo.sort_order } : p)));
    await Promise.all([
      supabase.from('photos').update({ sort_order: swap.sort_order }).eq('id', photo.id),
      supabase.from('photos').update({ sort_order: photo.sort_order }).eq('id', swap.id),
    ]);
  };

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (!form.title.trim() || !form.image_url.trim()) {
      setFormError('Title and image URL are required.');
      return;
    }
    if (!/^https?:\/\/.+/.test(form.image_url.trim())) {
      setFormError('Image URL must start with http:// or https://');
      return;
    }

    const width = parseInt(form.width, 10);
    const height = parseInt(form.height, 10);
    const record = {
      title: form.title.trim(),
      category: form.category,
      subcollection: form.subcollection || null,
      image_url: form.image_url.trim(),
      width: Number.isFinite(width) && width > 0 ? width : null,
      height: Number.isFinite(height) && height > 0 ? height : null,
      sort_order: Number.isFinite(parseInt(form.sort_order, 10)) ? parseInt(form.sort_order, 10) : 0,
    };

    setSaving(true);
    const { error: err } = editing
      ? await supabase.from('photos').update(record).eq('id', editing.id)
      : await supabase.from('photos').insert(record);
    setSaving(false);

    if (err) {
      setFormError('Could not save. Make sure you are signed in as the site owner.');
      return;
    }
    setShowForm(false);
    load();
  };

  const field =
    'w-full border border-ink-300 bg-white px-3 py-2.5 text-sm text-ink-900 placeholder-ink-400 outline-none transition-colors focus:border-ink-900';

  return (
    <div className="min-h-screen bg-ink-100 pb-24 pt-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="font-serif text-3xl font-light text-ink-900">Photo Manager</h1>
            <p className="mt-1 text-xs text-ink-500">{photos.length} photos in the collection</p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={startAdd}
              className="inline-flex items-center gap-2 bg-ink-900 px-5 py-3 text-[11px] uppercase tracking-widest2 text-ink-50 transition-colors hover:bg-ink-800"
            >
              <Plus className="h-4 w-4" strokeWidth={1.5} />
              Add Photo
            </button>
            <button
              onClick={async () => {
                await signOut();
                window.location.hash = '#/home';
              }}
              className="inline-flex items-center gap-2 border border-ink-300 px-5 py-3 text-[11px] uppercase tracking-widest2 text-ink-600 transition-colors hover:border-ink-900 hover:text-ink-900"
            >
              <LogOut className="h-4 w-4" strokeWidth={1.5} />
              Sign Out
            </button>
          </div>
        </div>

        {error && (
          <p className="mt-6 border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-700">{error}</p>
        )}

        {/* Category filter */}
        <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
          {['all', ...CATEGORIES].map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`text-[11px] font-medium uppercase tracking-widest2 transition-colors ${
                filter === cat ? 'font-semibold text-ink-900' : 'text-ink-400 hover:text-ink-700'
              }`}
            >
              {cat === 'all' ? 'All' : cat}
            </button>
          ))}
        </div>

        {/* Form */}
        {showForm && (
          <form onSubmit={save} className="mt-8 border border-ink-200 bg-ink-50 p-6">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="font-serif text-xl text-ink-900">{editing ? 'Edit Photo' : 'New Photo'}</h2>
              <button type="button" onClick={() => setShowForm(false)} aria-label="Close form">
                <X className="h-5 w-5 text-ink-400 transition-colors hover:text-ink-900" strokeWidth={1.5} />
              </button>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <label className="block">
                <span className="text-[11px] uppercase tracking-widest2 text-ink-500">Title *</span>
                <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className={`${field} mt-1.5`} placeholder="Photo title" />
              </label>
              <label className="block">
                <span className="text-[11px] uppercase tracking-widest2 text-ink-500">Category *</span>
                <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className={`${field} mt-1.5`}>
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </label>
              <label className="block md:col-span-2">
                <span className="text-[11px] uppercase tracking-widest2 text-ink-500">Image URL *</span>
                <input value={form.image_url} onChange={(e) => setForm({ ...form, image_url: e.target.value })} className={`${field} mt-1.5`} placeholder="https://..." />
              </label>
              <label className="block">
                <span className="text-[11px] uppercase tracking-widest2 text-ink-500">Subcollection (Landscape only)</span>
                <select value={form.subcollection} onChange={(e) => setForm({ ...form, subcollection: e.target.value })} className={`${field} mt-1.5`}>
                  <option value="">None</option>
                  {SUBCOLLECTIONS.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </label>
              <div className="grid grid-cols-3 gap-4">
                <label className="block">
                  <span className="text-[11px] uppercase tracking-widest2 text-ink-500">Width</span>
                  <input type="number" min="1" value={form.width} onChange={(e) => setForm({ ...form, width: e.target.value })} className={`${field} mt-1.5`} placeholder="1200" />
                </label>
                <label className="block">
                  <span className="text-[11px] uppercase tracking-widest2 text-ink-500">Height</span>
                  <input type="number" min="1" value={form.height} onChange={(e) => setForm({ ...form, height: e.target.value })} className={`${field} mt-1.5`} placeholder="800" />
                </label>
                <label className="block">
                  <span className="text-[11px] uppercase tracking-widest2 text-ink-500">Order</span>
                  <input type="number" value={form.sort_order} onChange={(e) => setForm({ ...form, sort_order: e.target.value })} className={`${field} mt-1.5`} />
                </label>
              </div>
            </div>

            {form.image_url && /^https?:\/\/.+/.test(form.image_url) && (
              <div className="mt-4 w-40">
                <img src={form.image_url} alt="Preview" className="w-full rounded-sm object-cover" onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }} />
              </div>
            )}

            {formError && <p className="mt-4 text-xs text-red-600">{formError}</p>}

            <button
              type="submit"
              disabled={saving}
              className="mt-6 inline-flex items-center gap-2 bg-ink-900 px-6 py-3 text-[11px] uppercase tracking-widest2 text-ink-50 transition-colors hover:bg-ink-800 disabled:opacity-50"
            >
              <Check className="h-4 w-4" strokeWidth={1.5} />
              {saving ? 'Saving...' : editing ? 'Save Changes' : 'Add Photo'}
            </button>
          </form>
        )}

        {/* Photo list */}
        {loading ? (
          <p className="mt-10 text-sm text-ink-400">Loading...</p>
        ) : (
          <div className="mt-8 space-y-4">
            {visible.map((photo) => (
              <div key={photo.id} className="flex items-center gap-5 border border-ink-200 bg-ink-50 p-4">
                <div className="w-28 shrink-0">
                  <PhotoImage photo={photo} className="w-full rounded-sm" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-ink-900">{photo.title}</p>
                  <p className="mt-1 text-xs text-ink-500">
                    {photo.category}
                    {photo.subcollection ? ` · ${photo.subcollection}` : ''} · order {photo.sort_order}
                  </p>
                  <p className="mt-1 truncate text-xs text-ink-400">{photo.image_url}</p>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <button onClick={() => move(photo, -1)} aria-label="Move up" className="p-2 text-ink-400 transition-colors hover:text-ink-900">
                    <ArrowUp className="h-4 w-4" strokeWidth={1.5} />
                  </button>
                  <button onClick={() => move(photo, 1)} aria-label="Move down" className="p-2 text-ink-400 transition-colors hover:text-ink-900">
                    <ArrowDown className="h-4 w-4" strokeWidth={1.5} />
                  </button>
                  <button onClick={() => startEdit(photo)} aria-label="Edit" className="p-2 text-ink-400 transition-colors hover:text-ink-900">
                    <Pencil className="h-4 w-4" strokeWidth={1.5} />
                  </button>
                  <button onClick={() => remove(photo)} aria-label="Delete" className="p-2 text-ink-400 transition-colors hover:text-red-600">
                    <Trash2 className="h-4 w-4" strokeWidth={1.5} />
                  </button>
                </div>
              </div>
            ))}
            {visible.length === 0 && <p className="text-sm text-ink-400">No photos in this category yet.</p>}
          </div>
        )}
      </div>
    </div>
  );
}
