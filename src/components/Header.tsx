import { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { VENUE_INFO } from '../data/venueData';
import { BrandLogo } from './BrandLogo';

const NAV_LINKS = [
  { href: '#overview', label: 'Overview' },
  { href: '#gallery', label: 'Photos' },
  { href: '#events', label: 'Events' },
  { href: '#packages', label: 'Packages' },
  { href: '#contact', label: 'Contact' },
] as const;

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    const handleScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    window.addEventListener('keydown', handleKey);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('keydown', handleKey);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-shadow duration-200 bg-surface/95 backdrop-blur-md border-b border-outline-variant/85 ${
        scrolled ? 'shadow-[0_6px_24px_-16px_rgba(28,28,25,0.3)]' : ''
      }`}
    >
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 h-14 sm:h-[74px] flex items-center justify-between gap-3 sm:gap-8">
        <a
          href="#top"
          className="inline-flex items-center gap-2 sm:gap-2.5 min-w-0 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-full pr-1"
        >
          <BrandLogo variant="light" size="sm" />
          <span className="font-headline text-[18px] sm:text-[24px] font-semibold text-on-surface tracking-[0.005em] whitespace-nowrap truncate">
            {VENUE_INFO.name}
          </span>
        </a>

        <nav aria-label="Primary" className="hidden lg:flex items-center gap-7">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-normal text-on-surface-variant hover:text-primary transition-colors duration-150 whitespace-nowrap shrink-0 relative after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-[1px] after:w-0 after:bg-primary hover:after:w-full after:transition-all after:duration-150"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <a
            href="#contact-form"
            className="btn-dark !py-2 !px-3.5 sm:!py-2.5 sm:!px-5 !text-xs sm:!text-sm"
          >
            <span>Book Visit</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-champagne-gold hidden sm:inline shrink-0" aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-full border border-outline-variant bg-surface-container-low text-on-surface hover:bg-surface-variant transition-colors"
          >
            {mobileOpen ? <X className="w-4 h-4" aria-hidden="true" /> : <Menu className="w-4 h-4" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="lg:hidden border-t border-outline-variant bg-surface-container-low px-4 py-3 flex flex-col"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="text-base text-on-surface hover:text-primary py-3 border-b border-outline-variant/50 last:border-b-0"
            >
              {link.label}
            </a>
          ))}
          <a
            href={VENUE_INFO.phoneHref}
            className="pt-3 pb-1 font-mono text-sm font-semibold text-primary"
          >
            Call {VENUE_INFO.phoneDisplay}
          </a>
        </nav>
      )}
    </header>
  );
}
