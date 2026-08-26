import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { UtensilsCrossed, ShieldCheck, Clock, Award, Smartphone, Zap, Sparkles, ArrowRight, MapPin } from 'lucide-react';
import { FeatureModal } from './FeatureModal';
import { useLocation } from '../../context/LocationContext';
import { useToast } from '../../context/ToastContext';

const TYPEWRITER_PHRASES = [
  { text: "MERN STACK DEVELOPER", gradient: "from-cyan-400 via-teal-300 to-emerald-400" },
  { text: "MERN STACK DEVELOPER", gradient: "from-amber-400 via-orange-500 to-rose-400" },
  { text: "MERN STACK DEVELOPER", gradient: "from-fuchsia-400 via-pink-400 to-rose-400" },
  { text: "MERN STACK DEVELOPER", gradient: "from-blue-400 via-indigo-300 to-cyan-300" },
  { text: "MERN STACK DEVELOPER", gradient: "from-emerald-400 via-green-300 to-lime-400" },
  { text: "MERN STACK DEVELOPER", gradient: "from-yellow-300 via-amber-400 to-orange-500" },
];

const TOP_CUISINES_LIST = [
  { name: "Hyderabadi Biryani", query: "Biryani", emoji: "🍛", tag: "Hot" },
  { name: "Woodfired Pizzas", query: "Pizza", emoji: "🍕", tag: "Cheesy" },
  { name: "Smash Burgers & Fries", query: "Burgers", emoji: "🍔", tag: "Juicy" },
  { name: "Momos & Chinese", query: "Chinese", emoji: "🥟", tag: "Popular" },
  { name: "Kathi Rolls & Wraps", query: "Rolls", emoji: "🌯", tag: "Fast" },
  { name: "North Indian Curries", query: "North Indian", emoji: "🥘", tag: "Rich" },
  { name: "South Indian Dosas", query: "South Indian", emoji: "🥞", tag: "Crispy" },
  { name: "Cakes & Desserts", query: "Desserts", emoji: "🍰", tag: "Sweet" },
];

const CITIES_LIST = [
  { name: "Ayodhya", locality: "Ram Path", pincode: "224123", emoji: "🚩" },
  { name: "Lucknow", locality: "Hazratganj", pincode: "226001", emoji: "📍" },
  { name: "Kanpur", locality: "Civil Lines", pincode: "208001", emoji: "📍" },
  { name: "Varanasi", locality: "Assi Ghat", pincode: "221005", emoji: "📍" },
  { name: "Gorakhpur", locality: "Golghar", pincode: "273001", emoji: "📍" },
];

export const Footer = () => {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(120);
  const [activeFeature, setActiveFeature] = useState(null);

  const { currentLocation, updateLocation } = useLocation();
  const { showToast } = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    const fullText = TYPEWRITER_PHRASES[phraseIndex].text;

    const handleTyping = () => {
      if (!isDeleting) {
        // Typing characters
        setCurrentText(fullText.substring(0, currentText.length + 1));
        setTypingSpeed(110);

        if (currentText.length + 1 === fullText.length) {
          // Pause when word is completely typed
          setTypingSpeed(1800);
          setIsDeleting(true);
        }
      } else {
        // Deleting characters
        setCurrentText(fullText.substring(0, currentText.length - 1));
        setTypingSpeed(55);

        if (currentText.length === 0) {
          // Switch to next color & restart
          setIsDeleting(false);
          setPhraseIndex((prev) => (prev + 1) % TYPEWRITER_PHRASES.length);
          setTypingSpeed(350);
        }
      }
    };

    const timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, phraseIndex, typingSpeed]);

  const handleFeatureKeyDown = (e, featureKey) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setActiveFeature(featureKey);
    }
  };

  const handleCitySelect = (city) => {
    updateLocation({
      id: `loc-${city.name.toLowerCase()}`,
      name: `${city.locality}, ${city.name}`,
      locality: city.locality,
      city: city.name,
      state: "Uttar Pradesh",
      pincode: city.pincode,
      type: "Other",
      landmark: `Delivering in ${city.name}`
    });
    showToast(`Delivery location set to ${city.name}! 📍`, 'success');
  };

  return (
    <footer className="bg-slate-900 text-slate-300 pt-14 pb-24 md:pb-12 border-t border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Features Row - 4 Clickable Guarantee Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pb-12 border-b border-slate-800">
          {/* 1. Lightning Fast */}
          <div
            role="button"
            tabIndex={0}
            onClick={() => setActiveFeature('lightning')}
            onKeyDown={(e) => handleFeatureKeyDown(e, 'lightning')}
            className="flex items-center gap-3.5 p-4 rounded-2xl bg-slate-800/50 hover:bg-slate-800 border border-slate-800 hover:border-brand-500/50 transition-all duration-300 cursor-pointer group hover:-translate-y-1 hover:shadow-lg hover:shadow-brand-500/10 active:scale-95 text-left relative overflow-hidden select-none"
            title="Click to view Lightning Fast Delivery Guarantee"
          >
            <div className="w-12 h-12 rounded-xl bg-brand-500/10 group-hover:bg-brand-500 text-brand-500 group-hover:text-white flex items-center justify-center shrink-0 transition-all duration-300 shadow-sm">
              <Clock className="w-6 h-6 group-hover:scale-110 transition-transform duration-300" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <h4 className="text-white font-bold text-sm group-hover:text-brand-400 transition-colors">
                  Lightning Fast
                </h4>
                <ArrowRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-brand-400 group-hover:translate-x-0.5 transition-all opacity-0 group-hover:opacity-100" />
              </div>
              <p className="text-xs text-slate-400 line-clamp-2 mt-0.5">
                Average 25-min delivery from local kitchens
              </p>
              <span className="inline-block text-[10px] font-semibold text-brand-400/90 mt-1">
                Tap to explore guarantee →
              </span>
            </div>
          </div>

          {/* 2. 100% Hygienic Food */}
          <div
            role="button"
            tabIndex={0}
            onClick={() => setActiveFeature('hygienic')}
            onKeyDown={(e) => handleFeatureKeyDown(e, 'hygienic')}
            className="flex items-center gap-3.5 p-4 rounded-2xl bg-slate-800/50 hover:bg-slate-800 border border-slate-800 hover:border-emerald-500/50 transition-all duration-300 cursor-pointer group hover:-translate-y-1 hover:shadow-lg hover:shadow-emerald-500/10 active:scale-95 text-left relative overflow-hidden select-none"
            title="Click to view 100% Hygienic Food Guarantee"
          >
            <div className="w-12 h-12 rounded-xl bg-emerald-500/10 group-hover:bg-emerald-500 text-emerald-400 group-hover:text-white flex items-center justify-center shrink-0 transition-all duration-300 shadow-sm">
              <ShieldCheck className="w-6 h-6 group-hover:scale-110 transition-transform duration-300" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <h4 className="text-white font-bold text-sm group-hover:text-emerald-400 transition-colors">
                  100% Hygienic Food
                </h4>
                <ArrowRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-emerald-400 group-hover:translate-x-0.5 transition-all opacity-0 group-hover:opacity-100" />
              </div>
              <p className="text-xs text-slate-400 line-clamp-2 mt-0.5">
                Strict hygiene protocols & safe tamper-proof pack
              </p>
              <span className="inline-block text-[10px] font-semibold text-emerald-400/90 mt-1">
                Tap to explore guarantee →
              </span>
            </div>
          </div>

          {/* 3. Best Price Guarantee */}
          <div
            role="button"
            tabIndex={0}
            onClick={() => setActiveFeature('bestprice')}
            onKeyDown={(e) => handleFeatureKeyDown(e, 'bestprice')}
            className="flex items-center gap-3.5 p-4 rounded-2xl bg-slate-800/50 hover:bg-slate-800 border border-slate-800 hover:border-amber-500/50 transition-all duration-300 cursor-pointer group hover:-translate-y-1 hover:shadow-lg hover:shadow-amber-500/10 active:scale-95 text-left relative overflow-hidden select-none"
            title="Click to view Best Price Guarantee"
          >
            <div className="w-12 h-12 rounded-xl bg-amber-500/10 group-hover:bg-amber-500 text-amber-400 group-hover:text-white flex items-center justify-center shrink-0 transition-all duration-300 shadow-sm">
              <Award className="w-6 h-6 group-hover:scale-110 transition-transform duration-300" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <h4 className="text-white font-bold text-sm group-hover:text-amber-400 transition-colors">
                  Best Price Guarantee
                </h4>
                <ArrowRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-amber-400 group-hover:translate-x-0.5 transition-all opacity-0 group-hover:opacity-100" />
              </div>
              <p className="text-xs text-slate-400 line-clamp-2 mt-0.5">
                Direct restaurant prices with zero hidden markups
              </p>
              <span className="inline-block text-[10px] font-semibold text-amber-400/90 mt-1">
                Tap to explore guarantee →
              </span>
            </div>
          </div>

          {/* 4. Live GPS Tracking */}
          <div
            role="button"
            tabIndex={0}
            onClick={() => setActiveFeature('gps')}
            onKeyDown={(e) => handleFeatureKeyDown(e, 'gps')}
            className="flex items-center gap-3.5 p-4 rounded-2xl bg-slate-800/50 hover:bg-slate-800 border border-slate-800 hover:border-purple-500/50 transition-all duration-300 cursor-pointer group hover:-translate-y-1 hover:shadow-lg hover:shadow-purple-500/10 active:scale-95 text-left relative overflow-hidden select-none"
            title="Click to view Live GPS Tracking Guarantee"
          >
            <div className="w-12 h-12 rounded-xl bg-purple-500/10 group-hover:bg-purple-500 text-purple-400 group-hover:text-white flex items-center justify-center shrink-0 transition-all duration-300 shadow-sm">
              <Smartphone className="w-6 h-6 group-hover:scale-110 transition-transform duration-300" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <h4 className="text-white font-bold text-sm group-hover:text-purple-400 transition-colors">
                  Live GPS Tracking
                </h4>
                <ArrowRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-purple-400 group-hover:translate-x-0.5 transition-all opacity-0 group-hover:opacity-100" />
              </div>
              <p className="text-xs text-slate-400 line-clamp-2 mt-0.5">
                Real-time rider location and kitchen countdown
              </p>
              <span className="inline-block text-[10px] font-semibold text-purple-400/90 mt-1">
                Tap to explore guarantee →
              </span>
            </div>
          </div>
        </div>

        {/* Feature Detail Modal */}
        <FeatureModal
          activeFeature={activeFeature}
          onClose={() => setActiveFeature(null)}
          onSelectFeature={(id) => setActiveFeature(id)}
        />

        {/* Main Footer Links */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-8 py-12">
          {/* Brand Col */}
          <div className="sm:col-span-2 space-y-4">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-brand-600 to-amber-500 flex items-center justify-center text-white shadow-lg">
                <UtensilsCrossed className="w-5 h-5" />
              </div>
              <span className="text-2xl font-extrabold tracking-tight text-white">
                JGN<span className="text-brand-500">Bite</span>
              </span>
            </Link>
            <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
              Order food online from the best gourmet restaurants, local gems, and fast food favorites delivered fresh right to your doorstep.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <div className="px-4 py-2 rounded-xl bg-slate-800 border border-slate-700 flex items-center gap-2 text-xs font-semibold text-white">
                <span>🍏 iOS App Store</span>
              </div>
              <div className="px-4 py-2 rounded-xl bg-slate-800 border border-slate-700 flex items-center gap-2 text-xs font-semibold text-white">
                <span>🤖 Google Play</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h5 className="text-sm font-bold uppercase tracking-wider text-white mb-4 flex items-center gap-2">
              <span>Explore</span>
            </h5>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="hover:text-brand-400 transition-colors flex items-center gap-1.5 group">
                  <span className="text-slate-500 group-hover:text-brand-400 transition-colors">›</span>
                  <span>Home</span>
                </Link>
              </li>
              <li>
                <Link to="/offers" className="hover:text-brand-400 transition-colors flex items-center gap-1.5 group">
                  <span className="text-slate-500 group-hover:text-brand-400 transition-colors">›</span>
                  <span>Offers & Deals</span>
                </Link>
              </li>
              <li>
                <Link to="/search" className="hover:text-brand-400 transition-colors flex items-center gap-1.5 group">
                  <span className="text-slate-500 group-hover:text-brand-400 transition-colors">›</span>
                  <span>Search Dishes</span>
                </Link>
              </li>
              <li>
                <Link to="/favorites" className="hover:text-brand-400 transition-colors flex items-center gap-1.5 group">
                  <span className="text-slate-500 group-hover:text-brand-400 transition-colors">›</span>
                  <span>Saved Wishlist</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Top Cuisines - Clickable Links */}
          <div>
            <h5 className="text-sm font-bold uppercase tracking-wider text-white mb-4 flex items-center gap-1.5">
              <span>Top Cuisines</span>
              <Sparkles className="w-3.5 h-3.5 text-brand-400" />
            </h5>
            <ul className="space-y-2 text-sm">
              {TOP_CUISINES_LIST.map((cuisine) => (
                <li key={cuisine.query}>
                  <Link
                    to={`/search?q=${encodeURIComponent(cuisine.query)}`}
                    className="group flex items-center justify-between py-1 text-slate-400 hover:text-white transition-all duration-200"
                    title={`Search for ${cuisine.name}`}
                  >
                    <span className="flex items-center gap-2 group-hover:translate-x-1 transition-transform duration-200">
                      <span className="text-base group-hover:scale-125 transition-transform duration-200">
                        {cuisine.emoji}
                      </span>
                      <span className="group-hover:text-brand-400 font-medium text-xs sm:text-sm transition-colors">
                        {cuisine.name}
                      </span>
                    </span>
                    <span className="text-[10px] px-1.5 py-0.5 rounded-md bg-slate-800 text-slate-400 group-hover:bg-brand-500/20 group-hover:text-brand-400 border border-slate-700/50 group-hover:border-brand-500/30 transition-all">
                      {cuisine.tag}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Cities We Deliver To - Clickable Switchers */}
          <div>
            <h5 className="text-sm font-bold uppercase tracking-wider text-white mb-4 flex items-center gap-1.5">
              <span>Cities We Deliver</span>
              <MapPin className="w-3.5 h-3.5 text-amber-400" />
            </h5>
            <ul className="space-y-2 text-sm">
              {CITIES_LIST.map((city) => {
                const isActive = currentLocation?.city === city.name;
                return (
                  <li key={city.name}>
                    <button
                      onClick={() => handleCitySelect(city)}
                      className="group flex items-center justify-between w-full text-left py-1 text-slate-400 hover:text-white transition-all duration-200 cursor-pointer"
                      title={`Switch active delivery city to ${city.name}`}
                    >
                      <span className="flex items-center gap-2 group-hover:translate-x-1 transition-transform duration-200">
                        <span className="text-base group-hover:scale-125 transition-transform duration-200">
                          {city.emoji}
                        </span>
                        <span
                          className={`text-xs sm:text-sm font-medium transition-colors ${
                            isActive
                              ? 'text-amber-400 font-bold'
                              : 'group-hover:text-amber-400 text-slate-400'
                          }`}
                        >
                          {city.name}
                        </span>
                      </span>
                      {isActive ? (
                        <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-md bg-amber-400/20 text-amber-300 border border-amber-400/30">
                          Active
                        </span>
                      ) : (
                        <span className="text-[10px] text-slate-500 group-hover:text-slate-300 opacity-0 group-hover:opacity-100 transition-opacity">
                          Select →
                        </span>
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* Bottom Bar with Animated H2 Heading & Typewriter Effect */}
        <div className="pt-8 pb-4 border-t border-slate-800 flex items-center justify-center text-center">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-black tracking-wider flex flex-wrap items-center justify-center gap-2 sm:gap-3 text-center">
            <span className="text-white drop-shadow-md">
              © 2026 <span className="text-brand-500">JGNBite</span>
            </span>
            <span className="text-amber-400/80 font-black hidden sm:inline">||</span>
            <span
              className={`inline-flex items-center font-extrabold uppercase bg-clip-text text-transparent bg-gradient-to-r ${TYPEWRITER_PHRASES[phraseIndex].gradient} transition-all duration-300 drop-shadow-lg`}
            >
              <span>{currentText}</span>
              <span className="inline-block w-[3px] h-6 sm:h-7 bg-amber-400 ml-1.5 animate-pulse rounded-full" />
            </span>
          </h2>
        </div>
      </div>
    </footer>
  );
};

