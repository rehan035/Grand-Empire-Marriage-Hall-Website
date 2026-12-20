import { MapPin, MessageCircle, Phone, Star, ArrowUpRight } from 'lucide-react';
import { IMAGES, VENUE_INFO, buildWhatsAppUrl } from '../data/venueData';
import { ResilientImage } from './ResilientImage';

export function HeroSection() {
  const whatsappUrl = buildWhatsAppUrl(
    'Assalam-o-Alaikum, I want to check date availability at Grand Empire Marquee.'
  );

  return (
    <section className="relative bg-[#1c1b18] overflow-hidden">
      <div className="relative min-h-[500px] sm:min-h-[580px] lg:min-h-[660px] flex items-end">
        <ResilientImage
          src={IMAGES.heroAisle}
          alt="Grand Empire Marquee main hall with crystal chandeliers and marble aisle"
          className="absolute inset-0 w-full h-full object-cover object-center"
          fallbackLabel="Grand Empire Marquee"
          fallbackSublabel="Saddar Cantt, Lahore"
          loading="eager"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#161512]/95 via-[#161512]/55 to-[#161512]/25"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#161512]/70 via-[#161512]/20 to-transparent"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-[1240px] w-full mx-auto px-4 sm:px-6 pt-20 pb-8 sm:py-14 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8 flex flex-col gap-4 sm:gap-5">
            <div className="inline-flex items-center gap-2 text-xs sm:text-sm text-champagne-gold tracking-wide">
              <span className="w-6 h-[1px] bg-champagne-gold/80" aria-hidden="true" />
              <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{VENUE_INFO.shortLocation}</span>
            </div>

            <h1 className="font-display font-semibold text-on-primary text-[clamp(2.35rem,5vw,4.1rem)] leading-[1.03] tracking-[-0.015em] text-balance max-w-2xl">
              Classic Wedding Hall in Saddar Cantt
            </h1>

            <p className="text-[15px] sm:text-[18px] leading-[1.55] text-inverse-on-surface/90 max-w-[46ch]">
              200+ guests. Crystal chandeliers, marble aisle, warm lighting, and in-house catering.
            </p>

            <div className="grid grid-cols-1 sm:flex sm:flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3 pt-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Check Date on WhatsApp</span>
              </a>
              <div className="grid grid-cols-2 sm:flex items-center gap-2.5 sm:gap-3">
                <a href="#contact-form" className="btn-gold !px-4 sm:!px-6">
                  <span>Book Visit</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>
                <a
                  href={VENUE_INFO.phoneHref}
                  className="btn-glass !px-3.5 sm:!px-5 font-mono !text-xs sm:!text-sm tabular-nums"
                >
                  <Phone className="w-3.5 h-3.5 text-champagne-gold shrink-0" aria-hidden="true" />
                  <span>{VENUE_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </div>

          <aside
            aria-label="Hall info"
            className="lg:col-span-4 bg-[#1c1b18]/80 backdrop-blur-md border border-champagne-gold/30 rounded-xl p-5 sm:p-6 flex flex-col gap-3.5 shadow-xl"
          >
            <div className="flex items-center justify-between gap-4 border-b border-white/12 pb-3">
              <span className="text-xs font-bold text-inverse-on-surface/75">
                Rating
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs sm:text-sm font-semibold text-champagne-gold tabular-nums text-right">
                <Star className="w-3.5 h-3.5 fill-champagne-gold text-champagne-gold shrink-0" aria-hidden="true" />
                {VENUE_INFO.googleRating}
              </span>
            </div>
            <div className="flex items-center justify-between gap-4 border-b border-white/12 pb-3">
              <span className="text-xs font-bold text-inverse-on-surface/75">
                Capacity
              </span>
              <span className="font-mono text-xs sm:text-sm font-medium text-inverse-on-surface tabular-nums text-right">
                {VENUE_INFO.capacity}
              </span>
            </div>
            <div className="flex items-center justify-between gap-4">
              <span className="text-xs font-bold text-inverse-on-surface/75">
                Open Daily
              </span>
              <span className="font-mono text-xs sm:text-sm font-medium text-inverse-on-surface tabular-nums text-right">
                {VENUE_INFO.visitingHours}
              </span>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
