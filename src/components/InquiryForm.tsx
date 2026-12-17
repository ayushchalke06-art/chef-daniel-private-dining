import { useState } from 'react';
import type { FormEvent } from 'react';
import { CheckCircle2, CalendarDays, UtensilsCrossed, MapPin } from 'lucide-react';
import { PACKAGES, IMAGES } from '@/content';

interface FormState {
  name: string;
  contact: string;
  location: string;
  guests: string;
  package: string;
  date: string;
  notes: string;
}

const INITIAL: FormState = {
  name: '',
  contact: '',
  location: '',
  guests: '2',
  package: PACKAGES[1].name,
  date: '',
  notes: '',
};

const inputClasses =
  'w-full border border-obsidian/20 bg-white px-4 py-3.5 text-sm text-obsidian placeholder:text-obsidian/40 outline-none transition-colors focus:border-champagne';

const labelClasses =
  'mb-2 block text-[11px] font-semibold uppercase tracking-[0.18em] text-obsidian/70';

export default function InquiryForm() {
  const [form, setForm] = useState<FormState>(INITIAL);
  const [submitted, setSubmitted] = useState<FormState | null>(null);

  const update =
    (field: keyof FormState) =>
    (
      e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
    ) =>
      setForm((f) => ({ ...f, [field]: e.target.value }));

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(form);
  };

  const reset = () => {
    setForm(INITIAL);
    setSubmitted(null);
  };

  if (submitted) {
    return (
      <section id="enquire" className="bg-obsidian py-20 md:py-28">
        <div className="mx-auto max-w-2xl px-5 lg:px-8">
          <div className="border border-champagne/40 bg-obsidian-800 p-8 text-center md:p-12">
            <CheckCircle2 className="mx-auto h-14 w-14 text-champagne" />
            <h2 className="mt-6 font-display text-4xl font-medium text-ivory md:text-5xl">
              Thank You, {submitted.name.split(' ')[0] || 'Guest'}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ivory/80">
              Your private dining inquiry has been received. Chef Daniel will be in touch
              shortly at{' '}
              <span className="text-champagne">{submitted.contact}</span> to begin
              designing your menu.
            </p>

            <div className="mx-auto mt-8 grid gap-4 border-t border-champagne/20 pt-8 text-left sm:grid-cols-3">
              <div className="flex items-start gap-3">
                <UtensilsCrossed className="mt-0.5 h-4 w-4 shrink-0 text-champagne" />
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-ivory/50">
                    Package
                  </p>
                  <p className="mt-1 text-sm text-ivory">{submitted.package}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CalendarDays className="mt-0.5 h-4 w-4 shrink-0 text-champagne" />
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-ivory/50">
                    Event Date
                  </p>
                  <p className="mt-1 text-sm text-ivory">{submitted.date || 'To confirm'}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-champagne" />
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-ivory/50">
                    Location
                  </p>
                  <p className="mt-1 text-sm text-ivory">{submitted.location}</p>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={reset}
              className="mt-10 inline-flex items-center justify-center border border-champagne px-8 py-3.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-champagne transition-colors hover:bg-champagne hover:text-obsidian"
            >
              Make Another Inquiry
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="enquire" className="bg-obsidian py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <div className="grid overflow-hidden lg:grid-cols-5">
          <div
            className="relative flex items-end bg-cover bg-center p-8 md:p-12 lg:col-span-2"
            style={{ backgroundImage: `url(${IMAGES.tableDinner})` }}
          >
            <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/60 to-obsidian/30" />
            <div className="relative">
              <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-champagne">
                Private Dining Booking
              </p>
              <h2 className="mt-4 font-display text-4xl font-medium leading-tight text-ivory md:text-5xl">
                Reserve Your Evening
              </h2>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-ivory/80">
                Share a few details and Chef Daniel will reply personally with menu
                ideas, availability and a tailored quote.
              </p>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="bg-ivory p-8 md:p-12 lg:col-span-3"
            aria-label="Private dining booking inquiry"
          >
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className={labelClasses}>
                  Name
                </label>
                <input
                  id="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={update('name')}
                  placeholder="Your full name"
                  className={inputClasses}
                />
              </div>
              <div>
                <label htmlFor="contact" className={labelClasses}>
                  Email / WhatsApp
                </label>
                <input
                  id="contact"
                  type="text"
                  required
                  value={form.contact}
                  onChange={update('contact')}
                  placeholder="you@email.com or +44…"
                  className={inputClasses}
                />
              </div>
              <div>
                <label htmlFor="location" className={labelClasses}>
                  Location / Postcode
                </label>
                <input
                  id="location"
                  type="text"
                  required
                  value={form.location}
                  onChange={update('location')}
                  placeholder="e.g. Chelmsford, CM1"
                  className={inputClasses}
                />
              </div>
              <div>
                <label htmlFor="guests" className={labelClasses}>
                  Guest Count
                </label>
                <input
                  id="guests"
                  type="number"
                  min={1}
                  max={40}
                  required
                  value={form.guests}
                  onChange={update('guests')}
                  className={inputClasses}
                />
              </div>
              <div>
                <label htmlFor="package" className={labelClasses}>
                  Package Selection
                </label>
                <select
                  id="package"
                  value={form.package}
                  onChange={update('package')}
                  className={inputClasses}
                >
                  {PACKAGES.map((p) => (
                    <option key={p.name} value={p.name}>
                      {p.name} — {p.price}
                    </option>
                  ))}
                  <option value="Not sure yet">Not sure yet — advise me</option>
                </select>
              </div>
              <div>
                <label htmlFor="date" className={labelClasses}>
                  Event Date
                </label>
                <input
                  id="date"
                  type="date"
                  required
                  value={form.date}
                  onChange={update('date')}
                  className={inputClasses}
                />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="notes" className={labelClasses}>
                  Dietary Notes &amp; Occasion
                </label>
                <textarea
                  id="notes"
                  rows={4}
                  value={form.notes}
                  onChange={update('notes')}
                  placeholder="Allergies, dietary requirements, celebration details, wine preferences…"
                  className={`${inputClasses} resize-none`}
                />
              </div>
            </div>

            <button
              type="submit"
              className="mt-8 w-full bg-champagne px-8 py-4 text-xs font-semibold uppercase tracking-[0.22em] text-obsidian transition-colors hover:bg-champagne-light sm:w-auto"
            >
              Send Inquiry
            </button>
            <p className="mt-4 text-xs text-obsidian/50">
              No payment is taken at this stage — this is an availability and menu inquiry.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
