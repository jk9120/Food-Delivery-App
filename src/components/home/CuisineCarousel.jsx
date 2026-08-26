import React, { useState } from 'react';
import { CUISINES } from '../../data/mockData';
import { CuisineOrderModal } from './CuisineOrderModal';
import { Sparkles, ShoppingBag } from 'lucide-react';

export const CuisineCarousel = ({ selectedCuisine, onSelectCuisine }) => {
  const [activeCuisineModal, setActiveCuisineModal] = useState(null);
  const [isHovered, setIsHovered] = useState(false);

  // Duplicate cuisines array for seamless continuous infinite marquee
  const carouselItems = [...CUISINES, ...CUISINES];

  const handleCuisineClick = (cuisine) => {
    onSelectCuisine(cuisine.name);
    setActiveCuisineModal(cuisine);
  };

  return (
    <section className="mb-10">
      {/* Title & Filter Reset */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <span>What's on your mind?</span>
            <Sparkles className="w-5 h-5 text-amber-500" />
          </h3>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            Auto-sliding delicacies • Tap any dish to order directly
          </p>
        </div>

        {/* Reset Filter Button if active */}
        {selectedCuisine && (
          <button
            onClick={() => onSelectCuisine(null)}
            className="px-3 py-1.5 rounded-xl text-xs font-bold bg-brand-50 text-brand-600 dark:bg-brand-950/40 dark:text-brand-400 hover:bg-brand-100 transition border border-brand-500/20 shadow-xs"
          >
            Reset Filter
          </button>
        )}
      </div>

      {/* Horizontal Continuous Sliding Carousel */}
      <div
        className="relative overflow-hidden py-2"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onTouchStart={() => setIsHovered(true)}
        onTouchEnd={() => setIsHovered(false)}
      >
        {/* Soft edge gradient fades for ultra-premium look */}
        <div className="absolute left-0 top-0 bottom-0 w-8 sm:w-12 bg-gradient-to-r from-gray-50 dark:from-slate-950 to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-8 sm:w-12 bg-gradient-to-l from-gray-50 dark:from-slate-950 to-transparent z-10 pointer-events-none" />

        <div
          className={`animate-marquee-slow flex items-center gap-4 sm:gap-6 ${
            isHovered ? 'is-paused' : ''
          }`}
        >
          {carouselItems.map((cuisine, idx) => {
            const isSelected = selectedCuisine === cuisine.name;
            return (
              <button
                key={`${cuisine.id}-${idx}`}
                onClick={() => handleCuisineClick(cuisine)}
                className="flex flex-col items-center gap-2 group shrink-0 transition-transform active:scale-95 relative cursor-pointer"
                title={`Click to order ${cuisine.name}`}
              >
                <div
                  className={`w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden relative transition-all duration-300 ${
                    isSelected
                      ? 'ring-4 ring-brand-500 ring-offset-2 dark:ring-offset-slate-900 shadow-lg shadow-brand-500/25 scale-105'
                      : 'border border-slate-200 dark:border-slate-700 group-hover:border-brand-500 group-hover:shadow-lg'
                  }`}
                >
                  <img
                    src={cuisine.image}
                    alt={cuisine.name}
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=300&auto=format&fit=crop&q=80";
                    }}
                    className="w-full h-full object-cover group-hover:scale-115 transition-transform duration-500"
                    loading="lazy"
                  />
                  
                  {/* Overlay with Quick Order Badge on hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-end justify-center pb-2">
                    <span className="text-[9px] font-black text-white bg-brand-500 px-1.5 py-0.5 rounded-full shadow-sm flex items-center gap-0.5 scale-90 sm:scale-100">
                      <ShoppingBag className="w-2.5 h-2.5" /> Order
                    </span>
                  </div>
                </div>

                <span
                  className={`text-xs font-bold text-center transition-colors max-w-[80px] sm:max-w-[96px] truncate ${
                    isSelected
                      ? 'text-brand-500 font-extrabold'
                      : 'text-slate-700 dark:text-slate-300 group-hover:text-brand-500'
                  }`}
                >
                  {cuisine.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Cuisine Quick Order Dishes Modal */}
      {activeCuisineModal && (
        <CuisineOrderModal
          cuisine={activeCuisineModal}
          isOpen={!!activeCuisineModal}
          onClose={() => setActiveCuisineModal(null)}
          onExploreRestaurants={(cuisineName) => {
            onSelectCuisine(cuisineName);
          }}
        />
      )}
    </section>
  );
};

