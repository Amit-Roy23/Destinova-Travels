import React from 'react';
import { Link } from 'react-router-dom';
import { SEOHead } from '../components/common/SEOHead';
import { Button } from '../components/common/Button';
import { Compass, Home } from 'lucide-react';

export const NotFound: React.FC = () => {
  return (
    <div className="pt-32 pb-20 bg-slate-950 min-h-screen flex items-center justify-center text-center px-4">
      <SEOHead title="Page Not Found - Destinova Travels" />
      <div className="max-w-md space-y-6">
        <div className="w-20 h-20 rounded-3xl bg-teal-500/10 border border-teal-500/30 text-teal-400 flex items-center justify-center mx-auto">
          <Compass className="w-10 h-10 animate-spin" style={{ animationDuration: '6s' }} />
        </div>
        <h1 className="text-6xl font-extrabold text-white">404</h1>
        <h2 className="text-xl font-bold text-slate-200">You've Wandered Off The Map</h2>
        <p className="text-xs text-slate-400">
          The page or tour itinerary you are looking for does not exist or has been relocated.
        </p>
        <Link to="/">
          <Button variant="primary" leftIcon={<Home className="w-4 h-4" />}>
            Back to Homepage
          </Button>
        </Link>
      </div>
    </div>
  );
};
