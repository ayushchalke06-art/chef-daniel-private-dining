import { Check, Sparkles } from 'lucide-react';
import { PACKAGES } from '@/content';

export default function Packages() {
  return (
    <section id="experiences" className="bg-ivory py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-champagne-dark">
            Bespoke Dining Packages
          </p>
          <h2 className="mt-4 font-display text-4xl font-medium leading-tight text-obsidian md:text-5xl">
            An Evening Tailored to Your Table
          </h2>
          <p className="mt-4 text-base leading-relaxed text-obsidian/70">
            Every menu is designed around you — your occasion, your guests and your
            kitchen. Choose a starting point and we refine it together.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3 md:gap-8">
          {PACKAGES.map((pkg) => (
            <article
              key={pkg.name}
              className={`relative flex h-full flex-col border p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl md:p-10 ${
                pkg.popular
                  ? 'border-champagne bg-obsidian text-ivory shadow-lg'
                  : 'border-obsidian/10 bg-white text-obsidian'
              }`}
            >
              {pkg.popular && (
                <span className="absolute -top-3.5 left-1/2 inline-flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap bg-champagne px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-obsidian">
                  <Sparkles className="h-3 w-3" /> Most Popular
                </span>
              )}

              <h3
                className={`font-display text-3xl font-medium ${
                  pkg.popular ? 'text-ivory' : 'text-obsidian'
                }`}
              >
                {pkg.name}
              </h3>
              <p
                className={`mt-2 text-sm leading-relaxed ${
                  pkg.popular ? 'text-ivory/70' : 'text-obsidian/60'
                }`}
              >
                {pkg.blurb}
              </p>

              <p
                className={`mt-6 font-display text-4xl font-semibold tracking-wide ${
                  pkg.popular ? 'text-champagne' : 'text-champagne-dark'
                }`}
              >
                {pkg.price}
              </p>

              <ul className="mt-8 flex-1 space-y-4">
                {pkg.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-champagne" />
                    <span
                      className={`text-sm leading-relaxed ${
                        pkg.popular ? 'text-ivory/85' : 'text-obsidian/80'
                      }`}
                    >
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <a
                href="#enquire"
                className={`mt-10 inline-flex items-center justify-center px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.22em] transition-all ${
                  pkg.popular
                    ? 'bg-champagne text-obsidian hover:bg-champagne-light'
                    : 'border border-obsidian text-obsidian hover:bg-obsidian hover:text-ivory'
                }`}
              >
                Enquire About This Package
              </a>
            </article>
          ))}
        </div>

        <p className="mt-10 text-center text-xs uppercase tracking-[0.18em] text-obsidian/50">
          Minimum spend applies · Ingredients included · Travel across London, Essex &amp; the UK by arrangement
        </p>
      </div>
    </section>
  );
}
