import { Star, Quote, Instagram, MapPin } from 'lucide-react';
import { TESTIMONIALS, INSTAGRAM_URL, IMAGES, NAV_LINKS } from '@/content';

export default function Testimonials() {
  return (
    <section id="testimonials" className="bg-ivory py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-champagne-dark">
            Client Testimonials
          </p>
          <h2 className="mt-4 font-display text-4xl font-medium leading-tight text-obsidian md:text-5xl">
            Five Stars Around the Table
          </h2>
          <div className="mt-5 flex items-center justify-center gap-2">
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-champagne text-champagne" />
              ))}
            </div>
            <p className="text-xs uppercase tracking-[0.18em] text-obsidian/60">
              Dinner party reviews
            </p>
          </div>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <blockquote
              key={t.name}
              className="flex h-full flex-col border border-obsidian/10 bg-white p-8 transition-all duration-300 hover:shadow-lg"
            >
              <Quote className="h-6 w-6 text-champagne" />
              <p className="mt-4 flex-1 text-sm leading-relaxed text-obsidian/80">
                {t.quote}
              </p>
              <footer className="mt-6 border-t border-obsidian/10 pt-4">
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-champagne text-champagne" />
                  ))}
                </div>
                <p className="mt-2 font-display text-lg font-medium text-obsidian">
                  {t.name}
                </p>
                <p className="text-xs uppercase tracking-[0.16em] text-obsidian/50">
                  {t.detail}
                </p>
              </footer>
            </blockquote>
          ))}

          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative flex min-h-[240px] flex-col justify-end overflow-hidden bg-cover bg-center p-8"
            style={{ backgroundImage: `url(${IMAGES.heroTable})` }}
          >
            <div className="absolute inset-0 bg-obsidian/70 transition-colors duration-300 group-hover:bg-obsidian/60" />
            <div className="relative">
              <Instagram className="h-8 w-8 text-champagne" />
              <p className="mt-4 font-display text-2xl font-medium text-ivory">
                Follow @chefdaniel_a
              </p>
              <p className="mt-2 text-sm text-ivory/70">
                Seasonal menus, plating and private tables — daily on Instagram.
              </p>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="bg-obsidian pb-10 pt-16">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="flex flex-col items-center gap-8 text-center">
          <a
            href="#top"
            className="font-display text-2xl tracking-[0.22em] text-ivory"
          >
            CHEF <span className="text-champagne">DANIEL</span>
          </a>

          <nav className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[11px] uppercase tracking-[0.2em] text-ivory/70 transition-colors hover:text-champagne"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-champagne/50 px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.2em] text-champagne transition-colors hover:bg-champagne hover:text-obsidian"
          >
            <Instagram className="h-4 w-4" /> @chefdaniel_a
          </a>

          <p className="flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-ivory/50">
            <MapPin className="h-3.5 w-3.5 text-champagne" />
            London · Essex · UK Travel
          </p>

          <div className="h-px w-24 bg-champagne/40" />

          <p className="text-xs text-ivory/40">
            © {new Date().getFullYear()} Chef Daniel · Private Chef &amp; Bespoke Dining
          </p>
        </div>
      </div>
    </footer>
  );
}
