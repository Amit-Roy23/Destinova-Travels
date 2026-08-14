import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, Sparkles, ShieldCheck, Star, Search } from 'lucide-react';
import { Button } from '../common/Button';

export const Hero: React.FC = () => {
  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-slate-950">
      {/* Dynamic Background Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-teal-500/15 rounded-full blur-[140px] pointer-events-none"></div>
      <div className="absolute bottom-10 right-10 w-[400px] h-[400px] bg-emerald-500/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto space-y-6">
          {/* Eyebrow Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-500/10 border border-teal-500/30 text-teal-300 text-xs font-semibold backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5 text-teal-400 animate-pulse" />
            <span>Redefining Global Travel & Curated Journeys</span>
          </div>

          {/* Hero Headline */}
          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-[1.15]">
            Unveil Breathtaking Destinations <br className="hidden sm:inline" />
            <span className="text-gradient">Crafted Just For You</span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg text-slate-400 font-medium leading-relaxed max-w-2xl mx-auto">
            From tropical Balinese sanctuaries to majestic alpine Swiss peaks, Destinova delivers seamless itineraries, verified boutique stays, and unforgettable luxury escapes.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <Link to="/packages">
              <Button
                variant="primary"
                size="lg"
                leftIcon={<Compass className="w-5 h-5" />}
                className="w-full sm:w-auto"
              >
                Explore Tour Packages
              </Button>
            </Link>
            <Link to="/contact">
              <Button
                variant="secondary"
                size="lg"
                leftIcon={<Search className="w-5 h-5 text-teal-400" />}
                className="w-full sm:w-auto"
              >
                Request Custom Quote
              </Button>
            </Link>
          </div>

          {/* Trust Metrics Bar */}
          <div className="pt-10 grid grid-cols-2 md:grid-cols-4 gap-6 border-t border-slate-900 mt-10">
            <div className="flex flex-col items-center">
              <span className="text-2xl font-extrabold text-white">500+</span>
              <span className="text-xs text-slate-400 mt-0.5">Destinations Worldwide</span>
            </div>
            <div className="flex flex-col items-center">
              <div className="flex items-center gap-1 text-amber-400 text-2xl font-extrabold">
                <span>4.9</span>
                <Star className="w-5 h-5 fill-amber-400" />
              </div>
              <span className="text-xs text-slate-400 mt-0.5">10,000+ Traveler Reviews</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-2xl font-extrabold text-white">100%</span>
              <span className="text-xs text-slate-400 mt-0.5">Tailored Itineraries</span>
            </div>
            <div className="flex flex-col items-center">
              <div className="flex items-center gap-1 text-teal-400 text-2xl font-extrabold">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <span className="text-xs text-slate-400 mt-0.5">Verified Local Guides</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
