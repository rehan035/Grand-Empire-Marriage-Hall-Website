import { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight, X, Expand } from 'lucide-react';
import {
  GALLERY_ITEMS,
  GALLERY_TABS,
  type GalleryCategory,
} from '../data/venueData';
import { ResilientImage } from './ResilientImage';

export function GallerySection() {
  const [activeFilter, setActiveFilter] = useState<GalleryCategory>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visibleItems =
    activeFilter === 'all'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeFilter);

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + visibleItems.length) % visibleItems.length
    );
  }, [visibleItems.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % visibleItems.length
    );
  }, [visibleItems.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  const activePhoto = lightboxIndex !== null ? visibleItems[lightboxIndex] : null;

  return (
    <section
      id="gallery"
      className="scroll-mt-20 bg-[#f4efe6] border-y border-outline-variant/80 py-12 sm:py-16 lg:py-20"
    >
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 flex flex-col gap-6 sm:gap-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 border-b border-outline-variant/90 pb-5">
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2.5 text-xs font-bold text-secondary tracking-wide">
              <span className="w-6 h-[1px] bg-secondary" aria-hidden="true" />
              <span>02. Photos</span>
            </div>
            <h2 className="font-headline font-semibold text-[30px] sm:text-[40px] leading-[1.08] text-on-surface">
              Inside the Hall
            </h2>
          </div>

          {/* Editorial underline tab bar — single scrollable row on mobile */}
          <div
            role="tablist"
            aria-label="Gallery categories"
            className="flex items-center gap-5 sm:gap-6 overflow-x-auto pb-1 -mx-4 px-4 sm:mx-0 sm:px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {GALLERY_TABS.map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setActiveFilter(tab.id);
                    setLightboxIndex(null);
                  }}
                  className={`pb-2 text-sm font-bold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer border-b-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-t-sm ${
                    isActive
                      ? 'text-primary border-primary'
                      : 'text-on-surface-variant border-transparent hover:text-on-surface'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-7">
          {visibleItems.map((item, idx) => (
            <figure key={item.id} className="group flex flex-col gap-3">
              <button
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="relative aspect-[16/10] w-full overflow-hidden rounded-md bg-surface-variant text-left cursor-pointer shadow-[0_12px_30px_-18px_rgba(28,28,25,0.3)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary"
                aria-label={`View photo: ${item.title}`}
              >
                <ResilientImage
                  src={item.src}
                  alt={item.alt}
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  fallbackLabel={item.title}
                  fallbackSublabel={item.categoryLabel}
                />
                <span className="absolute bottom-3 right-3 inline-flex items-center justify-center w-8 h-8 rounded bg-[#1c1b18]/75 text-on-primary backdrop-blur-sm sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-150">
                  <Expand className="w-4 h-4" aria-hidden="true" />
                </span>
              </button>
              <figcaption className="flex items-baseline justify-between gap-3 px-0.5">
                <span className="font-headline font-semibold text-[21px] text-on-surface leading-tight">
                  {item.title}
                </span>
                <span className="text-xs font-bold text-primary shrink-0">
                  {item.categoryLabel}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activePhoto && (
        <div
          className="fixed inset-0 z-50 bg-[#141311]/94 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          onClick={closeLightbox}
        >
          <div
            className="relative max-w-4xl w-full bg-surface-container-lowest rounded-md overflow-hidden border border-outline-variant shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[4/3] sm:aspect-[16/9] bg-[#1c1b18]">
              <ResilientImage
                src={activePhoto.src}
                alt={activePhoto.alt}
                className="w-full h-full object-cover"
                fallbackLabel={activePhoto.title}
                fallbackSublabel={activePhoto.categoryLabel}
                loading="eager"
              />
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close photo"
                className="absolute top-3 right-3 w-10 h-10 rounded-full bg-[#1c1b18]/80 text-on-primary flex items-center justify-center hover:bg-[#1c1b18] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>

              {visibleItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label="Previous photo"
                    className="absolute left-2.5 sm:left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#1c1b18]/80 text-on-primary flex items-center justify-center hover:bg-[#1c1b18] transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Next photo"
                    className="absolute right-2.5 sm:right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#1c1b18]/80 text-on-primary flex items-center justify-center hover:bg-[#1c1b18] transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            <div className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-surface-container-lowest">
              <div className="flex flex-col gap-0.5">
                <div className="flex items-center gap-2 text-xs text-on-surface-variant">
                  <span className="font-bold text-primary">
                    {activePhoto.categoryLabel}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">
                    {(lightboxIndex ?? 0) + 1} / {visibleItems.length}
                  </span>
                </div>
                <h3 className="font-headline font-semibold text-xl sm:text-2xl text-on-surface">
                  {activePhoto.title}
                </h3>
                <p className="text-sm text-on-surface-variant">
                  {activePhoto.caption}
                </p>
              </div>
              <a
                href="#contact-form"
                onClick={closeLightbox}
                className="btn-dark w-full sm:w-auto !py-2.5 !px-5 shrink-0"
              >
                Book Visit
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
