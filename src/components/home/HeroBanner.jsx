import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { PROMO_BANNERS } from '../../data/mockData';
import { Sparkles, ArrowRight, ChevronLeft, ChevronRight, Copy } from 'lucide-react';
import { useToast } from '../../context/ToastContext';

export const HeroBanner = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const navigate = useNavigate();
  const { showToast } = useToast();

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % PROMO_BANNERS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const banner = PROMO_BANNERS[currentIndex];

  const handleCopyCode = (code, e) => {
    e.stopPropagation();
    if (navigator.clipboard) {
      navigator.clipboard.writeText(code);
      showToast(`Promo code "${code}" copied! 🎉`, "success");
    }
  };

  return (
    <div className="relative rounded-3xl overflow-hidden shadow-xl mb-10 group">
      {/* Background Gradient & Pattern */}
      <div
        className={`w-full min-h-[220px] sm:min-h-[260px] md:min-h-[300px] bg-gradient-to-r ${banner.bgGradient} p-6 sm:p-10 flex flex-col justify-between relative overflow-hidden transition-all duration-700`}
      >
        {/* Decorative Circles */}
        <div className="absolute -right-16 -top-16 w-64 h-64 rounded-full bg-white/10 blur-2xl pointer-events-none" />
        <div className="absolute right-1/3 -bottom-16 w-48 h-48 rounded-full bg-black/10 blur-xl pointer-events-none" />

        {/* Content Box */}
        <div className="max-w-xl z-10 space-y-3 sm:space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/30 backdrop-blur-md text-white text-xs font-black tracking-wider uppercase border border-white/20">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span>{banner.badge}</span>
          </div>

          <h2 className="text-2xl sm:text-4xl md:text-5xl font-black text-white tracking-tight leading-tight drop-shadow-md">
            {banner.title}
          </h2>

          <p className="text-xs sm:text-base text-white/90 font-medium max-w-md drop-shadow-sm">
            {banner.subtitle}
          </p>

          <div className="pt-2 flex items-center gap-3 flex-wrap">
            <button
              onClick={() => navigate('/offers')}
              className="px-5 py-2.5 sm:px-6 sm:py-3 rounded-2xl bg-white text-slate-900 font-extrabold text-xs sm:text-sm hover:bg-slate-100 active:scale-95 shadow-lg flex items-center gap-2 transition"
            >
              <span>Explore Deals</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            {banner.code && (
              <button
                onClick={(e) => handleCopyCode(banner.code, e)}
                className="px-4 py-2.5 sm:py-3 rounded-2xl bg-black/30 hover:bg-black/40 backdrop-blur-md text-white text-xs sm:text-sm font-bold border border-white/30 flex items-center gap-2 transition"
              >
                <span>Code: <strong>{banner.code}</strong></span>
                <Copy className="w-3.5 h-3.5 opacity-80" />
              </button>
            )}
          </div>
        </div>

        {/* Right Floating Food Image */}
        <div className="hidden sm:block absolute right-6 md:right-12 bottom-4 top-4 w-48 sm:w-60 md:w-80 h-auto my-auto z-10">
          <img
            src={banner.image}
            alt={banner.title}
            className="w-full h-44 sm:h-52 md:h-64 object-cover rounded-3xl shadow-2xl border-4 border-white/30 transform rotate-2 hover:rotate-0 transition-transform duration-500"
          />
        </div>

        {/* Controls */}
        <div className="flex items-center justify-between z-10 pt-4">
          {/* Indicators */}
          <div className="flex gap-2">
            {PROMO_BANNERS.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  currentIndex === idx ? 'w-8 bg-white' : 'w-2 bg-white/40'
                }`}
                aria-label={`Slide ${idx + 1}`}
              />
            ))}
          </div>

          {/* Prev/Next Buttons */}
          <div className="flex gap-2">
            <button
              onClick={() =>
                setCurrentIndex(
                  (prev) => (prev - 1 + PROMO_BANNERS.length) % PROMO_BANNERS.length
                )
              }
              className="w-8 h-8 rounded-full bg-black/20 hover:bg-black/40 backdrop-blur-md text-white flex items-center justify-center transition border border-white/20"
              aria-label="Previous slide"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() =>
                setCurrentIndex((prev) => (prev + 1) % PROMO_BANNERS.length)
              }
              className="w-8 h-8 rounded-full bg-black/20 hover:bg-black/40 backdrop-blur-md text-white flex items-center justify-center transition border border-white/20"
              aria-label="Next slide"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
