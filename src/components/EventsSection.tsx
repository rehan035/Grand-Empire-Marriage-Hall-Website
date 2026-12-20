import { ArrowUpRight } from 'lucide-react';
import { EVENT_OFFERINGS, VENUE_INFO, buildWhatsAppUrl } from '../data/venueData';
import { ResilientImage } from './ResilientImage';

export function EventsSection() {
  return (
    <section
      id="events"
      className="scroll-mt-20 max-w-[1240px] mx-auto px-4 sm:px-6 py-12 sm:py-16 lg:py-20 flex flex-col gap-8 sm:gap-10"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-outline-variant pb-5">
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2.5 text-xs font-bold text-primary tracking-wide">
            <span className="w-6 h-[1px] bg-primary" aria-hidden="true" />
            <span>03. Events</span>
          </div>
          <h2 className="font-headline font-semibold text-[30px] sm:text-[40px] leading-[1.08] text-on-surface">
            What We Host
          </h2>
        </div>

        <div className="flex flex-col sm:items-end shrink-0">
          <span className="text-[11px] font-bold text-on-surface-variant tracking-wide">
            Function Slots
          </span>
          <span className="font-mono text-sm font-semibold text-primary tabular-nums">
            {VENUE_INFO.slots}
          </span>
        </div>
      </div>

      <div className="flex flex-col gap-6 sm:gap-10">
        {EVENT_OFFERINGS.map((event, idx) => (
          <article
            key={event.id}
            className="grid grid-cols-1 lg:grid-cols-12 items-stretch bg-surface-container-lowest rounded-xl overflow-hidden shadow-[0_14px_38px_-24px_rgba(28,28,25,0.28)] border border-outline-variant/65"
          >
            <div
              className={`lg:col-span-6 aspect-[16/10] lg:aspect-auto lg:min-h-[340px] bg-surface-variant overflow-hidden ${
                event.imageRight ? 'lg:order-2' : ''
              }`}
            >
              <ResilientImage
                src={event.image}
                alt={event.imageAlt}
                className="w-full h-full object-cover"
                fallbackLabel={event.title}
                fallbackSublabel={event.eyebrow}
              />
            </div>

            <div
              className={`lg:col-span-6 p-5 sm:p-7 lg:p-11 flex flex-col justify-center gap-3.5 ${
                event.imageRight ? 'lg:order-1' : ''
              }`}
            >
              <div className="flex items-center justify-between gap-4">
                <span className="text-xs font-bold tracking-wide text-primary">
                  {event.eyebrow}
                </span>
                <span className="font-mono text-xs text-outline tabular-nums">
                  0{idx + 1}
                </span>
              </div>
              <h3 className="font-headline font-semibold text-[27px] sm:text-[32px] leading-[1.12] text-on-surface">
                {event.title}
              </h3>
              <p className="text-[15px] leading-[1.6] text-on-surface-variant text-pretty max-w-[46ch]">
                {event.description}
              </p>
              <ul className="text-sm text-on-surface-variant flex flex-col gap-1.5 pt-1">
                {event.points.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <span
                      className="w-1.5 h-[1px] bg-primary mt-2.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-4 mt-1 border-t border-outline-variant/60">
                <a
                  href={buildWhatsAppUrl(event.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-dark w-full sm:w-auto !py-2.5 !px-5"
                >
                  <span>{event.ctaLabel}</span>
                  <ArrowUpRight className="w-4 h-4 text-champagne-gold shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
