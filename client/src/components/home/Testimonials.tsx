import React from 'react';
import { Star, Quote } from 'lucide-react';

export const Testimonials: React.FC = () => {
  const reviews = [
    {
      name: 'Dr. Evelyn Carter',
      location: 'New York, USA',
      trip: 'Bali 7-Day Cultural Escape',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
      comment: 'Destinova organized the most magical honeymoon trip to Bali! From private sunrise volcano treks to hand-picked jungle villas in Ubud, every detail was flawless.',
    },
    {
      name: 'Liam & Harrison Vance',
      location: 'London, UK',
      trip: 'Swiss Alps & Lakes Tour',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
      comment: 'The Swiss Travel Pass and 1st class train bookings were seamlessly prepared before our flight. Exceptional 24/7 support throughout Interlaken!',
    },
    {
      name: 'Ananya & Rohan Sharma',
      location: 'Mumbai, India',
      trip: 'Royal Rajasthan Heritage',
      avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80',
      comment: 'Staying in private heritage havelis and camping in Jaisalmer under starry night skies exceeded all our expectations. Truly 5-star travel company!',
    },
  ];

  return (
    <section className="py-20 bg-slate-900 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-2">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-400">Traveler Stories</span>
          <h2 className="text-3xl font-extrabold text-white">Loved by Explorers Worldwide</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((r, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl glass-card border border-slate-800 flex flex-col justify-between space-y-6 relative"
            >
              <Quote className="w-8 h-8 text-teal-500/20 absolute top-4 right-4" />
              
              <div className="space-y-3">
                <div className="flex items-center gap-1 text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>
                <p className="text-sm text-slate-300 italic leading-relaxed">
                  "{r.comment}"
                </p>
              </div>

              <div className="flex items-center gap-3 pt-4 border-t border-slate-800/80">
                <img
                  src={r.avatar}
                  alt={r.name}
                  className="w-10 h-10 rounded-full object-cover border border-teal-500/40"
                />
                <div>
                  <h4 className="text-sm font-bold text-white">{r.name}</h4>
                  <p className="text-xs text-slate-400">{r.trip} • {r.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
