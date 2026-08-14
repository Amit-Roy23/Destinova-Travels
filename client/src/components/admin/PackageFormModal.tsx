import React, { useState, useEffect } from 'react';
import { Modal } from '../common/Modal';
import { Button } from '../common/Button';
import { TourPackage, ItineraryDay } from '../../types';
import { useCreatePackage, useUpdatePackage } from '../../hooks/usePackages';
import { Plus, Trash2, Image as ImageIcon } from 'lucide-react';

interface PackageFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialData?: TourPackage | null;
}

export const PackageFormModal: React.FC<PackageFormModalProps> = ({
  isOpen,
  onClose,
  initialData,
}) => {
  const createPackageMutation = useCreatePackage();
  const updatePackageMutation = useUpdatePackage();

  const [title, setTitle] = useState('');
  const [destination, setDestination] = useState('');
  const [category, setCategory] = useState<'domestic' | 'international'>('international');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState(1200);
  const [discountPrice, setDiscountPrice] = useState<number | undefined>(1050);
  const [days, setDays] = useState(5);
  const [nights, setNights] = useState(4);
  const [featured, setFeatured] = useState(false);
  const [imagesText, setImagesText] = useState('');
  const [inclusionsText, setInclusionsText] = useState('');
  const [exclusionsText, setExclusionsText] = useState('');
  const [itinerary, setItinerary] = useState<ItineraryDay[]>([
    { day: 1, title: 'Arrival & Welcome Dinner', description: 'Airport pickup and transfer to luxury hotel.' },
  ]);

  useEffect(() => {
    if (initialData) {
      setTitle(initialData.title);
      setDestination(initialData.destination);
      setCategory(initialData.category);
      setDescription(initialData.description);
      setPrice(initialData.price);
      setDiscountPrice(initialData.discountPrice);
      setDays(initialData.duration.days);
      setNights(initialData.duration.nights);
      setFeatured(initialData.featured);
      setImagesText(initialData.images?.join('\n') || '');
      setInclusionsText(initialData.inclusions?.join('\n') || '');
      setExclusionsText(initialData.exclusions?.join('\n') || '');
      setItinerary(initialData.itinerary || []);
    } else {
      resetForm();
    }
  }, [initialData, isOpen]);

  const resetForm = () => {
    setTitle('');
    setDestination('');
    setCategory('international');
    setDescription('');
    setPrice(1200);
    setDiscountPrice(1050);
    setDays(5);
    setNights(4);
    setFeatured(false);
    setImagesText('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=80');
    setInclusionsText('Luxury Hotel Stay\nDaily Breakfast\nAirport Transfers');
    setExclusionsText('International Airfare\nPersonal Expenses');
    setItinerary([{ day: 1, title: 'Arrival & Welcome Dinner', description: 'Airport pickup and hotel check-in.' }]);
  };

  const handleAddItineraryDay = () => {
    setItinerary([
      ...itinerary,
      { day: itinerary.length + 1, title: '', description: '' },
    ]);
  };

  const handleRemoveItineraryDay = (index: number) => {
    const updated = itinerary.filter((_, i) => i !== index).map((item, i) => ({ ...item, day: i + 1 }));
    setItinerary(updated);
  };

  const handleItineraryChange = (index: number, field: 'title' | 'description', value: string) => {
    const updated = [...itinerary];
    updated[index][field] = value;
    setItinerary(updated);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const images = imagesText.split('\n').map((s) => s.trim()).filter(Boolean);
    const inclusions = inclusionsText.split('\n').map((s) => s.trim()).filter(Boolean);
    const exclusions = exclusionsText.split('\n').map((s) => s.trim()).filter(Boolean);

    const payload = {
      title,
      destination,
      category,
      description,
      price: Number(price),
      discountPrice: discountPrice ? Number(discountPrice) : undefined,
      duration: { days: Number(days), nights: Number(nights) },
      featured,
      images,
      inclusions,
      exclusions,
      itinerary,
    };

    if (initialData) {
      updatePackageMutation.mutate(
        { id: initialData._id, data: payload },
        { onSuccess: () => onClose() }
      );
    } else {
      createPackageMutation.mutate(payload, { onSuccess: () => onClose() });
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={initialData ? 'Edit Tour Package' : 'Create New Tour Package'}
      maxWidth="2xl"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Title & Category */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="sm:col-span-2">
            <label className="block text-xs font-medium text-slate-300 mb-1">Package Title *</label>
            <input
              type="text"
              required
              placeholder="e.g. Bali Tropical Paradise & Cultural Journey"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-sm text-white focus:outline-none focus:border-teal-500"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1">Category *</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as any)}
              className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-sm text-white focus:outline-none focus:border-teal-500"
            >
              <option value="international">International</option>
              <option value="domestic">Domestic</option>
            </select>
          </div>
        </div>

        {/* Destination & Featured */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-center">
          <div className="sm:col-span-2">
            <label className="block text-xs font-medium text-slate-300 mb-1">Destination *</label>
            <input
              type="text"
              required
              placeholder="e.g. Ubud & Seminyak, Bali"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-sm text-white focus:outline-none focus:border-teal-500"
            />
          </div>

          <div className="flex items-center gap-2 pt-4">
            <input
              type="checkbox"
              id="featured"
              checked={featured}
              onChange={(e) => setFeatured(e.target.checked)}
              className="w-4 h-4 rounded accent-teal-500 bg-slate-950 border-slate-800"
            />
            <label htmlFor="featured" className="text-xs font-medium text-slate-200 cursor-pointer">
              Mark as Featured
            </label>
          </div>
        </div>

        {/* Description */}
        <div>
          <label className="block text-xs font-medium text-slate-300 mb-1">Description *</label>
          <textarea
            rows={3}
            required
            placeholder="Comprehensive overview of the tour experience..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-sm text-white focus:outline-none focus:border-teal-500"
          />
        </div>

        {/* Price & Duration */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1">Regular Price ($) *</label>
            <input
              type="number"
              required
              value={price}
              onChange={(e) => setPrice(Number(e.target.value))}
              className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-sm text-white focus:outline-none focus:border-teal-500"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1">Discount Price ($)</label>
            <input
              type="number"
              value={discountPrice || ''}
              onChange={(e) => setDiscountPrice(e.target.value ? Number(e.target.value) : undefined)}
              className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-sm text-white focus:outline-none focus:border-teal-500"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1">Duration (Days)</label>
            <input
              type="number"
              min="1"
              required
              value={days}
              onChange={(e) => setDays(Number(e.target.value))}
              className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-sm text-white focus:outline-none focus:border-teal-500"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1">Duration (Nights)</label>
            <input
              type="number"
              min="0"
              required
              value={nights}
              onChange={(e) => setNights(Number(e.target.value))}
              className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-sm text-white focus:outline-none focus:border-teal-500"
            />
          </div>
        </div>

        {/* Images URLs (One per line) */}
        <div>
          <label className="block text-xs font-medium text-slate-300 mb-1 flex items-center justify-between">
            <span>Image URLs (One per line)</span>
            <span className="text-[10px] text-slate-500">Unsplash or local /uploads/ image path</span>
          </label>
          <textarea
            rows={2}
            placeholder="https://images.unsplash.com/..."
            value={imagesText}
            onChange={(e) => setImagesText(e.target.value)}
            className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-teal-500 font-mono"
          />
        </div>

        {/* Inclusions & Exclusions */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1">Inclusions (One per line)</label>
            <textarea
              rows={3}
              placeholder="Daily Breakfast&#10;Private AC Vehicle&#10;Entry Permits"
              value={inclusionsText}
              onChange={(e) => setInclusionsText(e.target.value)}
              className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-teal-500"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1">Exclusions (One per line)</label>
            <textarea
              rows={3}
              placeholder="International Flights&#10;Personal Tipping"
              value={exclusionsText}
              onChange={(e) => setExclusionsText(e.target.value)}
              className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-teal-500"
            />
          </div>
        </div>

        {/* Itinerary Dynamic Breakdown */}
        <div className="space-y-3 pt-2 border-t border-slate-800">
          <div className="flex items-center justify-between">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Day-by-Day Itinerary</h4>
            <button
              type="button"
              onClick={handleAddItineraryDay}
              className="text-xs font-semibold text-teal-400 hover:text-teal-300 flex items-center gap-1"
            >
              <Plus className="w-3.5 h-3.5" />
              Add Day
            </button>
          </div>

          {itinerary.map((item, index) => (
            <div key={index} className="p-3 bg-slate-950 border border-slate-800 rounded-xl space-y-2 relative">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-teal-400">Day {item.day}</span>
                {itinerary.length > 1 && (
                  <button
                    type="button"
                    onClick={() => handleRemoveItineraryDay(index)}
                    className="text-slate-500 hover:text-rose-400 p-1"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
              <input
                type="text"
                placeholder="Day Title (e.g. Rice Terraces & Waterfall)"
                value={item.title}
                onChange={(e) => handleItineraryChange(index, 'title', e.target.value)}
                className="w-full px-3 py-1.5 bg-slate-900 border border-slate-800 rounded-lg text-xs text-white focus:outline-none focus:border-teal-500"
              />
              <textarea
                rows={2}
                placeholder="Day description..."
                value={item.description}
                onChange={(e) => handleItineraryChange(index, 'description', e.target.value)}
                className="w-full px-3 py-1.5 bg-slate-900 border border-slate-800 rounded-lg text-xs text-white focus:outline-none focus:border-teal-500"
              />
            </div>
          ))}
        </div>

        {/* Submit */}
        <div className="pt-4 flex justify-end gap-3 border-t border-slate-800">
          <Button type="button" variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button
            type="submit"
            variant="primary"
            isLoading={createPackageMutation.isPending || updatePackageMutation.isPending}
          >
            {initialData ? 'Update Package' : 'Publish Package'}
          </Button>
        </div>
      </form>
    </Modal>
  );
};
