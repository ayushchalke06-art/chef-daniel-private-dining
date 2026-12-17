import { DISHES } from '@/content';

export default function Gallery() {
  return (
    <section id="menus" className="bg-obsidian py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-champagne">
            Sample Seasonal Dishes
          </p>
          <h2 className="mt-4 font-display text-4xl font-medium leading-tight text-ivory md:text-5xl">
            From a Recent Season
          </h2>
          <p className="mt-4 text-base leading-relaxed text-ivory/70">
            A glimpse of plates served at private tables this season. Menus change with
            the market — these are simply where the season took us.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {DISHES.map((dish) => (
            <figure key={dish.name} className="group">
              <div className="relative overflow-hidden">
                <img
                  src={dish.image}
                  alt={dish.name}
                  className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 border border-champagne/25" />
              </div>
              <figcaption className="pt-5 text-center">
                <h3 className="font-display text-2xl font-medium text-ivory">
                  {dish.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ivory/60">
                  {dish.description}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>

        <p className="mt-14 text-center font-display text-xl italic text-champagne md:text-2xl">
          Menus are written for each table — dietary requirements and preferences always
          welcome.
        </p>
      </div>
    </section>
  );
}
