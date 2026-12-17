import { IMAGES } from '@/content';

const STEPS = [
  {
    number: '01',
    title: 'Bespoke Menu Consultation',
    text: 'We discuss your occasion, tastes and dietary needs, then Chef Daniel designs a menu exclusively for your table.',
  },
  {
    number: '02',
    title: 'Fresh Ingredients & Live Cooking in Your Kitchen',
    text: 'On the day, the finest seasonal ingredients are sourced and every dish is cooked fresh in your own kitchen.',
  },
  {
    number: '03',
    title: 'Table Service & Spotless Cleanup',
    text: 'Each course is plated and served to restaurant standard — then the kitchen is left exactly as it was found, or better.',
  },
];

export default function Process() {
  return (
    <section id="how-it-works" className="bg-ivory-dark py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <div className="relative order-2 lg:order-1">
            <img
              src={IMAGES.kitchen}
              alt="Chef plating a gourmet dish in a kitchen"
              className="aspect-[4/3] w-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 border border-champagne/40" />
            <div className="absolute -bottom-6 -right-4 hidden bg-obsidian px-8 py-6 md:block lg:-right-8">
              <p className="font-display text-4xl font-semibold text-champagne">100%</p>
              <p className="mt-1 text-[10px] uppercase tracking-[0.22em] text-ivory/70">
                Cooked in your kitchen
              </p>
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-champagne-dark">
              How It Works
            </p>
            <h2 className="mt-4 font-display text-4xl font-medium leading-tight text-obsidian md:text-5xl">
              Effortless Hosting, From First Call to Last Course
            </h2>

            <ol className="mt-10 space-y-10">
              {STEPS.map((step, i) => (
                <li key={step.number} className="flex gap-6">
                  <div className="flex flex-col items-center">
                    <span className="font-display text-3xl font-semibold text-champagne-dark">
                      {step.number}
                    </span>
                    {i < STEPS.length - 1 && (
                      <span className="mt-3 h-full w-px flex-1 bg-champagne/40" />
                    )}
                  </div>
                  <div className="pb-2">
                    <h3 className="font-display text-2xl font-medium text-obsidian">
                      {step.title}
                    </h3>
                    <p className="mt-2 max-w-md text-sm leading-relaxed text-obsidian/70 md:text-base">
                      {step.text}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
