import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SEOHead } from '../components/common/SEOHead';
import { SearchFilterBar } from '../components/packages/SearchFilterBar';
import { PackageCard } from '../components/packages/PackageCard';
import { Loader } from '../components/common/Loader';
import { BookingFormModal } from '../components/booking/BookingFormModal';
import { usePackages } from '../hooks/usePackages';
import { TourPackage } from '../types';
import { Compass } from 'lucide-react';

export const Packages: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || '');
  const [category, setCategory] = useState(searchParams.get('category') || 'all');
  const [maxPrice, setMaxPrice] = useState(5000);
  const [selectedPkg, setSelectedPkg] = useState<TourPackage | null>(null);
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  const { data: packages, isLoading } = usePackages({
    category: category !== 'all' ? category : undefined,
    search: searchQuery || undefined,
  });

  const handleReset = () => {
    setSearchQuery('');
    setCategory('all');
    setMaxPrice(5000);
    setSearchParams({});
  };

  const filteredPackages = packages?.filter((p) => {
    const pPrice = p.discountPrice || p.price;
    return pPrice <= maxPrice;
  });

  const handleBookClick = (pkg: TourPackage) => {
    setSelectedPkg(pkg);
    setIsBookingOpen(true);
  };

  return (
    <div className="pt-28 pb-20 bg-slate-950 min-h-screen">
      <SEOHead
        title="Tour Packages - Explore International & Domestic Escapes"
        description="Browse our curated collection of luxury and adventure tour packages across Bali, Switzerland, India, and beyond."
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Page Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-500/10 border border-teal-500/30 text-teal-300 text-xs font-semibold">
            <Compass className="w-3.5 h-3.5 text-teal-400" />
            <span>Handpicked Destinations</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white">Tour Packages</h1>
          <p className="text-slate-400 text-sm">
            Find your next dream vacation. Filter by category, destination, or budget.
          </p>
        </div>

        {/* Filter Bar */}
        <SearchFilterBar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          category={category}
          onCategoryChange={setCategory}
          maxPrice={maxPrice}
          onMaxPriceChange={setMaxPrice}
          onReset={handleReset}
        />

        {/* Results Info */}
        <div className="flex items-center justify-between text-xs text-slate-400 px-1">
          <span>Showing <strong className="text-teal-300">{filteredPackages?.length || 0}</strong> Tour Escapes</span>
          {category !== 'all' && (
            <span className="capitalize">Category: <strong className="text-white">{category}</strong></span>
          )}
        </div>

        {/* Grid */}
        {isLoading ? (
          <Loader text="Fetching available tour packages..." />
        ) : filteredPackages && filteredPackages.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPackages.map((pkg) => (
              <PackageCard key={pkg._id} pkg={pkg} onBookClick={handleBookClick} />
            ))}
          </div>
        ) : (
          <div className="glass-card border border-slate-800 rounded-3xl p-12 text-center space-y-4 max-w-md mx-auto">
            <p className="text-slate-300 text-sm">No packages matched your search filters.</p>
            <button
              onClick={handleReset}
              className="px-4 py-2 bg-teal-500 text-slate-950 font-semibold text-xs rounded-xl hover:bg-teal-400 transition-colors"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>

      <BookingFormModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        selectedPackage={selectedPkg}
        allPackages={packages}
      />
    </div>
  );
};
