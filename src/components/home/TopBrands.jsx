import React from 'react';
import { useNavigate } from 'react-router-dom';
import { TOP_BRANDS } from '../../data/mockData';
import { Flame, Clock, Tag } from 'lucide-react';

export const TopBrands = () => {
  const navigate = useNavigate();

  return (
    <section className="mb-10">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <span>Top Restaurant Chains</span>
            <Flame className="w-5 h-5 text-rose-500" />
          </h3>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            Most ordered brands in your city with lightning speed delivery
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3 sm:gap-4">
        {TOP_BRANDS.map((brand) => (
          <div
            key={brand.id}
            onClick={() => navigate('/search?q=' + encodeURIComponent(brand.name))}
            className="p-3 sm:p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs hover:shadow-lg hover:border-brand-500/50 dark:hover:border-brand-500/50 cursor-pointer transition-all duration-200 group flex flex-col items-center text-center"
          >
            {/* Logo */}
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden bg-slate-100 dark:bg-slate-800 mb-3 relative group-hover:scale-105 transition-transform">
              <img
                src={brand.logo}
                alt={brand.name}
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>

            {/* Name */}
            <h5 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white truncate w-full group-hover:text-brand-500 transition-colors">
              {brand.name}
            </h5>

            {/* Delivery Time */}
            <div className="flex items-center gap-1 text-[11px] font-semibold text-slate-500 dark:text-slate-400 mt-1">
              <Clock className="w-3 h-3 text-slate-400" />
              <span>{brand.deliveryTime}</span>
            </div>

            {/* Discount Tag */}
            {brand.discount && (
              <span className="mt-2 text-[10px] font-black px-2 py-0.5 rounded-full bg-brand-50 dark:bg-brand-950/60 text-brand-600 dark:text-brand-400 border border-brand-200 dark:border-brand-900/50">
                {brand.discount}
              </span>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};
