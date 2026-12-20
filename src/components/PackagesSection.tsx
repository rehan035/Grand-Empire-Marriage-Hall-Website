import { DISH_SHOWCASES, IMAGES, MENU_TIERS } from '../data/venueData';
import { ResilientImage } from './ResilientImage';

interface PackagesSectionProps {
  onSelectMenuTier: (menuSelectValue: string) => void;
}

export function PackagesSection({ onSelectMenuTier }: PackagesSectionProps) {
  return (
    <section
      id="packages"
      className="scroll-mt-20 bg-[#f4efe6] border-y border-outline-variant/80 py-12 sm:py-16 lg:py-20"
    >
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 flex flex-col gap-12 sm:gap-16">
        {/* Hall Facilities */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-12 items-center">
          <div className="lg:col-span-5 flex flex-col gap-4">
            <div className="flex items-center gap-2.5 text-xs font-bold text-secondary tracking-wide">
              <span className="w-6 h-[1px] bg-secondary" aria-hidden="true" />
              <span>04. Packages &amp; Food</span>
            </div>
            <h2 className="font-headline font-semibold text-[30px] sm:text-[40px] leading-[1.08] text-on-surface">
              Hall &amp; In-House Catering
            </h2>
            <p className="text-[15px] sm:text-[16px] leading-[1.6] text-on-surface-variant text-pretty">
              Includes AC hall, chandeliers, generator backup, stage setup, seating, and service staff.
            </p>
            <div className="grid grid-cols-2 gap-4 pt-2 border-t border-outline-variant/80">
              <div>
                <span className="text-[11px] font-bold text-on-surface-variant block">
                  Capacity
                </span>
                <span className="font-headline font-semibold text-[26px] text-on-surface tabular-nums leading-tight">
                  200+ Seated
                </span>
              </div>
              <div>
                <span className="text-[11px] font-bold text-on-surface-variant block">
                  Menu Rule
                </span>
                <span className="font-headline font-semibold text-[26px] text-on-surface leading-tight">
                  One-Dish
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 rounded-md overflow-hidden bg-surface-variant aspect-[16/10] shadow-[0_14px_38px_-22px_rgba(28,28,25,0.32)]">
            <ResilientImage
              src={IMAGES.seatingMarble}
              alt="Round banquet tables and marble floor at Grand Empire Marquee"
              className="w-full h-full object-cover"
              fallbackLabel="Banquet Seating"
              fallbackSublabel="200+ Guests"
            />
          </div>
        </div>

        {/* Dishes Showcase */}
        <div className="flex flex-col gap-6">
          <div className="flex items-end justify-between gap-4 border-b border-outline-variant/80 pb-3.5">
            <h3 className="font-headline font-semibold text-[28px] sm:text-[32px] leading-[1.15] text-on-surface">
              Wedding Menu
            </h3>
            <span className="text-xs font-bold text-primary">
              In-House Kitchen
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-7 items-stretch">
            {DISH_SHOWCASES.map((dish) => (
              <article key={dish.id} className="group flex flex-col gap-3 h-full">
                <div className="aspect-[4/3] rounded-md overflow-hidden bg-surface-variant shadow-[0_12px_28px_-18px_rgba(28,28,25,0.32)]">
                  <ResilientImage
                    src={dish.image}
                    alt={dish.alt}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    fallbackKind="food"
                    fallbackLabel={dish.title}
                    fallbackSublabel={dish.subtitle}
                  />
                </div>
                <div className="flex flex-col gap-1 px-0.5">
                  <span className="text-[11px] font-bold text-primary tracking-wide">
                    {dish.subtitle}
                  </span>
                  <h4 className="font-headline font-semibold text-[22px] sm:text-[24px] leading-[1.18] text-on-surface">
                    {dish.title}
                  </h4>
                  <p className="text-sm leading-[1.5] text-on-surface-variant">
                    {dish.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Menu Tiers */}
        <div className="flex flex-col gap-6">
          <div className="flex items-end justify-between gap-4 border-b border-outline-variant/80 pb-3.5">
            <h3 className="font-headline font-semibold text-[28px] sm:text-[32px] leading-[1.15] text-on-surface">
              Per-Head Rates
            </h3>
            <span className="text-xs text-on-surface-variant">
              Indicative Pricing
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 items-stretch">
            {MENU_TIERS.map((tier) => {
              const isFeatured = Boolean(tier.featured);
              return (
                <article
                  key={tier.id}
                  className={`rounded-md p-6 sm:p-7 flex flex-col justify-between gap-6 h-full transition-shadow duration-200 ${
                    isFeatured
                      ? 'bg-[#1c1b18] text-inverse-on-surface border border-champagne-gold/45 shadow-[0_18px_42px_-20px_rgba(28,28,25,0.45)]'
                      : 'bg-surface-container-lowest text-on-surface border border-outline-variant/80 shadow-[0_10px_28px_-22px_rgba(28,28,25,0.22)]'
                  }`}
                >
                  <div className="flex flex-col gap-4">
                    <header className="flex flex-col gap-1.5 border-b pb-4 border-current/12">
                      {tier.badge && (
                        <span className="text-xs font-bold text-champagne-gold tracking-wide">
                          {tier.badge}
                        </span>
                      )}
                      <h4
                        className={`font-headline font-semibold text-[27px] leading-[1.12] ${
                          isFeatured ? 'text-on-primary' : 'text-on-surface'
                        }`}
                      >
                        {tier.label}
                      </h4>
                      <p
                        className={`font-mono text-sm font-semibold tabular-nums ${
                          isFeatured ? 'text-champagne-gold' : 'text-primary'
                        }`}
                      >
                        {tier.priceDisplay}
                      </p>
                    </header>
                    <ul
                      className={`text-sm flex flex-col gap-2.5 ${
                        isFeatured ? 'text-inverse-on-surface/85' : 'text-on-surface-variant'
                      }`}
                    >
                      {tier.items.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <span
                            className={`w-1.5 h-[1px] mt-2.5 shrink-0 ${
                              isFeatured ? 'bg-champagne-gold' : 'bg-primary'
                            }`}
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <footer className="pt-2">
                    <button
                      type="button"
                      onClick={() => onSelectMenuTier(tier.selectValue)}
                      className={`w-full !py-3 ${
                        isFeatured ? 'btn-gold' : 'btn-outline'
                      }`}
                    >
                      {tier.ctaLabel}
                    </button>
                  </footer>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
