import React from 'react';
import { Search, Filter, Globe, MapPin, X } from 'lucide-react';

interface SearchFilterBarProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  category: string;
  onCategoryChange: (cat: string) => void;
  maxPrice: number;
  onMaxPriceChange: (price: number) => void;
  onReset: () => void;
}

export const SearchFilterBar: React.FC<SearchFilterBarProps> = ({
  searchQuery,
  onSearchChange,
  category,
  onCategoryChange,
  maxPrice,
  onMaxPriceChange,
  onReset,
}) => {
  return (
    <div className="glass-card border border-slate-800 rounded-2xl p-4 md:p-6 space-y-4 shadow-xl">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
        {/* Search Input */}
        <div className="md:col-span-5 relative">
          <Search className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search destination (e.g. Bali, Switzerland, Rajasthan)..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-sm text-white placeholder-slate-500 focus:outline-none focus:border-teal-500 focus:ring-1 focus:ring-teal-500 transition-all"
          />
          {searchQuery && (
            <button
              onClick={() => onSearchChange('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Category Tabs */}
        <div className="md:col-span-4 flex items-center bg-slate-950 p-1 rounded-xl border border-slate-800">
          <button
            onClick={() => onCategoryChange('all')}
            className={`flex-1 py-1.5 text-xs font-semibold rounded-lg transition-all ${
              category === 'all'
                ? 'bg-teal-500 text-white shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            All Tours
          </button>
          <button
            onClick={() => onCategoryChange('international')}
            className={`flex-1 py-1.5 text-xs font-semibold rounded-lg transition-all flex items-center justify-center gap-1 ${
              category === 'international'
                ? 'bg-teal-500 text-white shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Globe className="w-3 h-3" />
            International
          </button>
          <button
            onClick={() => onCategoryChange('domestic')}
            className={`flex-1 py-1.5 text-xs font-semibold rounded-lg transition-all flex items-center justify-center gap-1 ${
              category === 'domestic'
                ? 'bg-teal-500 text-white shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <MapPin className="w-3 h-3" />
            Domestic
          </button>
        </div>

        {/* Price Slider & Reset */}
        <div className="md:col-span-3 flex items-center justify-between gap-3">
          <div className="flex-1">
            <div className="flex justify-between text-xs text-slate-400 mb-1">
              <span>Max Budget:</span>
              <span className="text-teal-400 font-semibold">${maxPrice}</span>
            </div>
            <input
              type="range"
              min="300"
              max="5000"
              step="100"
              value={maxPrice}
              onChange={(e) => onMaxPriceChange(Number(e.target.value))}
              className="w-full accent-teal-500 cursor-pointer"
            />
          </div>

          {(searchQuery || category !== 'all' || maxPrice < 5000) && (
            <button
              onClick={onReset}
              className="p-2 text-xs text-slate-400 hover:text-rose-400 hover:bg-slate-900 rounded-lg transition-colors border border-transparent hover:border-slate-800"
              title="Reset Filters"
            >
              <Filter className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
