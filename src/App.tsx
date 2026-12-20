import { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { OverviewSection } from './components/OverviewSection';
import { GallerySection } from './components/GallerySection';
import { EventsSection } from './components/EventsSection';
import { PackagesSection } from './components/PackagesSection';
import { LightingReviewsSection } from './components/LightingReviewsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { MENU_TIERS } from './data/venueData';

export default function App() {
  const [selectedMenuTier, setSelectedMenuTier] = useState<string>(
    MENU_TIERS[1].selectValue
  );

  const handleSelectMenuTier = useCallback((menuSelectValue: string) => {
    setSelectedMenuTier(menuSelectValue);
    const formSection = document.getElementById('contact-form');
    if (formSection) {
      formSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    window.setTimeout(() => {
      const selectEl = document.getElementById('menu-tier-select');
      if (selectEl instanceof HTMLSelectElement) {
        selectEl.focus({ preventScroll: true });
      }
    }, 450);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface font-body">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <OverviewSection />
        <GallerySection />
        <EventsSection />
        <PackagesSection onSelectMenuTier={handleSelectMenuTier} />
        <LightingReviewsSection />
        <ContactSection
          selectedMenuTier={selectedMenuTier}
          onMenuTierChange={setSelectedMenuTier}
        />
      </main>
      <Footer />
    </div>
  );
}
