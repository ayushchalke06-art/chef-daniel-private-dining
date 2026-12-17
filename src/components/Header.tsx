import { useEffect, useState } from 'react';
import { Menu, X, Star } from 'lucide-react';
import { NAV_LINKS } from '@/content';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || open
          ? 'bg-obsidian/95 backdrop-blur-md border-b border-champagne/20'
          : 'bg-gradient-to-b from-obsidian/70 to-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:h-20 lg:px-8">
        <a
          href="#top"
          className="font-display text-xl tracking-[0.22em] text-ivory md:text-2xl"
        >
          CHEF <span className="text-champagne">DANIEL</span>
        </a>

        <nav className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[11px] font-medium uppercase tracking-[0.2em] text-ivory/80 transition-colors hover:text-champagne"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <a
            href="#enquire"
            className="group inline-flex items-center gap-2 border border-champagne bg-champagne px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-obsidian transition-all hover:bg-transparent hover:text-champagne"
          >
            Book a Private Chef
          </a>
        </div>

        <button
          type="button"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
          className="flex h-10 w-10 items-center justify-center text-ivory lg:hidden"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-champagne/20 bg-obsidian px-5 pb-8 pt-4 lg:hidden">
          <nav className="flex flex-col">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="border-b border-ivory/10 py-4 font-display text-2xl text-ivory transition-colors hover:text-champagne"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <a
            href="#enquire"
            onClick={() => setOpen(false)}
            className="mt-6 flex items-center justify-center gap-2 bg-champagne px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-obsidian"
          >
            Book a Private Chef
          </a>
          <p className="mt-6 flex items-center justify-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-champagne">
            <Star className="h-3 w-3 fill-champagne" /> London · Essex · UK Travel
          </p>
        </div>
      )}
    </header>
  );
}
