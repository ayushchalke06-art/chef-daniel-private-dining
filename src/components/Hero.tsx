import { Star, MapPin, ChevronDown } from 'lucide-react';
import { IMAGES } from '@/content';

export default function Hero() {
  return (
    <section id="top" className="relative flex min-h-[100svh] flex-col overflow-hidden bg-obsidian">
      <div className="absolute inset-0">
        <img
          src={IMAGES.hero}
          alt="Candlelit fine dining table set for a private dinner party"
          className="h-full w-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-obsidian/80 via-obsidian/55 to-obsidian" />
        <div className="absolute inset-0 bg-gradient-to-r from-obsidian/70 via-transparent to-obsidian/40" />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-end px-5 pb-24 pt-32 md:pb-28 lg:px-8">
        <div className="max-w-3xl">
          <div className="mb-6 inline-flex items-center gap-2 border border-champagne/50 bg-obsidian/60 px-4 py-2 text-[10px] font-medium uppercase tracking-[0.28em] text-champagne md:text-[11px]">
            <MapPin className="h-3.5 w-3.5" />
            London · Essex · UK Travel
          </div>

          <h1 className="font-display text-5xl font-medium leading-[1.05] text-ivory text-balance sm:text-6xl md:text-7xl lg:text-8xl">
            Fine Dining Experience,
            <br />
            <span className="gold-gradient-text">Cooked &amp; Served</span> in Your Home
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-ivory/80 md:text-lg">
            Restaurant-quality menus, private table service and a spotless kitchen —
            a truly bespoke dining experience, created around your table and your guests.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
            <a
              href="#enquire"
              className="inline-flex items-center justify-center bg-champagne px-8 py-4 text-xs font-semibold uppercase tracking-[0.22em] text-obsidian transition-all hover:bg-champagne-light"
            >
              Book a Private Chef
            </a>
            <a
              href="#experiences"
              className="inline-flex items-center justify-center border border-ivory/40 px-8 py-4 text-xs font-semibold uppercase tracking-[0.22em] text-ivory transition-all hover:border-champagne hover:text-champagne"
            >
              View Experiences
            </a>
          </div>

          <div className="mt-10 flex items-center gap-3">
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-champagne text-champagne" />
              ))}
            </div>
            <p className="text-xs uppercase tracking-[0.18em] text-ivory/70 md:text-sm">
              5-star rated private dining
            </p>
          </div>
        </div>
      </div>

      <a
        href="#experiences"
        aria-label="Scroll to experiences"
        className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 text-champagne/80 transition-colors hover:text-champagne"
      >
        <ChevronDown className="h-6 w-6 animate-bounce" />
      </a>
    </section>
  );
}
