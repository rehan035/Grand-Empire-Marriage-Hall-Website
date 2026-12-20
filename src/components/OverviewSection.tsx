import { ArrowRight } from 'lucide-react';

const STRENGTHS = [
  {
    number: '01',
    title: 'Warm Lighting',
    description:
      'Crystal chandeliers give natural tones in photos with no harsh colored LEDs.',
  },
  {
    number: '02',
    title: 'Marble Aisle',
    description:
      'Clean ivory hall and patterned marble floor for bridal and family entries.',
  },
  {
    number: '03',
    title: 'Central Location',
    description:
      '88/3 Tufail Road — easy drive from Gulberg, DHA, and Mall Road.',
  },
] as const;

export function OverviewSection() {
  return (
    <section
      id="overview"
      className="scroll-mt-20 max-w-[1240px] mx-auto px-4 sm:px-6 py-12 sm:py-16 lg:py-20"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        <div className="lg:col-span-5 flex flex-col gap-4">
          <div className="flex items-center gap-2.5 text-xs font-bold text-primary tracking-wide">
            <span className="w-6 h-[1px] bg-primary" aria-hidden="true" />
            <span>01. Overview</span>
          </div>
          <h2 className="font-headline font-semibold text-[30px] sm:text-[40px] leading-[1.08] tracking-[-0.01em] text-on-surface text-balance">
            Right in Saddar Cantt.
          </h2>
          <p className="text-[15px] sm:text-[16px] leading-[1.6] text-on-surface-variant text-pretty max-w-[44ch]">
            Skip the long drive to Bedian or Raiwind Road. Host your Walima, Barat, Mehndi, or family dinner at Saddar Roundabout with in-house food and AC hall backup.
          </p>
          <div className="pt-1">
            <a
              href="#lighting"
              className="inline-flex items-center gap-2 text-sm font-bold text-primary border-b border-primary/40 hover:border-primary pb-0.5 transition-colors"
            >
              <span>See lighting &amp; reviews</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-5 border-t border-outline-variant pt-6 lg:pt-0 lg:border-t-0 lg:border-l lg:border-outline-variant lg:pl-10">
          {STRENGTHS.map((item) => (
            <article key={item.number} className="flex flex-col gap-2.5">
              <span className="font-mono text-xs font-semibold text-primary tabular-nums">
                {item.number}
              </span>
              <h3 className="font-headline font-semibold text-[23px] leading-[1.16] text-on-surface">
                {item.title}
              </h3>
              <div className="w-8 h-[1px] bg-outline-variant" aria-hidden="true" />
              <p className="text-sm leading-[1.55] text-on-surface-variant text-pretty">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
