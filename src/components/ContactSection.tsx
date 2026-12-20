import { useState, type FormEvent } from 'react';
import { CheckCircle2, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { getWhatsAppUrl, STUDIO_CONFIG } from '../config/studio';

interface FormState {
  name: string;
  phone: string;
  locality: string;
  propertyType: string;
  message: string;
}

const INITIAL_FORM: FormState = {
  name: '',
  phone: '',
  locality: '',
  propertyType: '3BHK Apartment',
  message: '',
};

export function ContactSection() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [status, setStatus] = useState<'idle' | 'submitting' | 'submitted' | 'error'>('idle');

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    // If a free Web3Forms key is configured, send directly via static API (₹0/month).
    if (STUDIO_CONFIG.web3formsAccessKey) {
      setStatus('submitting');
      try {
        const response = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            access_key: STUDIO_CONFIG.web3formsAccessKey,
            subject: `New Bangalore Interior Inquiry — ${form.name} (${form.locality})`,
            ...form,
          }),
        });
        if (!response.ok) throw new Error('Submission failed');
        setStatus('submitted');
        setForm(INITIAL_FORM);
        return;
      } catch {
        setStatus('error');
        return;
      }
    }

    // Zero-config fallback: open WhatsApp with the inquiry details pre-filled
    const summary = [
      `Hi ${STUDIO_CONFIG.name}, I'd like to book an interior consultation.`,
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      `Locality: ${form.locality || 'Bangalore'}`,
      `Property: ${form.propertyType}`,
      form.message ? `Notes: ${form.message}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    window.open(getWhatsAppUrl(summary), '_blank', 'noopener,noreferrer');
    setStatus('submitted');
  }

  return (
    <section id="contact" className="border-t border-stone-200 bg-stone-900 text-stone-100">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-12 lg:px-8">
        {/* Studio Details & Bangalore Service Areas */}
        <div className="lg:col-span-5">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta-500">
            Start a Project
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-white sm:text-4xl">
            Let&apos;s design your Bangalore space.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-stone-300 sm:text-base">
            Share your floor plan or possession timeline. We offer a complimentary 30-minute
            discovery call and site visit within Bengaluru.
          </p>

          <div className="mt-8 space-y-4 text-sm text-stone-300">
            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-terracotta-500" />
              <span>{STUDIO_CONFIG.address}</span>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="h-4 w-4 shrink-0 text-terracotta-500" />
              <a href={`tel:${STUDIO_CONFIG.phoneDisplay}`} className="hover:text-white">
                {STUDIO_CONFIG.phoneDisplay}
              </a>
            </div>
            <div className="flex items-center gap-3">
              <Mail className="h-4 w-4 shrink-0 text-terracotta-500" />
              <a href={`mailto:${STUDIO_CONFIG.email}`} className="hover:text-white">
                {STUDIO_CONFIG.email}
              </a>
            </div>
          </div>

          <div className="mt-8">
            <p className="text-xs font-semibold uppercase tracking-wider text-stone-400">
              Primary Service Areas
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {STUDIO_CONFIG.serviceAreas.map((area) => (
                <span
                  key={area}
                  className="rounded-full border border-stone-700 bg-stone-800/80 px-3 py-1 text-xs text-stone-300"
                >
                  {area}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Controlled Consultation Form */}
        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-stone-800 bg-stone-800/50 p-6 sm:p-8"
          >
            <h3 className="font-serif text-2xl font-semibold text-white">
              Request a Free Consultation
            </h3>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="block text-xs font-medium text-stone-300">
                  Full Name *
                </label>
                <input
                  id="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="e.g., Ananya Rao"
                  className="mt-1.5 w-full rounded-lg border border-stone-700 bg-stone-900 px-3.5 py-2.5 text-sm text-white placeholder-stone-500 focus:border-terracotta-500 focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-xs font-medium text-stone-300">
                  Phone / WhatsApp *
                </label>
                <input
                  id="phone"
                  type="tel"
                  required
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="+91 98XXX XXXXX"
                  className="mt-1.5 w-full rounded-lg border border-stone-700 bg-stone-900 px-3.5 py-2.5 text-sm text-white placeholder-stone-500 focus:border-terracotta-500 focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="locality" className="block text-xs font-medium text-stone-300">
                  Bangalore Locality *
                </label>
                <input
                  id="locality"
                  type="text"
                  required
                  value={form.locality}
                  onChange={(e) => setForm({ ...form, locality: e.target.value })}
                  placeholder="e.g., Indiranagar, Whitefield"
                  className="mt-1.5 w-full rounded-lg border border-stone-700 bg-stone-900 px-3.5 py-2.5 text-sm text-white placeholder-stone-500 focus:border-terracotta-500 focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="propertyType" className="block text-xs font-medium text-stone-300">
                  Property Type
                </label>
                <select
                  id="propertyType"
                  value={form.propertyType}
                  onChange={(e) => setForm({ ...form, propertyType: e.target.value })}
                  className="mt-1.5 w-full rounded-lg border border-stone-700 bg-stone-900 px-3.5 py-2.5 text-sm text-white focus:border-terracotta-500 focus:outline-none"
                >
                  <option>2BHK Apartment</option>
                  <option>3BHK Apartment</option>
                  <option>4BHK / Penthouse</option>
                  <option>Independent Villa</option>
                  <option>Commercial / Cafe / Office</option>
                </select>
              </div>
            </div>

            <div className="mt-4">
              <label htmlFor="message" className="block text-xs font-medium text-stone-300">
                Project Notes (Possession date, approximate area, or style)
              </label>
              <textarea
                id="message"
                rows={3}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell us a little about your space and timeline..."
                className="mt-1.5 w-full rounded-lg border border-stone-700 bg-stone-900 px-3.5 py-2.5 text-sm text-white placeholder-stone-500 focus:border-terracotta-500 focus:outline-none"
              />
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <button
                type="submit"
                disabled={status === 'submitting'}
                className="inline-flex items-center gap-2 rounded-full bg-terracotta-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-terracotta-500 disabled:opacity-60"
              >
                <MessageCircle className="h-4 w-4" />
                <span>
                  {status === 'submitting' ? 'Sending...' : 'Send Inquiry'}
                </span>
              </button>

              {status === 'submitted' && (
                <p className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-400">
                  <CheckCircle2 className="h-4 w-4" />
                  <span>Thank you! Your inquiry is ready.</span>
                </p>
              )}
              {status === 'error' && (
                <p className="text-xs text-rose-400">
                  Could not submit right now. Please message us directly on WhatsApp.
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
