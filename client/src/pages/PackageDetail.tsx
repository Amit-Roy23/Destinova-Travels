import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { usePackageBySlug, usePackages } from '../hooks/usePackages';
import { SEOHead } from '../components/common/SEOHead';
import { Loader } from '../components/common/Loader';
import { Badge } from '../components/common/Badge';
import { Button } from '../components/common/Button';
import { BookingFormModal } from '../components/booking/BookingFormModal';
import {
  MapPin,
  Clock,
  Star,
  CheckCircle2,
  XCircle,
  Calendar,
  ChevronDown,
  ChevronUp,
  Share2,
  ShieldCheck,
} from 'lucide-react';

export const PackageDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { data: pkg, isLoading } = usePackageBySlug(slug || '');
  const { data: allPackages } = usePackages();

  const [activeDay, setActiveDay] = useState<number | null>(1);
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  if (isLoading) {
    return <Loader fullScreen text="Preparing itinerary details..." />;
  }

  if (!pkg) {
    return (
      <div className="pt-32 pb-20 text-center space-y-4">
        <h2 className="text-2xl font-bold text-white">Tour Package Not Found</h2>
        <Link to="/packages">
          <Button variant="primary">Return to Tour Packages</Button>
        </Link>
      </div>
    );
  }

  const fallbackImage = 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80';
  const mainImage = pkg.images && pkg.images.length > 0 ? pkg.images[0] : fallbackImage;

  return (
    <div className="pt-28 pb-20 bg-slate-950 min-h-screen">
      <SEOHead
        title={`${pkg.title} - Tour Itinerary & Booking`}
        description={pkg.description}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header Title Section */}
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <Badge variant={pkg.category === 'international' ? 'teal' : 'amber'}>
              {pkg.category === 'international' ? 'International Escapes' : 'Domestic Tour'}
            </Badge>
            <div className="flex items-center gap-1 text-xs font-semibold text-amber-400">
              <Star className="w-4 h-4 fill-amber-400" />
              <span>{pkg.rating || 4.9} (120+ verified ratings)</span>
            </div>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight">
            {pkg.title}
          </h1>

          <div className="flex flex-wrap items-center gap-6 text-sm text-slate-400 pt-1">
            <span className="flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-teal-400" />
              {pkg.destination}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-teal-400" />
              {pkg.duration.days} Days / {pkg.duration.nights} Nights
            </span>
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 rounded-3xl overflow-hidden glass-card p-2 border border-slate-800">
          <div className="md:col-span-2 h-[350px] sm:h-[450px] overflow-hidden rounded-2xl">
            <img
              src={mainImage}
              alt={pkg.title}
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
            />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-1 gap-4 h-[350px] sm:h-[450px]">
            {(pkg.images && pkg.images.length > 1 ? pkg.images.slice(1, 3) : [fallbackImage, fallbackImage]).map(
              (img, idx) => (
                <div key={idx} className="overflow-hidden rounded-2xl h-full">
                  <img
                    src={img}
                    alt={`${pkg.title} preview ${idx}`}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
              )
            )}
          </div>
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Main Details (Left 2 cols) */}
          <div className="lg:col-span-2 space-y-8">
            {/* Description */}
            <div className="glass-card border border-slate-800 rounded-2xl p-6 space-y-4">
              <h3 className="text-xl font-bold text-white">About This Journey</h3>
              <p className="text-sm text-slate-300 leading-relaxed">{pkg.description}</p>
            </div>

            {/* Day-by-Day Itinerary Accordion */}
            <div className="glass-card border border-slate-800 rounded-2xl p-6 space-y-4">
              <h3 className="text-xl font-bold text-white">Day-by-Day Itinerary</h3>
              <div className="space-y-3">
                {pkg.itinerary?.map((item) => {
                  const isOpen = activeDay === item.day;
                  return (
                    <div
                      key={item.day}
                      className="border border-slate-800 rounded-xl overflow-hidden bg-slate-950/60"
                    >
                      <button
                        onClick={() => setActiveDay(isOpen ? null : item.day)}
                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-900/60 transition-colors"
                      >
                        <div className="flex items-center gap-3">
                          <span className="w-8 h-8 rounded-lg bg-teal-500/10 border border-teal-500/30 text-teal-300 font-bold text-xs flex items-center justify-center">
                            D{item.day}
                          </span>
                          <span className="text-sm font-bold text-white">{item.title}</span>
                        </div>
                        {isOpen ? (
                          <ChevronUp className="w-4 h-4 text-slate-400" />
                        ) : (
                          <ChevronDown className="w-4 h-4 text-slate-400" />
                        )}
                      </button>
                      {isOpen && (
                        <div className="px-5 pb-4 pt-1 text-xs text-slate-300 border-t border-slate-900 leading-relaxed">
                          {item.description}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Inclusions & Exclusions */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="glass-card border border-slate-800 rounded-2xl p-6 space-y-3">
                <h4 className="text-base font-bold text-emerald-400 flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5" />
                  Included in Package
                </h4>
                <ul className="space-y-2 text-xs text-slate-300">
                  {pkg.inclusions?.map((inc, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0 mt-1.5"></span>
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="glass-card border border-slate-800 rounded-2xl p-6 space-y-3">
                <h4 className="text-base font-bold text-rose-400 flex items-center gap-2">
                  <XCircle className="w-5 h-5" />
                  Excluded
                </h4>
                <ul className="space-y-2 text-xs text-slate-300">
                  {pkg.exclusions?.map((exc, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-rose-400 shrink-0 mt-1.5"></span>
                      <span>{exc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Sticky Booking Sidebar (Right 1 col) */}
          <div className="lg:col-span-1">
            <div className="glass-card border border-teal-500/30 rounded-3xl p-6 space-y-6 sticky top-28 shadow-2xl">
              <div className="space-y-1">
                <span className="text-xs uppercase font-bold text-slate-400 tracking-wider">Pricing Per Person</span>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-extrabold text-teal-300">${pkg.discountPrice || pkg.price}</span>
                  {pkg.discountPrice && (
                    <span className="text-sm text-slate-500 line-through">${pkg.price}</span>
                  )}
                  <span className="text-xs text-slate-400">USD</span>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-2 text-xs text-slate-300">
                <div className="flex items-center justify-between">
                  <span>Duration:</span>
                  <strong className="text-white">{pkg.duration.days} Days / {pkg.duration.nights} Nights</strong>
                </div>
                <div className="flex items-center justify-between">
                  <span>Category:</span>
                  <strong className="text-teal-400 capitalize">{pkg.category}</strong>
                </div>
                <div className="flex items-center justify-between">
                  <span>Guaranteed Departure:</span>
                  <strong className="text-emerald-400">Yes</strong>
                </div>
              </div>

              <Button
                variant="primary"
                size="lg"
                className="w-full justify-center"
                onClick={() => setIsBookingOpen(true)}
              >
                Book Package Now
              </Button>

              <div className="pt-2 text-center text-xs text-slate-400 flex items-center justify-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-teal-400" />
                <span>Zero Booking Fees • Instant Enquiry Confirmation</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <BookingFormModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        selectedPackage={pkg}
        allPackages={allPackages}
      />
    </div>
  );
};
