import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import { PackageCard } from '../packages/PackageCard';
import { Loader } from '../common/Loader';
import { TourPackage } from '../../types';

interface FeaturedPackagesProps {
  packages?: TourPackage[];
  isLoading?: boolean;
  onBookClick?: (pkg: TourPackage) => void;
}

export const FeaturedPackages: React.FC<FeaturedPackagesProps> = ({
  packages,
  isLoading,
  onBookClick,
}) => {
  return (
    <section className="py-20 bg-slate-900 border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-teal-400 mb-2">
              <Sparkles className="w-4 h-4" />
              <span>Handcrafted Journeys</span>
            </div>
            <h2 className="text-3xl font-extrabold text-white">Featured Tour Escapes</h2>
            <p className="text-slate-400 text-sm mt-1 max-w-xl">
              Explore our most sought-after signature packages carefully designed for luxury, culture, and adventure.
            </p>
          </div>

          <Link
            to="/packages"
            className="inline-flex items-center gap-2 text-sm font-semibold text-teal-400 hover:text-teal-300 transition-colors group"
          >
            <span>View All Packages</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Package Grid */}
        {isLoading ? (
          <Loader text="Loading featured packages..." />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {packages?.slice(0, 3).map((pkg) => (
              <PackageCard key={pkg._id} pkg={pkg} onBookClick={onBookClick} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
