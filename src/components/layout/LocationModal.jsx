import React, { useState } from 'react';
import { useLocation } from '../../context/LocationContext';
import { useToast } from '../../context/ToastContext';
import { MapPin, Navigation, Search, X, Check, Building2, Home as HomeIcon, Briefcase } from 'lucide-react';

export const LocationModal = () => {
  const {
    isLocationModalOpen,
    setIsLocationModalOpen,
    currentLocation,
    updateLocation,
    savedAddresses,
    popularLocations
  } = useLocation();

  const { showToast } = useToast();
  const [searchQuery, setSearchQuery] = useState('');
  const [isLocating, setIsLocating] = useState(false);

  if (!isLocationModalOpen) return null;

  const handleUseCurrentLocation = () => {
    setIsLocating(true);
    setTimeout(() => {
      setIsLocating(false);
      const simulatedGPS = {
        id: "loc-gps",
        name: "Ram Path, Ayodhya Dham",
        locality: "Ram Path",
        city: "Ayodhya",
        state: "Uttar Pradesh",
        pincode: "224123",
        type: "Current GPS Location",
        landmark: "Accurate within 10 meters"
      };
      updateLocation(simulatedGPS);
      showToast("Location detected via GPS: Ayodhya Dham! 📍", "success");
    }, 900);
  };

  const filteredPopular = popularLocations.filter(
    (loc) =>
      loc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      loc.city.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-lg w-full shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-full bg-brand-50 dark:bg-brand-950/60 flex items-center justify-center text-brand-500">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Choose Delivery Location
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Select your area to see restaurants delivering to you
              </p>
            </div>
          </div>
          <button
            onClick={() => setIsLocationModalOpen(false)}
            className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-500 hover:text-slate-900 dark:hover:text-white transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Search Bar */}
        <div className="p-4 border-b border-slate-100 dark:border-slate-800">
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search area, landmark or city..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-slate-100 dark:bg-slate-800/80 border border-transparent focus:border-brand-500 rounded-xl text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none transition"
              autoFocus
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* GPS Button */}
          <button
            onClick={handleUseCurrentLocation}
            disabled={isLocating}
            className="w-full mt-3 flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-brand-500 hover:bg-brand-600 active:scale-[0.99] text-white text-sm font-semibold shadow-md shadow-brand-500/20 transition disabled:opacity-75"
          >
            <Navigation className={`w-4 h-4 ${isLocating ? 'animate-spin' : ''}`} />
            {isLocating ? 'Detecting your GPS location...' : 'Use Current Location'}
          </button>
        </div>

        {/* Content Body */}
        <div className="overflow-y-auto p-4 space-y-5 flex-1">
          {/* Saved Addresses */}
          {savedAddresses.length > 0 && !searchQuery && (
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-2.5">
                Saved Delivery Addresses
              </p>
              <div className="space-y-2">
                {savedAddresses.map((addr) => {
                  const isSelected = currentLocation?.name === addr.name;
                  return (
                    <button
                      key={addr.id}
                      onClick={() => updateLocation(addr)}
                      className={`w-full text-left p-3 rounded-2xl border transition flex items-start justify-between gap-3 ${
                        isSelected
                          ? 'border-brand-500 bg-brand-50/50 dark:bg-brand-950/20'
                          : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 bg-slate-50/50 dark:bg-slate-800/40'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <div className="w-8 h-8 rounded-xl bg-white dark:bg-slate-800 shadow-sm border border-slate-200 dark:border-slate-700 flex items-center justify-center text-brand-500 shrink-0 mt-0.5">
                          {addr.type === 'Home' ? (
                            <HomeIcon className="w-4 h-4" />
                          ) : (
                            <Briefcase className="w-4 h-4" />
                          )}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-bold text-slate-900 dark:text-white">
                              {addr.type}
                            </span>
                            {isSelected && (
                              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-brand-500 text-white">
                                SELECTED
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 mt-0.5">
                            {addr.name}, {addr.city} - {addr.pincode}
                          </p>
                        </div>
                      </div>
                      {isSelected && <Check className="w-4 h-4 text-brand-500 shrink-0 mt-1" />}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Popular Locations */}
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-2.5">
              {searchQuery ? 'Matching Locations' : 'Popular Food Hubs'}
            </p>
            {filteredPopular.length === 0 ? (
              <p className="text-xs text-slate-500 text-center py-6">
                No locations match "{searchQuery}". Try another keyword.
              </p>
            ) : (
              <div className="space-y-1.5">
                {filteredPopular.map((loc) => {
                  const isSelected = currentLocation?.name === loc.name;
                  return (
                    <button
                      key={loc.id}
                      onClick={() =>
                        updateLocation({
                          ...loc,
                          locality: loc.name.split(',')[0],
                          pincode: "560001"
                        })
                      }
                      className={`w-full text-left px-3.5 py-3 rounded-xl border transition flex items-center justify-between ${
                        isSelected
                          ? 'border-brand-500 bg-brand-50 dark:bg-brand-950/20 text-brand-600 dark:text-brand-400'
                          : 'border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/60 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <Building2 className="w-4 h-4 text-slate-400 shrink-0" />
                        <div>
                          <p className="text-sm font-semibold text-slate-900 dark:text-white">
                            {loc.name}
                          </p>
                          <p className="text-xs text-slate-400">{loc.city}, {loc.state}</p>
                        </div>
                      </div>
                      {isSelected && <Check className="w-4 h-4 text-brand-500 shrink-0" />}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
