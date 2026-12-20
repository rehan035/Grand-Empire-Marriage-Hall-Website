import { Phone, Map, MessageCircle } from 'lucide-react';
import { VENUE_INFO, buildWhatsAppUrl } from '../data/venueData';
import { BrandLogo } from './BrandLogo';

export function Footer() {
  return (
    <>
      <footer className="bg-[#161512] text-inverse-on-surface border-t border-champagne-gold/25 pt-12 pb-20 sm:pb-24">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 grid grid-cols-1 sm:grid-cols-3 gap-8 lg:gap-10">
          <div className="flex flex-col gap-3">
            <a href="#top" className="inline-flex items-center gap-3 w-fit">
              <BrandLogo variant="dark" size="md" />
              <span className="font-headline font-semibold text-[26px] leading-tight text-champagne-gold">
                {VENUE_INFO.name}
              </span>
            </a>
            <p className="text-sm text-inverse-on-surface/80 leading-[1.55]">
              {VENUE_INFO.address}
            </p>
            <p className="font-mono text-xs sm:text-sm text-inverse-on-surface/70 tabular-nums">
              {VENUE_INFO.visitingHoursFull}
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <span className="text-xs font-bold text-champagne-gold/90 tracking-wide">
              Links
            </span>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-inverse-on-surface/80">
              <a href="#top" className="hover:text-champagne-gold transition-colors">
                Home
              </a>
              <a href="#gallery" className="hover:text-champagne-gold transition-colors">
                Photos
              </a>
              <a href="#events" className="hover:text-champagne-gold transition-colors">
                Events
              </a>
              <a href="#packages" className="hover:text-champagne-gold transition-colors">
                Packages
              </a>
              <a href="#lighting" className="hover:text-champagne-gold transition-colors">
                Reviews
              </a>
              <a href="#contact" className="hover:text-champagne-gold transition-colors">
                Contact
              </a>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <span className="text-xs font-bold text-champagne-gold/90 tracking-wide">
              Booking
            </span>
            <a
              href={VENUE_INFO.phoneHref}
              className="inline-flex items-center gap-2 font-mono text-sm text-inverse-on-surface hover:text-champagne-gold transition-colors tabular-nums w-fit"
            >
              <Phone className="w-4 h-4 text-champagne-gold" aria-hidden="true" />
              <span>{VENUE_INFO.phoneDisplay}</span>
            </a>
            <a
              href={VENUE_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-inverse-on-surface/80 hover:text-champagne-gold transition-colors w-fit"
            >
              <Map className="w-4 h-4 text-champagne-gold" aria-hidden="true" />
              <span>Google Maps</span>
            </a>
          </div>
        </div>
      </footer>

      <a
        href={buildWhatsAppUrl(
          'Assalam-o-Alaikum, I want to inquire about Grand Empire Marquee.'
        )}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="btn-whatsapp fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-50 !py-2.5 !px-4 !text-xs sm:!text-sm shadow-xl"
      >
        <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span>WhatsApp</span>
      </a>
    </>
  );
}
