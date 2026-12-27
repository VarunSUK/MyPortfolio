import React, { useState } from 'react';
import Section from './Section';
import { profile } from '../data/profile';

// With a backend the form sends the message itself. On static hosting it opens the visitor's email app.
const CONTACT_API = import.meta.env.VITE_CONTACT_API ?? (import.meta.env.DEV ? '/api/contact' : '');

const fields = [
  { name: 'name', label: 'Name', type: 'text', autoComplete: 'name' },
  { name: 'email', label: 'Email', type: 'email', autoComplete: 'email' },
];
const inputClass =
  'mt-1 block w-full rounded-lg border border-white/15 bg-night/70 px-3 py-2 text-white focus:border-neon-blue focus:outline-none';
const emptyForm = { name: '', email: '', message: '' };

const Contact = () => {
  const [form, setForm] = useState(emptyForm);
  const [status, setStatus] = useState({ type: 'idle', text: '' });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!CONTACT_API) {
      const subject = encodeURIComponent(`Portfolio message from ${form.name}`);
      const body = encodeURIComponent(`${form.message}\n\n${form.name}\n${form.email}`);
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
      setStatus({ type: 'success', text: 'Your email app should open with the message ready to send.' });
      return;
    }
    setStatus({ type: 'loading', text: '' });
    try {
      const res = await fetch(CONTACT_API, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.message);
      setStatus({ type: 'success', text: 'Message sent. Thank you!' });
      setForm(emptyForm);
    } catch (err) {
      setStatus({ type: 'error', text: err.message || 'Your message could not be sent. Please email me instead.' });
    }
  };

  return (
    <Section id="contact" title="Get in touch">
      <div className="panel mx-auto max-w-xl p-6 md:p-10">
        <p className="mb-6 text-center text-slate-300">
          Send a message here or email{' '}
          <a href={`mailto:${profile.email}`} className="text-neon-blue hover:underline">
            {profile.email}
          </a>
        </p>
        <form className="space-y-5" onSubmit={handleSubmit}>
          {fields.map((field) => (
            <label key={field.name} className="block text-sm font-medium text-slate-300">
              {field.label}
              <input
                type={field.type}
                name={field.name}
                autoComplete={field.autoComplete}
                required
                value={form[field.name]}
                onChange={handleChange}
                className={inputClass}
              />
            </label>
          ))}
          <label className="block text-sm font-medium text-slate-300">
            Message
            <textarea name="message" rows="4" required value={form.message} onChange={handleChange} className={inputClass} />
          </label>
          <button
            type="submit"
            disabled={status.type === 'loading'}
            className="w-full cursor-pointer rounded-full bg-neon-blue px-4 py-3 font-semibold text-night transition hover:brightness-110 disabled:opacity-60"
          >
            {status.type === 'loading' ? 'Sending...' : 'Send message'}
          </button>
          <p aria-live="polite" className={`min-h-6 text-center ${status.type === 'error' ? 'text-red-400' : 'text-neon-teal'}`}>
            {status.text}
          </p>
        </form>
      </div>
    </Section>
  );
};

export default Contact;
