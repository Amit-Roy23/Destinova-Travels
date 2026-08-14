import React, { useState } from 'react';
import { SEOHead } from '../components/common/SEOHead';
import { usePackages } from '../hooks/usePackages';
import { useCreateBooking } from '../hooks/useBookings';
import { Button } from '../components/common/Button';
import { Calendar, Users, Mail, Phone, User, CheckCircle2, ShieldCheck } from 'lucide-react';

export const Booking: React.FC = () => {
  const { data: packages } = usePackages();
  const createBookingMutation = useCreateBooking();

  const [packageId, setPackageId] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [numberOfTravelers, setNumberOfTravelers] = useState(2);
  const [travelDate, setTravelDate] = useState('');
  const [message, setMessage] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  const selectedPkg = packages?.find((p) => p._id === packageId) || packages?.[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createBookingMutation.mutate(
      {
        packageId: packageId || packages?.[0]?._id,
        name,
        email,
        phone,
        numberOfTravelers,
        travelDate,
        message,
      },
      {
        onSuccess: () => {
          setIsSuccess(true);
        },
      }
    );
  };

  return (
    <div className="pt-28 pb-20 bg-slate-950 min-h-screen">
      <SEOHead
        title="Reserve Your Tour Package - Destinova Travels"
        description="Book your next dream tour package. Submit your details for instant concierge verification."
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-teal-400">Easy Booking</span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white">Reserve Your Tour Escape</h1>
          <p className="text-slate-400 text-sm max-w-xl mx-auto">
            Fill out the booking form below. Our concierge team will confirm your dates and itinerary details within 2 hours.
          </p>
        </div>

        {isSuccess ? (
          <div className="glass-card border border-emerald-500/30 rounded-3xl p-10 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold text-white">Booking Request Confirmed!</h3>
            <p className="text-sm text-slate-300 max-w-md mx-auto">
              Thank you {name}. We have received your booking inquiry for {selectedPkg?.title}. Our manager will call or email you shortly.
            </p>
            <Button variant="outline" onClick={() => setIsSuccess(false)}>
              Submit Another Reservation
            </Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="glass-card border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                Select Tour Package *
              </label>
              <select
                value={packageId}
                onChange={(e) => setPackageId(e.target.value)}
                className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-sm text-white focus:outline-none focus:border-teal-500"
              >
                {packages?.map((pkg) => (
                  <option key={pkg._id} value={pkg._id}>
                    {pkg.title} ({pkg.destination}) - ${pkg.discountPrice || pkg.price} / traveler
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Full Name *</label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    placeholder="John Doe"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-sm text-white focus:outline-none focus:border-teal-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Email Address *</label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    placeholder="john@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-sm text-white focus:outline-none focus:border-teal-500"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Phone Number *</label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="tel"
                    required
                    placeholder="+1 (555) 234-5678"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-sm text-white focus:outline-none focus:border-teal-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Travelers *</label>
                <div className="relative">
                  <Users className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="number"
                    min="1"
                    required
                    value={numberOfTravelers}
                    onChange={(e) => setNumberOfTravelers(Number(e.target.value))}
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-sm text-white focus:outline-none focus:border-teal-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Travel Date *</label>
                <div className="relative">
                  <Calendar className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="date"
                    required
                    value={travelDate}
                    onChange={(e) => setTravelDate(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-sm text-white focus:outline-none focus:border-teal-500"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Additional Notes</label>
              <textarea
                rows={3}
                placeholder="Mention any custom itinerary adjustments or preferences..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full p-3.5 bg-slate-950 border border-slate-800 rounded-xl text-sm text-white focus:outline-none focus:border-teal-500"
              />
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-slate-800">
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <ShieldCheck className="w-4 h-4 text-teal-400" />
                <span>No advance payment needed today</span>
              </div>
              <Button type="submit" variant="primary" size="lg" isLoading={createBookingMutation.isPending}>
                Confirm Booking Request
              </Button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
