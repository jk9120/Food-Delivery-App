import React, { useState } from 'react';
import { SlidersHorizontal, ChevronDown, Check, X, Clock, Star, Percent, Sparkles, RotateCcw } from 'lucide-react';
import { VegBadge } from '../common/VegBadge';
import { FilterModal } from './FilterModal';

export const FilterBar = ({
  vegOnly,
  setVegOnly,
  fastDelivery,
  setFastDelivery,
  ratingFilter,
  setRatingFilter,
  ratingThreshold = 0,
  setRatingThreshold,
  offersOnly,
  setOffersOnly,
  offerType,
  setOfferType,
  costRange,
  setCostRange,
  selectedCuisine,
  setSelectedCuisine,
  sortBy,
  setSortBy,
  totalResultsCount,
  onResetAll,
}) => {
  const [isSortOpen, setIsSortOpen] = useState(false);
  const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);

  const sortOptions = [
    { id: 'relevance', label: 'Relevance', fullLabel: 'Relevance (Default)' },
    { id: 'rating', label: 'Rating: High to Low', fullLabel: 'Rating: High to Low' },
    { id: 'deliveryTime', label: 'Delivery Time', fullLabel: 'Delivery Time: Fastest' },
    { id: 'costLow', label: 'Cost: Low to High', fullLabel: 'Cost: Low to High' },
    { id: 'costHigh', label: 'Cost: High to Low', fullLabel: 'Cost: High to Low' },
  ];

  const currentSortLabel = sortOptions.find((o) => o.id === sortBy)?.label || 'Relevance';

  const activeFiltersCount =
    (vegOnly ? 1 : 0) +
    (fastDelivery ? 1 : 0) +
    (ratingFilter || ratingThreshold > 0 ? 1 : 0) +
    (offersOnly || offerType ? 1 : 0) +
    (costRange ? 1 : 0) +
    (selectedCuisine ? 1 : 0) +
    (sortBy !== 'relevance' ? 1 : 0);

  const handleClearAll = () => {
    if (onResetAll) {
      onResetAll();
    } else {
      setVegOnly(false);
      setFastDelivery(false);
      setRatingFilter(false);
      if (setRatingThreshold) setRatingThreshold(0);
      setOffersOnly(false);
      if (setOfferType) setOfferType(null);
      if (setCostRange) setCostRange(null);
      if (setSelectedCuisine) setSelectedCuisine(null);
      setSortBy('relevance');
    }
  };

  const handleApplyModalFilters = (filters) => {
    if (filters.sortBy) setSortBy(filters.sortBy);
    setVegOnly(filters.vegOnly);
    setFastDelivery(filters.fastDelivery);
    setRatingFilter(filters.ratingFilter);
    if (setRatingThreshold) setRatingThreshold(filters.ratingThreshold || 0);
    setOffersOnly(filters.offersOnly);
    if (setOfferType) setOfferType(filters.offerType || null);
    if (setCostRange) setCostRange(filters.costRange || null);
    if (setSelectedCuisine) setSelectedCuisine(filters.selectedCuisine || null);
  };

  return (
    <>
      <div className="sticky top-16 md:top-20 z-30 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md py-3 border-y border-slate-200/80 dark:border-slate-800/80 -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8 mb-6 shadow-xs">
        <div className="flex items-center justify-between gap-3">
          {/* Left Scrollable Filter Chips */}
          <div className="flex items-center gap-2 sm:gap-2.5 overflow-x-auto no-scrollbar py-0.5 flex-1 min-w-0 pr-2">
            {/* Main "Filters" Button with Modal Trigger */}
            <button
              id="filters-modal-trigger"
              onClick={() => setIsFilterModalOpen(true)}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl border text-xs font-extrabold transition-all duration-200 shrink-0 cursor-pointer shadow-xs active:scale-95 ${
                activeFiltersCount > 0
                  ? 'bg-brand-50 dark:bg-brand-950/50 border-brand-500 text-brand-600 dark:text-brand-400 hover:bg-brand-100 dark:hover:bg-brand-900/50'
                  : 'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-brand-500 hover:text-brand-500'
              }`}
              title="Open all filters (Sort, Dietary, Delivery, Rating, Offers, Cost)"
            >
              <SlidersHorizontal className="w-3.5 h-3.5 text-brand-500" />
              <span>Filters</span>
              {activeFiltersCount > 0 && (
                <span className="w-4 h-4 rounded-full bg-brand-500 text-white text-[10px] flex items-center justify-center font-black">
                  {activeFiltersCount}
                </span>
              )}
            </button>

            {/* Pure Veg Toggle */}
            <button
              id="filter-pure-veg"
              onClick={() => setVegOnly(!vegOnly)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-bold transition-all duration-200 shrink-0 cursor-pointer shadow-xs active:scale-95 ${
                vegOnly
                  ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-500 text-emerald-700 dark:text-emerald-300 ring-2 ring-emerald-500/20'
                  : 'bg-slate-50 dark:bg-slate-800/70 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-emerald-500/60'
              }`}
              title={vegOnly ? "Click to disable Pure Veg filter" : "Filter by Pure Veg restaurants only"}
            >
              <VegBadge isVeg={true} size="sm" />
              <span>Pure Veg</span>
              {vegOnly && (
                <span className="p-0.5 rounded-full bg-emerald-200 dark:bg-emerald-800 text-emerald-800 dark:text-emerald-200">
                  <X className="w-2.5 h-2.5" />
                </span>
              )}
            </button>

            {/* Fast Delivery (< 30m) Toggle */}
            <button
              id="filter-fast-delivery"
              onClick={() => setFastDelivery(!fastDelivery)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-bold transition-all duration-200 shrink-0 cursor-pointer shadow-xs active:scale-95 ${
                fastDelivery
                  ? 'bg-orange-50 dark:bg-orange-950/50 border-orange-500 text-orange-700 dark:text-orange-300 ring-2 ring-orange-500/20'
                  : 'bg-slate-50 dark:bg-slate-800/70 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-orange-500/60'
              }`}
              title={fastDelivery ? "Click to disable Fast Delivery filter" : "Filter by Fast Delivery (under 30 mins)"}
            >
              <Clock className={`w-3.5 h-3.5 ${fastDelivery ? 'text-orange-600' : 'text-orange-500'}`} />
              <span>Fast Delivery (&le;30m)</span>
              {fastDelivery && (
                <span className="p-0.5 rounded-full bg-orange-200 dark:bg-orange-800 text-orange-800 dark:text-orange-200">
                  <X className="w-2.5 h-2.5" />
                </span>
              )}
            </button>

            {/* Ratings 4.0+ Toggle */}
            <button
              id="filter-ratings"
              onClick={() => {
                const nextVal = !ratingFilter;
                setRatingFilter(nextVal);
                if (setRatingThreshold) setRatingThreshold(nextVal ? 4.0 : 0);
              }}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-bold transition-all duration-200 shrink-0 cursor-pointer shadow-xs active:scale-95 ${
                ratingFilter || ratingThreshold > 0
                  ? 'bg-amber-50 dark:bg-amber-950/50 border-amber-500 text-amber-700 dark:text-amber-300 ring-2 ring-amber-500/20'
                  : 'bg-slate-50 dark:bg-slate-800/70 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-amber-500/60'
              }`}
              title={ratingFilter ? "Click to disable Rating filter" : "Filter by restaurants rated 4.0 and above"}
            >
              <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
              <span>Ratings 4.0+</span>
              {(ratingFilter || ratingThreshold > 0) && (
                <span className="p-0.5 rounded-full bg-amber-200 dark:bg-amber-800 text-amber-800 dark:text-amber-200">
                  <X className="w-2.5 h-2.5" />
                </span>
              )}
            </button>

            {/* Great Offers Toggle */}
            <button
              id="filter-offers"
              onClick={() => {
                const nextVal = !offersOnly;
                setOffersOnly(nextVal);
                if (setOfferType) setOfferType(nextVal ? 'any' : null);
              }}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-bold transition-all duration-200 shrink-0 cursor-pointer shadow-xs active:scale-95 ${
                offersOnly || offerType
                  ? 'bg-rose-50 dark:bg-rose-950/50 border-rose-500 text-rose-700 dark:text-rose-300 ring-2 ring-rose-500/20'
                  : 'bg-slate-50 dark:bg-slate-800/70 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-rose-500/60'
              }`}
              title={offersOnly ? "Click to disable Offers filter" : "Filter by restaurants with active discounts"}
            >
              <Percent className="w-3.5 h-3.5 text-rose-500" />
              <span>Offers</span>
              {(offersOnly || offerType) && (
                <span className="p-0.5 rounded-full bg-rose-200 dark:bg-rose-800 text-rose-800 dark:text-rose-200">
                  <X className="w-2.5 h-2.5" />
                </span>
              )}
            </button>

            {/* Active Selected Cuisine Chip if any */}
            {selectedCuisine && (
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border bg-brand-50 dark:bg-brand-950/50 border-brand-500 text-brand-700 dark:text-brand-300 text-xs font-bold shrink-0">
                <Sparkles className="w-3 h-3 text-brand-500" />
                <span>{selectedCuisine}</span>
                <button
                  onClick={() => setSelectedCuisine && setSelectedCuisine(null)}
                  className="p-0.5 rounded-full bg-brand-200 dark:bg-brand-800 text-brand-800 dark:text-brand-200 hover:bg-brand-300 transition"
                  aria-label="Remove cuisine filter"
                >
                  <X className="w-2.5 h-2.5" />
                </button>
              </div>
            )}

            {/* Active Cost Range Pill if any */}
            {costRange && (
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border bg-purple-50 dark:bg-purple-950/50 border-purple-500 text-purple-700 dark:text-purple-300 text-xs font-bold shrink-0">
                <span>
                  {costRange === 'low' ? '< ₹250' : costRange === 'mid' ? '₹250-₹450' : '> ₹450'}
                </span>
                <button
                  onClick={() => setCostRange && setCostRange(null)}
                  className="p-0.5 rounded-full bg-purple-200 dark:bg-purple-800 text-purple-800 dark:text-purple-200 hover:bg-purple-300 transition"
                  aria-label="Remove cost filter"
                >
                  <X className="w-2.5 h-2.5" />
                </button>
              </div>
            )}

            {/* Reset All Filters Button */}
            {activeFiltersCount > 0 && (
              <button
                onClick={handleClearAll}
                className="flex items-center gap-1 text-xs text-rose-500 hover:text-rose-600 font-bold px-2 py-1 transition shrink-0 hover:bg-rose-50 dark:hover:bg-rose-950/30 rounded-lg"
                title="Clear all applied filters"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Reset</span>
              </button>
            )}
          </div>

          {/* Right Sort By Dropdown (isolated from overflow-x-auto to prevent clipping) */}
          <div className="relative shrink-0 z-40">
            <button
              id="sort-by-trigger"
              onClick={() => setIsSortOpen(!isSortOpen)}
              className="flex items-center gap-2 px-3 sm:px-3.5 py-1.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-800 dark:text-slate-200 hover:border-brand-500 transition shadow-xs cursor-pointer active:scale-95"
              aria-expanded={isSortOpen}
              aria-haspopup="true"
            >
              <span className="text-slate-400 font-medium hidden sm:inline">Sort by:</span>
              <span className="text-brand-600 dark:text-brand-400 truncate max-w-[110px] sm:max-w-none">
                {currentSortLabel}
              </span>
              <ChevronDown
                className={`w-3.5 h-3.5 text-slate-400 transition-transform duration-200 ${
                  isSortOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {/* Dropdown Menu */}
            {isSortOpen && (
              <>
                <div
                  className="fixed inset-0 z-40"
                  onClick={() => setIsSortOpen(false)}
                />
                <div className="absolute right-0 mt-2 w-60 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl py-2 z-50 animate-in fade-in zoom-in-95 duration-100">
                  <div className="px-3.5 py-1.5 text-[10px] font-black uppercase tracking-wider text-slate-400 flex items-center justify-between">
                    <span>Sort Restaurants</span>
                    {sortBy !== 'relevance' && (
                      <button
                        onClick={() => {
                          setSortBy('relevance');
                          setIsSortOpen(false);
                        }}
                        className="text-brand-500 hover:underline capitalize font-bold"
                      >
                        Reset
                      </button>
                    )}
                  </div>
                  {sortOptions.map((opt) => (
                    <button
                      key={opt.id}
                      onClick={() => {
                        setSortBy(opt.id);
                        setIsSortOpen(false);
                      }}
                      className={`w-full flex items-center justify-between px-3.5 py-2.5 text-xs font-semibold transition text-left cursor-pointer ${
                        sortBy === opt.id
                          ? 'bg-brand-50 dark:bg-brand-950/50 text-brand-600 dark:text-brand-400 font-bold'
                          : 'text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                      }`}
                    >
                      <span>{opt.fullLabel}</span>
                      {sortBy === opt.id && <Check className="w-3.5 h-3.5 text-brand-500" />}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Comprehensive Filter Modal */}
      <FilterModal
        isOpen={isFilterModalOpen}
        onClose={() => setIsFilterModalOpen(false)}
        initialFilters={{
          sortBy,
          vegOnly,
          fastDelivery,
          ratingFilter,
          ratingThreshold,
          offersOnly,
          offerType,
          costRange,
          selectedCuisine,
        }}
        onApplyFilters={handleApplyModalFilters}
        totalResultsCount={totalResultsCount}
      />
    </>
  );
};
