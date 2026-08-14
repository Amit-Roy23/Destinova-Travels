import React from 'react';
import { Link } from 'react-router-dom';
import { Star, Clock, MapPin, ArrowRight } from 'lucide-react';
import { TourPackage } from '../../types';
import { Badge } from '../common/Badge';

interface PackageCardProps {
  pkg: TourPackage;
  onBookClick?: (pkg: TourPackage) => void;
}

export const PackageCard: React.FC<PackageCardProps> = ({ pkg, onBookClick }) => {
  const fallbackImage = 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80';
  const displayImage = pkg.images && pkg.images.length > 0 ? pkg.images[0] : fallbackImage;

  return (
    <div className="group rounded-2xl glass-card border border-slate-800 overflow-hidden hover:border-teal-500/40 transition-all duration-300 flex flex-col h-full hover:shadow-xl hover:shadow-teal-500/5">
      {/* Thumbnail Container */}
      <div className="relative h-56 overflow-hidden bg-slate-950">
        <img
          src={displayImage}
          alt={pkg.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
          onError={(e) => {
            (e.target as HTMLImageElement).src = fallbackImage;
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-black/30"></div>

        {/* Badges */}
        <div className="absolute top-3 left-3 flex gap-2">
          <Badge variant={pkg.category === 'international' ? 'teal' : 'amber'}>
            {pkg.category === 'international' ? 'International' : 'Domestic'}
          </Badge>
          {pkg.featured && <Badge variant="emerald">Featured</Badge>}
        </div>

        {/* Rating pill */}
        <div className="absolute top-3 right-3 flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-950/80 backdrop-blur-md text-xs font-semibold text-amber-400 border border-slate-800">
          <Star className="w-3.5 h-3.5 fill-amber-400" />
          <span>{pkg.rating || 4.8}</span>
        </div>

        {/* Location banner */}
        <div className="absolute bottom-3 left-3 right-3 flex items-center gap-1.5 text-xs text-slate-200 font-medium">
          <MapPin className="w-3.5 h-3.5 text-teal-400 shrink-0" />
          <span className="truncate">{pkg.destination}</span>
        </div>
      </div>

      {/* Card Content */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <Clock className="w-3.5 h-3.5 text-teal-400" />
            <span>{pkg.duration.days} Days / {pkg.duration.nights} Nights</span>
          </div>

          <h3 className="text-lg font-bold text-white group-hover:text-teal-300 transition-colors line-clamp-2">
            <Link to={`/packages/${pkg.slug}`}>{pkg.title}</Link>
          </h3>

          <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
            {pkg.description}
          </p>
        </div>

        {/* Pricing & CTA */}
        <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between">
          <div>
            <span className="text-[10px] uppercase tracking-wider text-slate-500 font-semibold block">Starting from</span>
            <div className="flex items-baseline gap-1.5">
              <span className="text-xl font-extrabold text-teal-300">${pkg.discountPrice || pkg.price}</span>
              {pkg.discountPrice && (
                <span className="text-xs text-slate-500 line-through">${pkg.price}</span>
              )}
              <span className="text-[11px] text-slate-400">/ person</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {onBookClick ? (
              <button
                onClick={() => onBookClick(pkg)}
                className="px-3.5 py-2 text-xs font-semibold rounded-xl bg-teal-500/10 text-teal-300 border border-teal-500/30 hover:bg-teal-500 hover:text-white transition-all flex items-center gap-1"
              >
                Book
              </button>
            ) : null}

            <Link
              to={`/packages/${pkg.slug}`}
              className="p-2 rounded-xl bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 transition-colors"
              title="View Details"
            >
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
