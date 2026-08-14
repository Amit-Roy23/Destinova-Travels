import React from 'react';
import { Shield, Sparkles, Clock, Compass } from 'lucide-react';

export const WhyUs: React.FC = () => {
  const features = [
    {
      icon: <Sparkles className="w-6 h-6 text-teal-400" />,
      title: 'Boutique Bespoke Itineraries',
      description: 'Every trip is custom-crafted to your pacing, interests, and preferences by seasoned destination experts.',
    },
    {
      icon: <Shield className="w-6 h-6 text-emerald-400" />,
      title: 'Guaranteed Best Value & Transparency',
      description: 'No hidden surcharges. Enjoy premium boutique accommodations, private transfers, and top-tier guides.',
    },
    {
      icon: <Clock className="w-6 h-6 text-cyan-400" />,
      title: '24/7 On-Trip Concierge Support',
      description: 'Our dedicated travel managers remain on standby around the clock while you are on tour.',
    },
    {
      icon: <Compass className="w-6 h-6 text-amber-400" />,
      title: 'Authentic Local Connections',
      description: 'Immerse into rich local cultures with verified English-speaking local hosts and exclusive culinary workshops.',
    },
  ];

  return (
    <section className="py-20 bg-slate-950 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-2">
          <span className="text-xs font-bold uppercase tracking-widest text-teal-400">The Destinova Standard</span>
          <h2 className="text-3xl font-extrabold text-white">Why Discerning Travelers Choose Us</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((item, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl glass-card border border-slate-800 hover:border-teal-500/30 transition-all duration-300 space-y-4 group"
            >
              <div className="w-12 h-12 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center group-hover:scale-110 transition-transform">
                {item.icon}
              </div>
              <h3 className="text-lg font-bold text-white group-hover:text-teal-300 transition-colors">
                {item.title}
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
