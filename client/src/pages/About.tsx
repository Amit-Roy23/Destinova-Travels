import React from 'react';
import { SEOHead } from '../components/common/SEOHead';
import { Compass, Award, Users, Globe, ShieldCheck } from 'lucide-react';
import { Button } from '../components/common/Button';
import { Link } from 'react-router-dom';

export const About: React.FC = () => {
  return (
    <div className="pt-28 pb-20 bg-slate-950 min-h-screen">
      <SEOHead
        title="About Destinova Travels - Premiere Luxury & Adventure Escapes"
        description="Learn about Destinova Travels' mission, our global team of destination concierges, and our commitment to sustainable, high-end travel."
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-500/10 border border-teal-500/30 text-teal-300 text-xs font-semibold">
            <Compass className="w-3.5 h-3.5 text-teal-400" />
            <span>Our Journey & Story</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white">
            Transforming Ordinary Trips Into Extraordinary Memories
          </h1>
          <p className="text-slate-400 text-sm leading-relaxed">
            Founded in 2024, Destinova Travels was created to eliminate rigid, cookie-cutter tour packages. We connect wanderers with handpicked boutique stays, certified local guides, and tailored itineraries.
          </p>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="glass-card border border-slate-800 rounded-2xl p-6 text-center space-y-2">
            <Globe className="w-8 h-8 text-teal-400 mx-auto" />
            <h3 className="text-3xl font-extrabold text-white">45+</h3>
            <p className="text-xs text-slate-400">Countries Covered</p>
          </div>

          <div className="glass-card border border-slate-800 rounded-2xl p-6 text-center space-y-2">
            <Users className="w-8 h-8 text-emerald-400 mx-auto" />
            <h3 className="text-3xl font-extrabold text-white">12,500+</h3>
            <p className="text-xs text-slate-400">Happy Travelers Served</p>
          </div>

          <div className="glass-card border border-slate-800 rounded-2xl p-6 text-center space-y-2">
            <Award className="w-8 h-8 text-amber-400 mx-auto" />
            <h3 className="text-3xl font-extrabold text-white">98%</h3>
            <p className="text-xs text-slate-400">Customer Satisfaction Rate</p>
          </div>

          <div className="glass-card border border-slate-800 rounded-2xl p-6 text-center space-y-2">
            <ShieldCheck className="w-8 h-8 text-cyan-400 mx-auto" />
            <h3 className="text-3xl font-extrabold text-white">24/7</h3>
            <p className="text-xs text-slate-400">On-Trip Support Concierge</p>
          </div>
        </div>

        {/* Mission Statement Banner */}
        <div className="glass-card border border-teal-500/20 rounded-3xl p-8 sm:p-12 text-center max-w-4xl mx-auto space-y-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-white">Ready to plan your next escape?</h2>
          <p className="text-sm text-slate-300 max-w-xl mx-auto">
            Whether you desire a serene tropical honeymoon in Bali or an exhilarating Swiss train expedition, our destination concierges are standing by.
          </p>
          <div className="flex justify-center gap-4">
            <Link to="/packages">
              <Button variant="primary" size="lg">Browse Packages</Button>
            </Link>
            <Link to="/contact">
              <Button variant="outline" size="lg">Contact Us</Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
