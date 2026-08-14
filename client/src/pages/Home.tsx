import React, { useState } from 'react';
import { Hero } from '../components/home/Hero';
import { FeaturedPackages } from '../components/home/FeaturedPackages';
import { WhyUs } from '../components/home/WhyUs';
import { Testimonials } from '../components/home/Testimonials';
import { Newsletter } from '../components/home/Newsletter';
import { SEOHead } from '../components/common/SEOHead';
import { BookingFormModal } from '../components/booking/BookingFormModal';
import { usePackages } from '../hooks/usePackages';
import { TourPackage } from '../types';

export const Home: React.FC = () => {
  const { data: packages, isLoading } = usePackages({ featured: true });
  const [selectedPkg, setSelectedPkg] = useState<TourPackage | null>(null);
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  const handleBookClick = (pkg: TourPackage) => {
    setSelectedPkg(pkg);
    setIsBookingOpen(true);
  };

  return (
    <>
      <SEOHead
        title="Destinova Travels - Premiere Tour Packages & Bespoke Journeys"
        description="Discover luxury domestic and international tour escapes with Destinova Travels. Tailor-made itineraries, boutique hotels, and seamless travel booking."
      />

      <Hero />
      <FeaturedPackages
        packages={packages}
        isLoading={isLoading}
        onBookClick={handleBookClick}
      />
      <WhyUs />
      <Testimonials />
      <Newsletter />

      <BookingFormModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        selectedPackage={selectedPkg}
        allPackages={packages}
      />
    </>
  );
};
