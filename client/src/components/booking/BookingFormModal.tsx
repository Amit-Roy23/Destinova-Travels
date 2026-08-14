import React, { useState } from 'react';
import { Modal } from '../common/Modal';
import { Button } from '../common/Button';
import { TourPackage } from '../../types';
import { useCreateBooking } from '../../hooks/useBookings';
import { Calendar, Users, Mail, Phone, User, CheckCircle2 } from 'lucide-react';

interface BookingFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedPackage?: TourPackage | null;
  allPackages?: TourPackage[];
}

export const BookingFormModal: React.FC<BookingFormModalProps> = ({
  isOpen,
  onClose,
  selectedPackage,
  allPackages = [],
}) => {
  const createBookingMutation = useCreateBooking();

  const [packageId, setPackageId] = useState(selectedPackage?._id || (allPackages[0]?._id || ''));
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [numberOfTravelers, setNumberOfTravelers] = useState(2);
  const [travelDate, setTravelDate] = useState('');
  const [message, setMessage] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // Update packageId if selectedPackage changes
  React.useEffect(() => {
    if (selectedPackage?._id) {
      setPackageId(selectedPackage._id);
    }
  }, [selectedPackage]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createBookingMutation.mutate(
      {
        packageId,
        name,
        email,
        phone,
        numberOfTravelers,
        travelDate,
        message,
      },
      {
        onSuccess: (data) => {
          setSuccessMsg(data.message || 'Booking request submitted successfully!');
          setTimeout(() => {
            setSuccessMsg('');
            onClose();
          }, 2500);
        },
      }
    );
  };

  const currentPkg = selectedPackage || allPackages.find((p) => p._id === packageId);

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Reserve Tour Package" maxWidth="lg">
      {successMsg ? (
        <div className="py-8 text-center space-y-4">
          <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <h4 className="text-xl font-bold text-white">Booking Request Received!</h4>
          <p className="text-sm text-slate-300 max-w-md mx-auto">{successMsg}</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Selected Package Banner */}
          {currentPkg && (
            <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between">
              <div>
                <span className="text-[10px] uppercase font-bold text-teal-400">Selected Escape</span>
                <h4 className="text-sm font-bold text-white line-clamp-1">{currentPkg.title}</h4>
                <p className="text-xs text-slate-400">{currentPkg.destination}</p>
              </div>
              <div className="text-right">
                <span className="text-xs text-slate-400 block">Est. Price</span>
                <span className="text-base font-extrabold text-teal-300">
                  ${(currentPkg.discountPrice || currentPkg.price) * numberOfTravelers}
                </span>
              </div>
            </div>
          )}

          {/* Package Selector (if not fixed) */}
          {!selectedPackage && allPackages.length > 0 && (
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Select Package</label>
              <select
                value={packageId}
                onChange={(e) => setPackageId(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-sm text-white focus:outline-none focus:border-teal-500"
              >
                {allPackages.map((pkg) => (
                  <option key={pkg._id} value={pkg._id}>
                    {pkg.title} - ${pkg.discountPrice || pkg.price} / person
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* Full Name & Email */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Full Name *</label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  required
                  placeholder="John Doe"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-sm text-white focus:outline-none focus:border-teal-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Email Address *</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  placeholder="john@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-sm text-white focus:outline-none focus:border-teal-500"
                />
              </div>
            </div>
          </div>

          {/* Phone & Travelers */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Phone / WhatsApp *</label>
              <div className="relative">
                <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="tel"
                  required
                  placeholder="+1 (555) 000-0000"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-sm text-white focus:outline-none focus:border-teal-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Number of Travelers</label>
              <div className="relative">
                <Users className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="number"
                  min="1"
                  max="50"
                  required
                  value={numberOfTravelers}
                  onChange={(e) => setNumberOfTravelers(Number(e.target.value))}
                  className="w-full pl-9 pr-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-sm text-white focus:outline-none focus:border-teal-500"
                />
              </div>
            </div>
          </div>

          {/* Departure Date */}
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1">Target Travel Date *</label>
            <div className="relative">
              <Calendar className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="date"
                required
                value={travelDate}
                onChange={(e) => setTravelDate(e.target.value)}
                className="w-full pl-9 pr-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-sm text-white focus:outline-none focus:border-teal-500"
              />
            </div>
          </div>

          {/* Special Requests */}
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1">Special Requests / Notes</label>
            <textarea
              rows={3}
              placeholder="e.g. Honeymoon suite, dietary restrictions, airport pickup preference..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full px-3.5 py-2 bg-slate-950 border border-slate-800 rounded-xl text-sm text-white placeholder-slate-500 focus:outline-none focus:border-teal-500"
            />
          </div>

          <div className="pt-2 flex justify-end gap-3">
            <Button type="button" variant="ghost" onClick={onClose}>
              Cancel
            </Button>
            <Button
              type="submit"
              variant="primary"
              isLoading={createBookingMutation.isPending}
            >
              Submit Booking Request
            </Button>
          </div>
        </form>
      )}
    </Modal>
  );
};
