import { useState } from 'react';
import { Mail, MapPin, Instagram, Facebook, Youtube, CheckCircle, Send } from 'lucide-react';
import { supabase } from '@/lib/supabase';

type Status = 'idle' | 'sending' | 'success' | 'error';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const INITIAL: FormState = { name: '', email: '', subject: '', message: '' };

export default function Contact() {
  const [form, setForm] = useState<FormState>(INITIAL);
  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [status, setStatus] = useState<Status>('idle');

  const validate = (): boolean => {
    const next: Partial<FormState> = {};
    if (!form.name.trim()) next.name = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = 'Please enter a valid email address.';
    if (!form.message.trim()) next.message = 'Please enter a message.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus('sending');
    const { error } = await supabase.from('contact_messages').insert({
      name: form.name.trim(),
      email: form.email.trim(),
      subject: form.subject.trim() || null,
      message: form.message.trim(),
    });
    if (error) {
      setStatus('error');
      return;
    }
    setStatus('success');
    setForm(INITIAL);
  };

  const field =
    'w-full border-b border-ink-300 bg-transparent py-3 text-sm text-ink-900 placeholder-ink-400 outline-none transition-colors focus:border-ink-900';

  return (
    <div className="bg-ink-50 pb-28 pt-28 md:pt-36">
      <div className="mx-auto max-w-5xl px-6 lg:px-10">
        <p className="text-center text-[11px] uppercase tracking-widest2 text-ink-400">Get in Touch</p>
        <h1 className="mt-4 text-center font-serif text-4xl font-light text-ink-900 md:text-6xl">Contact</h1>
        <p className="mx-auto mt-6 max-w-xl text-center text-sm leading-relaxed text-ink-500">
          Have a question about a photograph, an exhibition, or a collaboration? I would love to hear from you.
        </p>

        <div className="mt-16 grid gap-16 md:grid-cols-5">
          {/* Form */}
          <form onSubmit={submit} noValidate className="space-y-10 md:col-span-3">
            <div className="grid gap-10 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="text-[11px] uppercase tracking-widest2 text-ink-500">
                  Name
                </label>
                <input
                  id="name"
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your name"
                  className={field}
                />
                {errors.name && <p className="mt-2 text-xs text-red-600">{errors.name}</p>}
              </div>
              <div>
                <label htmlFor="email" className="text-[11px] uppercase tracking-widest2 text-ink-500">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com"
                  className={field}
                />
                {errors.email && <p className="mt-2 text-xs text-red-600">{errors.email}</p>}
              </div>
            </div>

            <div>
              <label htmlFor="subject" className="text-[11px] uppercase tracking-widest2 text-ink-500">
                Subject
              </label>
              <input
                id="subject"
                type="text"
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                placeholder="What is this about?"
                className={field}
              />
            </div>

            <div>
              <label htmlFor="message" className="text-[11px] uppercase tracking-widest2 text-ink-500">
                Message
              </label>
              <textarea
                id="message"
                rows={5}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Write your message..."
                className={`${field} resize-none`}
              />
              {errors.message && <p className="mt-2 text-xs text-red-600">{errors.message}</p>}
            </div>

            <button
              type="submit"
              disabled={status === 'sending'}
              className="inline-flex items-center gap-3 border border-ink-900 px-8 py-4 text-[11px] uppercase tracking-widest2 text-ink-900 transition-colors hover:bg-ink-900 hover:text-ink-50 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {status === 'sending' ? 'Sending...' : 'Submit'}
              <Send className="h-4 w-4" strokeWidth={1.5} />
            </button>

            {status === 'success' && (
              <p className="flex items-center gap-2 text-sm text-green-700">
                <CheckCircle className="h-4 w-4" strokeWidth={1.5} />
                Thank you — your message has been sent. I will reply soon.
              </p>
            )}
            {status === 'error' && (
              <p className="text-sm text-red-600">
                Something went wrong while sending your message. Please try again.
              </p>
            )}
          </form>

          {/* Details */}
          <aside className="space-y-10 md:col-span-2">
            <div>
              <p className="text-[11px] uppercase tracking-widest2 text-ink-400">Email</p>
              <a
                href="mailto:skliu8@hotmail.com"
                className="mt-3 flex items-center gap-3 text-sm text-ink-700 transition-colors hover:text-ink-950"
              >
                <Mail className="h-4 w-4 text-ink-400" strokeWidth={1.5} />
                skliu8@hotmail.com
              </a>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-widest2 text-ink-400">Location</p>
              <p className="mt-3 flex items-center gap-3 text-sm text-ink-700">
                <MapPin className="h-4 w-4 text-ink-400" strokeWidth={1.5} />
                Taipei, Taiwan
              </p>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-widest2 text-ink-400">Social Media</p>
              <div className="mt-3 flex gap-4">
                {[Instagram, Facebook, Youtube].map((Icon, i) => (
                  <a
                    key={i}
                    href="#"
                    aria-label={['Instagram', 'Facebook', 'YouTube'][i]}
                    className="flex h-10 w-10 items-center justify-center border border-ink-200 text-ink-500 transition-colors hover:border-ink-900 hover:text-ink-900"
                  >
                    <Icon className="h-4 w-4" strokeWidth={1.5} />
                  </a>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
