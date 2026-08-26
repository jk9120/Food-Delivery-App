import React, { useState, useEffect, useMemo } from 'react';
import { X, SlidersHorizontal, Check, RotateCcw, Clock, Star, Percent, Sparkles, UtensilsCrossed, ShieldCheck } from 'lucide-react';
import { VegBadge } from '../common/VegBadge';
import { RESTAURANTS } from '../../data/mockData';

export const FilterModal = ({
  isOpen,
  onClose,
  initialFilters,
  onApplyFilters,
  totalResultsCount
}) => {
  // Active Tab for Modal
  const [activeTab, setActiveTab] = useState('sort');

  // Internal draft filters state before applying
  const [draftFilters, setDraftFilters] = useState({
    sortBy: 'relevance',
    vegOnly: false,
    fastDelivery: false,
    deliveryTimeLimit: null, // null, 20, 30
    ratingThreshold: 0, // 0, 4.0, 4.5
    offersOnly: false,
    offerType: null, // null, 'any', '50percent'
    costRange: null, // null, 'low', 'mid', 'high'
    selectedCuisines: [],
  });

  // Sync draft state when modal opens
  useEffect(() => {
    if (isOpen) {
      setDraftFilters({
        sortBy: initialFilters.sortBy || 'relevance',
        vegOnly: !!initialFilters.vegOnly,
        fastDelivery: !!initialFilters.fastDelivery,
        deliveryTimeLimit: initialFilters.deliveryTimeLimit || (initialFilters.fastDelivery ? 30 : null),
        ratingThreshold: initialFilters.ratingThreshold || (initialFilters.ratingFilter ? 4.0 : 0),
        offersOnly: !!initialFilters.offersOnly,
        offerType: initialFilters.offerType || (initialFilters.offersOnly ? 'any' : null),
        costRange: initialFilters.costRange || null,
        selectedCuisines: initialFilters.selectedCuisine ? [initialFilters.selectedCuisine] : (initialFilters.selectedCuisines || []),
      });
      // Lock body scroll
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen, initialFilters]);

  // Handle ESC key to close
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // All available unique cuisines from RESTAURANTS
  const allCuisines = useMemo(() => {
    const set = new Set();
    RESTAURANTS.forEach((r) => {
      r.cuisines.forEach((c) => set.add(c));
    });
    return Array.from(set);
  }, []);

  // Compute live match count based on draft filters
  const liveMatchCount = useMemo(() => {
    return RESTAURANTS.filter((r) => {
      // Cuisines filter
      if (draftFilters.selectedCuisines.length > 0) {
        const matches = draftFilters.selectedCuisines.some((c) =>
          r.cuisines.some((rc) => rc.toLowerCase().includes(c.toLowerCase()))
        );
        if (!matches) return false;
      }
      // Pure veg
      if (draftFilters.vegOnly && !r.isVeg) {
        return false;
      }
      // Delivery time limit
      if (draftFilters.deliveryTimeLimit) {
        const maxTime = parseInt(r.deliveryTime.split('-')[1] || r.deliveryTime, 10);
        if (maxTime > draftFilters.deliveryTimeLimit) return false;
      } else if (draftFilters.fastDelivery) {
        const maxTime = parseInt(r.deliveryTime.split('-')[1] || r.deliveryTime, 10);
        if (maxTime > 30) return false;
      }
      // Rating threshold
      if (draftFilters.ratingThreshold > 0 && r.rating < draftFilters.ratingThreshold) {
        return false;
      }
      // Offers
      if (draftFilters.offerType === '50percent') {
        if (!r.discount || !r.discount.includes('50%')) return false;
      } else if (draftFilters.offersOnly || draftFilters.offerType === 'any') {
        if (!r.discount) return false;
      }
      // Cost range
      if (draftFilters.costRange) {
        const cost = parseInt(r.costForTwo.replace(/\D/g, ''), 10);
        if (draftFilters.costRange === 'low' && cost > 250) return false;
        if (draftFilters.costRange === 'mid' && (cost <= 250 || cost > 450)) return false;
        if (draftFilters.costRange === 'high' && cost <= 450) return false;
      }
      return true;
    }).length;
  }, [draftFilters]);

  if (!isOpen) return null;

  const handleClearAll = () => {
    setDraftFilters({
      sortBy: 'relevance',
      vegOnly: false,
      fastDelivery: false,
      deliveryTimeLimit: null,
      ratingThreshold: 0,
      offersOnly: false,
      offerType: null,
      costRange: null,
      selectedCuisines: [],
    });
  };

  const handleApply = () => {
    onApplyFilters({
      sortBy: draftFilters.sortBy,
      vegOnly: draftFilters.vegOnly,
      fastDelivery: draftFilters.fastDelivery || draftFilters.deliveryTimeLimit === 30 || draftFilters.deliveryTimeLimit === 20,
      deliveryTimeLimit: draftFilters.deliveryTimeLimit,
      ratingFilter: draftFilters.ratingThreshold > 0,
      ratingThreshold: draftFilters.ratingThreshold,
      offersOnly: draftFilters.offersOnly || !!draftFilters.offerType,
      offerType: draftFilters.offerType,
      costRange: draftFilters.costRange,
      selectedCuisine: draftFilters.selectedCuisines.length > 0 ? draftFilters.selectedCuisines[0] : null,
      selectedCuisines: draftFilters.selectedCuisines,
    });
    onClose();
  };

  const sortOptions = [
    { id: 'relevance', label: 'Relevance (Default)', desc: 'Recommended based on popularity & distance' },
    { id: 'rating', label: 'Rating: High to Low', desc: 'Highest rated restaurants first' },
    { id: 'deliveryTime', label: 'Delivery Time: Fastest', desc: 'Quickest kitchens delivering to your door' },
    { id: 'costLow', label: 'Cost: Low to High', desc: 'Budget-friendly dining' },
    { id: 'costHigh', label: 'Cost: High to Low', desc: 'Premium gourmet dining' },
  ];

  const tabs = [
    { id: 'sort', label: 'Sort By', count: draftFilters.sortBy !== 'relevance' ? 1 : 0 },
    { id: 'delivery', label: 'Delivery Time', count: draftFilters.deliveryTimeLimit || draftFilters.fastDelivery ? 1 : 0 },
    { id: 'dietary', label: 'Dietary / Veg', count: draftFilters.vegOnly ? 1 : 0 },
    { id: 'ratings', label: 'Ratings', count: draftFilters.ratingThreshold > 0 ? 1 : 0 },
    { id: 'offers', label: 'Offers & Discounts', count: draftFilters.offersOnly || draftFilters.offerType ? 1 : 0 },
    { id: 'cost', label: 'Cost for Two', count: draftFilters.costRange ? 1 : 0 },
    { id: 'cuisines', label: 'Cuisines', count: draftFilters.selectedCuisines.length },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      {/* Modal Card */}
      <div className="relative w-full max-w-2xl bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col max-h-[85vh] z-10 animate-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50/50 dark:bg-slate-900/50">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-brand-500/10 text-brand-500">
              <SlidersHorizontal className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-extrabold text-slate-900 dark:text-white leading-snug">
                Filter & Sort Restaurants
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Find the perfect meal tailored to your taste and time
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
            aria-label="Close filters modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body with Sidebar Tabs */}
        <div className="flex-1 flex overflow-hidden min-h-[380px]">
          {/* Left Tabs */}
          <div className="w-40 sm:w-48 bg-slate-50 dark:bg-slate-950/60 border-r border-slate-200/80 dark:border-slate-800/80 overflow-y-auto shrink-0 py-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full text-left px-4 py-3 text-xs font-bold transition flex items-center justify-between border-l-4 ${
                  activeTab === tab.id
                    ? 'border-brand-500 bg-white dark:bg-slate-900 text-brand-600 dark:text-brand-400 shadow-xs'
                    : 'border-transparent text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/50 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <span className="truncate">{tab.label}</span>
                {tab.count > 0 && (
                  <span className="w-4 h-4 rounded-full bg-brand-500 text-white text-[10px] flex items-center justify-center font-extrabold shrink-0">
                    {tab.count}
                  </span>
                )}
              </button>
            ))}
          </div>

          {/* Right Content Area */}
          <div className="flex-1 p-5 sm:p-6 overflow-y-auto space-y-4">
            {/* Sort By Tab */}
            {activeTab === 'sort' && (
              <div className="space-y-3">
                <h4 className="text-xs font-black uppercase tracking-wider text-slate-400">
                  Sort Restaurants
                </h4>
                <div className="space-y-2">
                  {sortOptions.map((opt) => (
                    <label
                      key={opt.id}
                      onClick={() => setDraftFilters((prev) => ({ ...prev, sortBy: opt.id }))}
                      className={`flex items-start justify-between p-3 rounded-2xl border cursor-pointer transition ${
                        draftFilters.sortBy === opt.id
                          ? 'border-brand-500 bg-brand-50/50 dark:bg-brand-950/30'
                          : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                      }`}
                    >
                      <div className="pr-4">
                        <div className="text-sm font-bold text-slate-900 dark:text-white">
                          {opt.label}
                        </div>
                        <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                          {opt.desc}
                        </div>
                      </div>
                      <div
                        className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 mt-0.5 ${
                          draftFilters.sortBy === opt.id
                            ? 'border-brand-500 bg-brand-500 text-white'
                            : 'border-slate-300 dark:border-slate-600'
                        }`}
                      >
                        {draftFilters.sortBy === opt.id && <Check className="w-3 h-3 stroke-[3]" />}
                      </div>
                    </label>
                  ))}
                </div>
              </div>
            )}

            {/* Delivery Time Tab */}
            {activeTab === 'delivery' && (
              <div className="space-y-3">
                <h4 className="text-xs font-black uppercase tracking-wider text-slate-400">
                  Delivery Speed
                </h4>
                <div className="grid grid-cols-1 gap-2.5">
                  <button
                    onClick={() =>
                      setDraftFilters((prev) => ({
                        ...prev,
                        fastDelivery: false,
                        deliveryTimeLimit: null,
                      }))
                    }
                    className={`flex items-center justify-between p-3.5 rounded-2xl border text-left transition ${
                      !draftFilters.deliveryTimeLimit && !draftFilters.fastDelivery
                        ? 'border-brand-500 bg-brand-50/50 dark:bg-brand-950/30 font-bold'
                        : 'border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    <div>
                      <div className="text-sm font-bold text-slate-900 dark:text-white">Any Delivery Time</div>
                      <div className="text-xs text-slate-500">Show all restaurants regardless of time</div>
                    </div>
                    {(!draftFilters.deliveryTimeLimit && !draftFilters.fastDelivery) && (
                      <Check className="w-4 h-4 text-brand-500" />
                    )}
                  </button>

                  <button
                    onClick={() =>
                      setDraftFilters((prev) => ({
                        ...prev,
                        fastDelivery: true,
                        deliveryTimeLimit: 30,
                      }))
                    }
                    className={`flex items-center justify-between p-3.5 rounded-2xl border text-left transition ${
                      draftFilters.deliveryTimeLimit === 30
                        ? 'border-brand-500 bg-brand-50/50 dark:bg-brand-950/30 font-bold'
                        : 'border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-xl bg-orange-100 dark:bg-orange-950/50 text-orange-600 dark:text-orange-400">
                        <Clock className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-sm font-bold text-slate-900 dark:text-white">Fast Delivery (&le; 30 mins)</div>
                        <div className="text-xs text-slate-500">Hot meals delivered in under 30 minutes</div>
                      </div>
                    </div>
                    {draftFilters.deliveryTimeLimit === 30 && <Check className="w-4 h-4 text-brand-500" />}
                  </button>

                  <button
                    onClick={() =>
                      setDraftFilters((prev) => ({
                        ...prev,
                        fastDelivery: true,
                        deliveryTimeLimit: 20,
                      }))
                    }
                    className={`flex items-center justify-between p-3.5 rounded-2xl border text-left transition ${
                      draftFilters.deliveryTimeLimit === 20
                        ? 'border-brand-500 bg-brand-50/50 dark:bg-brand-950/30 font-bold'
                        : 'border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-xl bg-amber-100 dark:bg-amber-950/50 text-amber-600 dark:text-amber-400">
                        <Sparkles className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-sm font-bold text-slate-900 dark:text-white">Express Delivery (&le; 20 mins)</div>
                        <div className="text-xs text-slate-500">Superfast kitchens in your immediate vicinity</div>
                      </div>
                    </div>
                    {draftFilters.deliveryTimeLimit === 20 && <Check className="w-4 h-4 text-brand-500" />}
                  </button>
                </div>
              </div>
            )}

            {/* Dietary Tab */}
            {activeTab === 'dietary' && (
              <div className="space-y-3">
                <h4 className="text-xs font-black uppercase tracking-wider text-slate-400">
                  Dietary Preference
                </h4>
                <div className="grid grid-cols-1 gap-3">
                  <button
                    onClick={() => setDraftFilters((prev) => ({ ...prev, vegOnly: false }))}
                    className={`flex items-center justify-between p-3.5 rounded-2xl border text-left transition ${
                      !draftFilters.vegOnly
                        ? 'border-brand-500 bg-brand-50/50 dark:bg-brand-950/30 font-bold'
                        : 'border-slate-200 dark:border-slate-800'
                    }`}
                  >
                    <div>
                      <div className="text-sm font-bold text-slate-900 dark:text-white">All Options (Veg & Non-Veg)</div>
                      <div className="text-xs text-slate-500">Show complete variety from all kitchens</div>
                    </div>
                    {!draftFilters.vegOnly && <Check className="w-4 h-4 text-brand-500" />}
                  </button>

                  <button
                    onClick={() => setDraftFilters((prev) => ({ ...prev, vegOnly: true }))}
                    className={`flex items-center justify-between p-3.5 rounded-2xl border text-left transition ${
                      draftFilters.vegOnly
                        ? 'border-emerald-500 bg-emerald-50/50 dark:bg-emerald-950/30 font-bold'
                        : 'border-slate-200 dark:border-slate-800'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <VegBadge isVeg={true} size="md" />
                      <div>
                        <div className="text-sm font-bold text-emerald-700 dark:text-emerald-400">Pure Veg Only</div>
                        <div className="text-xs text-slate-500">Exclusively vegetarian food kitchens</div>
                      </div>
                    </div>
                    {draftFilters.vegOnly && <Check className="w-4 h-4 text-emerald-500" />}
                  </button>
                </div>
              </div>
            )}

            {/* Ratings Tab */}
            {activeTab === 'ratings' && (
              <div className="space-y-3">
                <h4 className="text-xs font-black uppercase tracking-wider text-slate-400">
                  Customer Ratings
                </h4>
                <div className="grid grid-cols-1 gap-2.5">
                  {[
                    { threshold: 0, label: 'Any Rating', desc: 'All restaurants' },
                    { threshold: 4.0, label: 'Ratings 4.0+', desc: 'Popular & trusted spots' },
                    { threshold: 4.5, label: 'Ratings 4.5+ (Top Tier)', desc: 'Exceptional dining experiences' },
                  ].map((rate) => (
                    <button
                      key={rate.threshold}
                      onClick={() => setDraftFilters((prev) => ({ ...prev, ratingThreshold: rate.threshold }))}
                      className={`flex items-center justify-between p-3.5 rounded-2xl border text-left transition ${
                        draftFilters.ratingThreshold === rate.threshold
                          ? 'border-amber-500 bg-amber-50/50 dark:bg-amber-950/30 font-bold'
                          : 'border-slate-200 dark:border-slate-800'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        {rate.threshold > 0 ? (
                          <div className="p-2 rounded-xl bg-amber-100 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400">
                            <Star className="w-4 h-4 fill-amber-500 text-amber-500" />
                          </div>
                        ) : (
                          <div className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-500">
                            <Star className="w-4 h-4" />
                          </div>
                        )}
                        <div>
                          <div className="text-sm font-bold text-slate-900 dark:text-white">{rate.label}</div>
                          <div className="text-xs text-slate-500">{rate.desc}</div>
                        </div>
                      </div>
                      {draftFilters.ratingThreshold === rate.threshold && (
                        <Check className="w-4 h-4 text-amber-500" />
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Offers Tab */}
            {activeTab === 'offers' && (
              <div className="space-y-3">
                <h4 className="text-xs font-black uppercase tracking-wider text-slate-400">
                  Offers & Discounts
                </h4>
                <div className="grid grid-cols-1 gap-2.5">
                  <button
                    onClick={() =>
                      setDraftFilters((prev) => ({
                        ...prev,
                        offersOnly: false,
                        offerType: null,
                      }))
                    }
                    className={`flex items-center justify-between p-3.5 rounded-2xl border text-left transition ${
                      !draftFilters.offerType && !draftFilters.offersOnly
                        ? 'border-brand-500 bg-brand-50/50 dark:bg-brand-950/30 font-bold'
                        : 'border-slate-200 dark:border-slate-800'
                    }`}
                  >
                    <div>
                      <div className="text-sm font-bold text-slate-900 dark:text-white">All Restaurants</div>
                      <div className="text-xs text-slate-500">Include restaurants with or without active coupons</div>
                    </div>
                    {!draftFilters.offerType && !draftFilters.offersOnly && (
                      <Check className="w-4 h-4 text-brand-500" />
                    )}
                  </button>

                  <button
                    onClick={() =>
                      setDraftFilters((prev) => ({
                        ...prev,
                        offersOnly: true,
                        offerType: 'any',
                      }))
                    }
                    className={`flex items-center justify-between p-3.5 rounded-2xl border text-left transition ${
                      draftFilters.offerType === 'any'
                        ? 'border-rose-500 bg-rose-50/50 dark:bg-rose-950/30 font-bold'
                        : 'border-slate-200 dark:border-slate-800'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-xl bg-rose-100 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400">
                        <Percent className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-sm font-bold text-slate-900 dark:text-white">Restaurants with Offers</div>
                        <div className="text-xs text-slate-500">Discounts, promo coupons & cashbacks</div>
                      </div>
                    </div>
                    {draftFilters.offerType === 'any' && <Check className="w-4 h-4 text-rose-500" />}
                  </button>

                  <button
                    onClick={() =>
                      setDraftFilters((prev) => ({
                        ...prev,
                        offersOnly: true,
                        offerType: '50percent',
                      }))
                    }
                    className={`flex items-center justify-between p-3.5 rounded-2xl border text-left transition ${
                      draftFilters.offerType === '50percent'
                        ? 'border-rose-500 bg-rose-50/50 dark:bg-rose-950/30 font-bold'
                        : 'border-slate-200 dark:border-slate-800'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-xl bg-rose-100 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400">
                        <Sparkles className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-sm font-bold text-slate-900 dark:text-white">Flat 50%+ OFF Mega Deals</div>
                        <div className="text-xs text-slate-500">Maximum savings on hearty feasts</div>
                      </div>
                    </div>
                    {draftFilters.offerType === '50percent' && <Check className="w-4 h-4 text-rose-500" />}
                  </button>
                </div>
              </div>
            )}

            {/* Cost Tab */}
            {activeTab === 'cost' && (
              <div className="space-y-3">
                <h4 className="text-xs font-black uppercase tracking-wider text-slate-400">
                  Cost for Two
                </h4>
                <div className="grid grid-cols-1 gap-2.5">
                  {[
                    { id: null, label: 'Any Cost', desc: 'All budget levels' },
                    { id: 'low', label: 'Under ₹250', desc: 'Pocket-friendly snacks & quick meals' },
                    { id: 'mid', label: '₹250 - ₹450', desc: 'Standard popular dining options' },
                    { id: 'high', label: 'Above ₹450', desc: 'Premium gourmet and luxury dining' },
                  ].map((cost) => (
                    <button
                      key={String(cost.id)}
                      onClick={() => setDraftFilters((prev) => ({ ...prev, costRange: cost.id }))}
                      className={`flex items-center justify-between p-3.5 rounded-2xl border text-left transition ${
                        draftFilters.costRange === cost.id
                          ? 'border-brand-500 bg-brand-50/50 dark:bg-brand-950/30 font-bold'
                          : 'border-slate-200 dark:border-slate-800'
                      }`}
                    >
                      <div>
                        <div className="text-sm font-bold text-slate-900 dark:text-white">{cost.label}</div>
                        <div className="text-xs text-slate-500">{cost.desc}</div>
                      </div>
                      {draftFilters.costRange === cost.id && <Check className="w-4 h-4 text-brand-500" />}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Cuisines Tab */}
            {activeTab === 'cuisines' && (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-black uppercase tracking-wider text-slate-400">
                    Filter By Cuisines
                  </h4>
                  {draftFilters.selectedCuisines.length > 0 && (
                    <button
                      onClick={() => setDraftFilters((prev) => ({ ...prev, selectedCuisines: [] }))}
                      className="text-xs text-rose-500 font-bold hover:underline"
                    >
                      Clear Selection
                    </button>
                  )}
                </div>
                <div className="flex flex-wrap gap-2 pt-1">
                  {allCuisines.map((cuisine) => {
                    const isSelected = draftFilters.selectedCuisines.includes(cuisine);
                    return (
                      <button
                        key={cuisine}
                        onClick={() => {
                          setDraftFilters((prev) => {
                            const exists = prev.selectedCuisines.includes(cuisine);
                            return {
                              ...prev,
                              selectedCuisines: exists
                                ? prev.selectedCuisines.filter((c) => c !== cuisine)
                                : [...prev.selectedCuisines, cuisine],
                            };
                          });
                        }}
                        className={`px-3.5 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
                          isSelected
                            ? 'bg-brand-500 text-white shadow-xs shadow-brand-500/30 scale-102'
                            : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                        }`}
                      >
                        <span>{cuisine}</span>
                        {isSelected && <Check className="w-3.5 h-3.5" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="px-6 py-4 border-t border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 flex items-center justify-between">
          <button
            onClick={handleClearAll}
            className="flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-rose-500 transition px-3 py-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Clear All</span>
          </button>

          <div className="flex items-center gap-3">
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
            >
              Cancel
            </button>
            <button
              onClick={handleApply}
              className="px-6 py-2.5 rounded-xl bg-brand-500 hover:bg-brand-600 text-white text-xs font-extrabold shadow-md shadow-brand-500/25 transition active:scale-95 flex items-center gap-2"
            >
              <span>Apply Filters</span>
              <span className="px-1.5 py-0.5 rounded-md bg-white/20 text-[11px] font-black">
                {liveMatchCount}
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
