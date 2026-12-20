import { Star } from 'lucide-react';
import { GOOGLE_REVIEWS, IMAGES, VENUE_INFO } from '../data/venueData';
import { ResilientImage } from './ResilientImage';

export function LightingReviewsSection() {
  return (
    <section
      id="lighting"
      className="scroll-mt-20 bg-[#1c1b18] text-inverse-on-surface py-12 sm:py-16 lg:py-20"
    >
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 flex flex-col gap-10 sm:gap-14">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/12 pb-5">
          <div className="flex flex-col gap-2 max-w-xl">
            <div className="flex items-center gap-2.5 text-xs font-bold text-champagne-gold tracking-wide">
              <span className="w-6 h-[1px] bg-champagne-gold" aria-hidden="true" />
              <span>05. Lighting &amp; Reviews</span>
            </div>
            <h2 className="font-headline font-semibold text-[30px] sm:text-[40px] leading-[1.08] text-on-primary">
              Made for Good Photos
            </h2>
          </div>
          <p className="text-sm sm:text-[15px] leading-[1.55] text-inverse-on-surface/75 max-w-xs">
            Warm chandelier light on ivory walls and marble — no harsh white or neon glare.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-stretch">
          <article className="flex flex-col gap-4 h-full">
            <div className="aspect-[16/10] rounded-md overflow-hidden bg-white/5 border border-white/10">
              <ResilientImage
                src={IMAGES.ceilingChandeliers}
                alt="Crystal chandeliers casting warm golden light"
                className="w-full h-full object-cover"
                fallbackLabel="Chandelier Glow"
                fallbackSublabel="Warm Light"
              />
            </div>
            <div className="flex flex-col gap-1">
              <h3 className="font-headline font-semibold text-[25px] sm:text-[28px] leading-[1.16] text-on-primary">
                Warm Chandelier Light
              </h3>
              <p className="text-sm sm:text-[15px] leading-[1.55] text-inverse-on-surface/75">
                True skin tones and bridal colors in both photos and video.
              </p>
            </div>
          </article>

          <article className="flex flex-col gap-4 h-full">
            <div className="aspect-[16/10] rounded-md overflow-hidden bg-white/5 border border-white/10">
              <ResilientImage
                src={IMAGES.heroAisle}
                alt="Central marble aisle leading to the stage"
                className="w-full h-full object-cover"
                fallbackLabel="Marble Aisle"
                fallbackSublabel="Stage Entrance"
              />
            </div>
            <div className="flex flex-col gap-1">
              <h3 className="font-headline font-semibold text-[25px] sm:text-[28px] leading-[1.16] text-on-primary">
                Central Marble Aisle
              </h3>
              <p className="text-sm sm:text-[15px] leading-[1.55] text-inverse-on-surface/75">
                Clean reflections and straight lines for couple and family entrances.
              </p>
            </div>
          </article>
        </div>

        {/* Reviews */}
        <div className="border-t border-white/12 pt-8 sm:pt-10 flex flex-col gap-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <h3 className="font-headline font-semibold text-[28px] sm:text-[34px] leading-[1.12] text-on-primary">
              Google Reviews
            </h3>
            <div className="flex items-center gap-2.5">
              <div className="flex items-center gap-0.5 text-champagne-gold" aria-hidden="true">
                <Star className="w-4 h-4 fill-champagne-gold" />
                <Star className="w-4 h-4 fill-champagne-gold" />
                <Star className="w-4 h-4 fill-champagne-gold" />
                <Star className="w-4 h-4 fill-champagne-gold" />
                <Star className="w-4 h-4" />
              </div>
              <span className="font-mono text-xs sm:text-sm font-medium text-inverse-on-surface/80 tabular-nums">
                {VENUE_INFO.googleRatingShort}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-6">
            {GOOGLE_REVIEWS.map((review) => (
              <article
                key={review.id}
                className="border-b border-white/12 pb-6 flex flex-col justify-between gap-4"
              >
                <p className="font-headline text-[21px] sm:text-[23px] leading-[1.35] text-inverse-on-surface/95">
                  {review.quote}
                </p>
                <footer className="flex items-center justify-between gap-3">
                  <span className="text-sm font-bold text-on-primary">
                    {review.author}
                  </span>
                  <span className="text-xs font-bold text-champagne-gold shrink-0">
                    {review.context}
                  </span>
                </footer>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
