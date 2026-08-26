import React, { useState, useMemo } from 'react';
import { RESTAURANTS, TESTIMONIALS } from '../data/mockData';
import { HeroBanner } from '../components/home/HeroBanner';
import { CuisineCarousel } from '../components/home/CuisineCarousel';
import { TopBrands } from '../components/home/TopBrands';
import { FilterBar } from '../components/home/FilterBar';
import { RestaurantCard } from '../components/home/RestaurantCard';
import { Utensils, Star, ShieldCheck, Zap, Smartphone, Sparkles } from 'lucide-react';
import { FeatureModal } from '../components/layout/FeatureModal';

export const HomePage = () => {
  const [selectedCuisine, setSelectedCuisine] = useState(null);
  const [vegOnly, setVegOnly] = useState(false);
  const [fastDelivery, setFastDelivery] = useState(false);
  const [deliveryTimeLimit, setDeliveryTimeLimit] = useState(null);
  const [ratingFilter, setRatingFilter] = useState(false);
  const [ratingThreshold, setRatingThreshold] = useState(0);
  const [offersOnly, setOffersOnly] = useState(false);
  const [offerType, setOfferType] = useState(null);
  const [costRange, setCostRange] = useState(null);
  const [sortBy, setSortBy] = useState('relevance');
  const [activeFeature, setActiveFeature] = useState(null);

  const resetAllFilters = () => {
    setSelectedCuisine(null);
    setVegOnly(false);
    setFastDelivery(false);
    setDeliveryTimeLimit(null);
    setRatingFilter(false);
    setRatingThreshold(0);
    setOffersOnly(false);
    setOfferType(null);
    setCostRange(null);
    setSortBy('relevance');
  };

  const activeFiltersCount =
    (vegOnly ? 1 : 0) +
    (fastDelivery || deliveryTimeLimit ? 1 : 0) +
    (ratingFilter || ratingThreshold > 0 ? 1 : 0) +
    (offersOnly || offerType ? 1 : 0) +
    (costRange ? 1 : 0) +
    (selectedCuisine ? 1 : 0) +
    (sortBy !== 'relevance' ? 1 : 0);

  // Filter & Sort Restaurants
  const filteredRestaurants = useMemo(() => {
    return RESTAURANTS.filter((r) => {
      // Cuisine filter
      if (selectedCuisine && !r.cuisines.some((c) => c.toLowerCase().includes(selectedCuisine.toLowerCase()))) {
        return false;
      }
      // Veg only
      if (vegOnly && !r.isVeg) {
        return false;
      }
      // Fast delivery (<= 30m)
      if (deliveryTimeLimit) {
        const maxTime = parseInt(r.deliveryTime.split('-')[1] || r.deliveryTime, 10);
        if (maxTime > deliveryTimeLimit) return false;
      } else if (fastDelivery) {
        const maxTime = parseInt(r.deliveryTime.split('-')[1] || r.deliveryTime, 10);
        if (maxTime > 30) return false;
      }
      // Rating threshold
      const minRating = ratingThreshold > 0 ? ratingThreshold : (ratingFilter ? 4.0 : 0);
      if (minRating > 0 && r.rating < minRating) {
        return false;
      }
      // Offers
      if (offerType === '50percent') {
        if (!r.discount || !r.discount.includes('50%')) return false;
      } else if (offersOnly || offerType === 'any') {
        if (!r.discount) return false;
      }
      // Cost range
      if (costRange) {
        const cost = parseInt(r.costForTwo.replace(/\D/g, ''), 10);
        if (costRange === 'low' && cost > 250) return false;
        if (costRange === 'mid' && (cost <= 250 || cost > 450)) return false;
        if (costRange === 'high' && cost <= 450) return false;
      }
      return true;
    }).sort((a, b) => {
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'deliveryTime') {
        const timeA = parseInt(a.deliveryTime.split('-')[0], 10);
        const timeB = parseInt(b.deliveryTime.split('-')[0], 10);
        return timeA - timeB;
      }
      if (sortBy === 'costLow') {
        const costA = parseInt(a.costForTwo.replace(/\D/g, ''), 10);
        const costB = parseInt(b.costForTwo.replace(/\D/g, ''), 10);
        return costA - costB;
      }
      if (sortBy === 'costHigh') {
        const costA = parseInt(a.costForTwo.replace(/\D/g, ''), 10);
        const costB = parseInt(b.costForTwo.replace(/\D/g, ''), 10);
        return costB - costA;
      }
      return 0;
    });
  }, [selectedCuisine, vegOnly, fastDelivery, deliveryTimeLimit, ratingFilter, ratingThreshold, offersOnly, offerType, costRange, sortBy]);

  const handleTitleClick = () => {
    const el = document.getElementById('restaurant-list-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
      {/* Promotional Hero Carousel */}
      <HeroBanner />

      {/* Cuisines Categories */}
      <CuisineCarousel
        selectedCuisine={selectedCuisine}
        onSelectCuisine={setSelectedCuisine}
      />

      {/* Top Restaurant Chains */}
      <TopBrands />

      {/* Restaurant Section Title - Interactive Header */}
      <div id="restaurant-list-section" className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
        <div
          onClick={handleTitleClick}
          className="cursor-pointer group flex flex-col"
          title="Click to scroll to restaurants"
        >
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2 group-hover:text-brand-500 transition-colors">
            <span>Restaurants with Online Food Delivery</span>
            <Utensils className="w-5 h-5 text-brand-500 transition-transform group-hover:rotate-12" />
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            {selectedCuisine
              ? `Showing best ${selectedCuisine} places delivering right now`
              : "Handcrafted cuisines from top-rated restaurants near you"}
          </p>
        </div>

        {/* Counter & Clear Badges */}
        <div className="flex items-center gap-2 self-start sm:self-auto">
          <span className="text-xs font-black px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
            {filteredRestaurants.length} {filteredRestaurants.length === 1 ? 'kitchen' : 'kitchens'}
          </span>

          {activeFiltersCount > 0 && (
            <button
              onClick={resetAllFilters}
              className="text-xs font-bold text-brand-600 hover:text-brand-700 dark:text-brand-400 px-3 py-1 rounded-full bg-brand-50 hover:bg-brand-100 dark:bg-brand-950/40 border border-brand-500/20 transition flex items-center gap-1 active:scale-95 cursor-pointer shadow-xs"
              title="Reset all filters"
            >
              <span>Reset filters</span>
              <span className="w-4 h-4 rounded-full bg-brand-500 text-white text-[10px] flex items-center justify-center font-black">
                {activeFiltersCount}
              </span>
            </button>
          )}
        </div>
      </div>

      {/* Sticky Filter Bar */}
      <FilterBar
        vegOnly={vegOnly}
        setVegOnly={setVegOnly}
        fastDelivery={fastDelivery}
        setFastDelivery={setFastDelivery}
        ratingFilter={ratingFilter}
        setRatingFilter={setRatingFilter}
        ratingThreshold={ratingThreshold}
        setRatingThreshold={setRatingThreshold}
        offersOnly={offersOnly}
        setOffersOnly={setOffersOnly}
        offerType={offerType}
        setOfferType={setOfferType}
        costRange={costRange}
        setCostRange={setCostRange}
        selectedCuisine={selectedCuisine}
        setSelectedCuisine={setSelectedCuisine}
        sortBy={sortBy}
        setSortBy={setSortBy}
        totalResultsCount={filteredRestaurants.length}
        onResetAll={resetAllFilters}
      />

      {/* Restaurant Grid */}
      {filteredRestaurants.length === 0 ? (
        <div className="text-center py-16 px-4 rounded-3xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          <div className="w-20 h-20 mx-auto rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-4xl mb-3">
            🔍
          </div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1">
            No restaurants matched your filters
          </h3>
          <p className="text-xs sm:text-sm text-slate-500 max-w-sm mx-auto mb-5">
            Try clearing some filters or changing your search criteria to explore more kitchens.
          </p>
          <button
            onClick={resetAllFilters}
            className="px-5 py-2.5 rounded-xl bg-brand-500 text-white font-bold text-xs shadow-md shadow-brand-500/25 hover:bg-brand-600 transition cursor-pointer active:scale-95"
          >
            Reset All Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6 mb-16">
          {filteredRestaurants.map((restaurant) => (
            <RestaurantCard key={restaurant.id} restaurant={restaurant} />
          ))}
        </div>
      )}

      {/* Why Choose JGNBite Banner */}
      <section className="my-16 rounded-3xl p-6 sm:p-10 bg-gradient-to-br from-slate-900 via-slate-900 to-brand-950 text-white relative overflow-hidden shadow-xl border border-slate-800">
        <div className="max-w-2xl relative z-10 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-500/20 text-brand-400 text-xs font-black uppercase tracking-wider border border-brand-500/30">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Why JGNBite?</span>
          </div>

          <h3 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
            Craving your favorite meal? We deliver happiness in 25 minutes.
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
            <div
              role="button"
              tabIndex={0}
              onClick={() => setActiveFeature('lightning')}
              onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && setActiveFeature('lightning')}
              className="p-4 rounded-2xl bg-white/5 hover:bg-white/10 backdrop-blur-md border border-white/10 hover:border-amber-400/50 transition-all duration-300 cursor-pointer group hover:-translate-y-1 hover:shadow-lg active:scale-95 text-left"
              title="Click to view Superfast Delivery details"
            >
              <div className="flex items-center justify-between mb-2">
                <Zap className="w-6 h-6 text-amber-400 group-hover:scale-110 transition-transform" />
                <span className="text-[10px] font-bold text-amber-400/80 group-hover:text-amber-400">View Guarantee →</span>
              </div>
              <h5 className="font-bold text-sm text-white group-hover:text-amber-400 transition-colors">Superfast Delivery</h5>
              <p className="text-xs text-slate-400 mt-1">Smart rider matching algorithm ensures fastest hot delivery.</p>
            </div>

            <div
              role="button"
              tabIndex={0}
              onClick={() => setActiveFeature('hygienic')}
              onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && setActiveFeature('hygienic')}
              className="p-4 rounded-2xl bg-white/5 hover:bg-white/10 backdrop-blur-md border border-white/10 hover:border-emerald-400/50 transition-all duration-300 cursor-pointer group hover:-translate-y-1 hover:shadow-lg active:scale-95 text-left"
              title="Click to view Safe & Hygienic details"
            >
              <div className="flex items-center justify-between mb-2">
                <ShieldCheck className="w-6 h-6 text-emerald-400 group-hover:scale-110 transition-transform" />
                <span className="text-[10px] font-bold text-emerald-400/80 group-hover:text-emerald-400">View Guarantee →</span>
              </div>
              <h5 className="font-bold text-sm text-white group-hover:text-emerald-400 transition-colors">Safe & Hygienic</h5>
              <p className="text-xs text-slate-400 mt-1">100% sanitized restaurant packaging & contactless drop.</p>
            </div>

            <div
              role="button"
              tabIndex={0}
              onClick={() => setActiveFeature('gps')}
              onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && setActiveFeature('gps')}
              className="p-4 rounded-2xl bg-white/5 hover:bg-white/10 backdrop-blur-md border border-white/10 hover:border-purple-400/50 transition-all duration-300 cursor-pointer group hover:-translate-y-1 hover:shadow-lg active:scale-95 text-left"
              title="Click to view Live GPS Tracking details"
            >
              <div className="flex items-center justify-between mb-2">
                <Smartphone className="w-6 h-6 text-brand-400 group-hover:scale-110 transition-transform" />
                <span className="text-[10px] font-bold text-brand-400/80 group-hover:text-brand-400">View Guarantee →</span>
              </div>
              <h5 className="font-bold text-sm text-white group-hover:text-brand-400 transition-colors">Live GPS Tracking</h5>
              <p className="text-xs text-slate-400 mt-1">Watch your meal navigate from the kitchen directly to your doorstep.</p>
            </div>
          </div>
        </div>

        {/* Feature Modal */}
        <FeatureModal
          activeFeature={activeFeature}
          onClose={() => setActiveFeature(null)}
          onSelectFeature={(id) => setActiveFeature(id)}
        />
      </section>

      {/* Customer Testimonials */}
      <section className="mb-14">
        <div className="text-center max-w-xl mx-auto mb-8">
          <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
            Loved by Over 500,000+ Foodies
          </h3>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            See what satisfied customers have to say about their JGNBite experience
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.id}
              className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs hover:shadow-md transition space-y-3 flex flex-col justify-between"
            >
              <div className="flex items-center gap-1 text-amber-400">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400" />
                ))}
              </div>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 italic leading-relaxed">
                "{t.review}"
              </p>
              <div className="flex items-center gap-3 pt-2 border-t border-slate-100 dark:border-slate-800">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-10 h-10 rounded-full object-cover shadow-sm"
                />
                <div>
                  <h5 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                    {t.name}
                  </h5>
                  <p className="text-[11px] text-slate-400">{t.role} • {t.city}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
