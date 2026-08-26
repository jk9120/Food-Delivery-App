import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useToast } from '../../context/ToastContext';
import {
  X,
  Clock,
  ShieldCheck,
  Award,
  Smartphone,
  Zap,
  CheckCircle2,
  ArrowRight,
  MapPin,
  Flame,
  Sparkles,
  Bike,
  Tag,
  Percent,
  TrendingDown,
  Navigation,
  PhoneCall,
  ShieldAlert
} from 'lucide-react';

export const FEATURES_DATA = {
  lightning: {
    id: 'lightning',
    title: 'Lightning Fast Delivery',
    tagline: '25-Minute Express Delivery or Instant Cashback',
    icon: Zap,
    color: 'from-amber-500 to-orange-600',
    accentColor: 'text-amber-500',
    bgBadge: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20',
    bannerGradient: 'from-amber-500/20 via-orange-500/10 to-transparent',
    badgeText: '⚡ Superfast Dispatch Fleet',
    highlights: [
      {
        title: 'Algorithmic Smart Dispatch',
        desc: 'Our proprietary AI assigns the closest active rider within 45 seconds of your order confirmation.'
      },
      {
        title: 'Thermal Insulation Lock',
        desc: 'High-grade multi-layer insulated delivery bags guarantee your food arrives piping hot at 65°C+.'
      },
      {
        title: 'Green Corridor Traffic Routing',
        desc: 'Real-time street telemetry bypasses traffic congestion in Ayodhya and partner cities.'
      },
      {
        title: 'On-Time or ₹100 Cashback',
        desc: 'If we arrive later than the promised delivery countdown timer, enjoy an instant ₹100 wallet credit.'
      }
    ],
    stats: [
      { label: 'Avg Delivery Time', value: '22 Mins' },
      { label: 'On-Time Success', value: '99.4%' },
      { label: 'Active Express Riders', value: '1,200+' }
    ],
    ctaText: 'Explore Fastest Delivery Kitchens',
    actionRoute: '/search?q=Fast+Delivery',
    toastMessage: '⚡ Showing top restaurants with superfast 20-25 min delivery!'
  },

  hygienic: {
    id: 'hygienic',
    title: '100% Hygienic Food Guarantee',
    tagline: 'FSSAI Certified Kitchens & Contactless Sealed Drop',
    icon: ShieldCheck,
    color: 'from-emerald-500 to-teal-600',
    accentColor: 'text-emerald-500',
    bgBadge: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20',
    bannerGradient: 'from-emerald-500/20 via-teal-500/10 to-transparent',
    badgeText: '🛡️ 100% Certified Safe & Clean',
    highlights: [
      {
        title: '21-Point Kitchen Sanitization',
        desc: 'Mandatory daily kitchen audits, sterile cooking stations, and strict FSSAI compliance verification.'
      },
      {
        title: 'Triple-Layer Tamper-Proof Seals',
        desc: 'Every order is secured with tamper-evident security tape. If the seal is broken, your meal is 100% free.'
      },
      {
        title: 'Daily Rider Health & Temp Scans',
        desc: 'All delivery partners undergo daily temperature logging and sanitize their hands before every pickup.'
      },
      {
        title: 'Farm-Fresh Verified Sourcing',
        desc: 'Partner restaurants strictly use grade-A fresh vegetables, premium dairy, and certified quality ingredients.'
      }
    ],
    stats: [
      { label: 'Tamper-Proof Packed', value: '100%' },
      { label: 'Kitchen Audit Score', value: '5-Star' },
      { label: 'Safety Satisfaction', value: '4.98 / 5' }
    ],
    ctaText: 'Browse 100% Hygienic Restaurants',
    actionRoute: '/search?veg=true',
    toastMessage: '🛡️ Exploring pure, clean & certified safe restaurants!'
  },

  bestprice: {
    id: 'bestprice',
    title: 'Best Price Guarantee',
    tagline: 'Direct Dine-In Menu Rates with Zero Hidden Markups',
    icon: Award,
    color: 'from-amber-400 to-orange-500',
    accentColor: 'text-amber-500',
    bgBadge: 'bg-amber-400/10 text-amber-600 dark:text-amber-400 border-amber-400/20',
    bannerGradient: 'from-amber-400/20 via-orange-500/10 to-transparent',
    badgeText: '🏆 100% Lowest Price Promise',
    highlights: [
      {
        title: 'Authentic Dine-In Pricing',
        desc: 'We guarantee identical prices to the restaurant counter menu. No sneaky inflated dish rates.'
      },
      {
        title: 'Instant Mega Coupons',
        desc: 'Save up to 60% with automatically applied codes like WELCOME50, FEAST150, and exclusive bank discounts.'
      },
      {
        title: 'JGN Coins & 5% Cashback',
        desc: 'Earn reward coins on every single rupee spent. Redeem instantly on future gourmet meals.'
      },
      {
        title: '2X Price Match Refund',
        desc: 'Found a lower item price anywhere else? We will cheerfully refund double the price difference.'
      }
    ],
    stats: [
      { label: 'Hidden Platform Fee', value: '₹0' },
      { label: 'Avg Customer Savings', value: '₹140 / order' },
      { label: 'Active Discount Offers', value: '15+ Live' }
    ],
    ctaText: 'View Today’s Offers & Deals',
    actionRoute: '/offers',
    toastMessage: '🏷️ Claim up to 60% OFF with exclusive coupons and offers!'
  },

  gps: {
    id: 'gps',
    title: 'Live GPS Satellite Tracking',
    tagline: 'Real-Time Rider Telemetry & Kitchen Countdown',
    icon: Smartphone,
    color: 'from-purple-500 to-indigo-600',
    accentColor: 'text-purple-500',
    bgBadge: 'bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20',
    bannerGradient: 'from-purple-500/20 via-indigo-500/10 to-transparent',
    badgeText: '🛰️ Real-Time Map Telemetry',
    highlights: [
      {
        title: 'Live Turn-by-Turn GPS Map',
        desc: 'Watch your delivery champion bike down every street and turn with telemetry refreshed every 3 seconds.'
      },
      {
        title: 'Precision Kitchen Prep Timer',
        desc: 'Know exactly when the chef starts cooking, when the food is boxed, and the exact second it is picked up.'
      },
      {
        title: 'Masked Private Calling',
        desc: 'Call or chat directly with your rider while keeping your private phone number 100% confidential.'
      },
      {
        title: 'Proximity Arrival Ding',
        desc: 'Get an automatic gentle chime and notification when your rider is 200 meters away from your door.'
      }
    ],
    stats: [
      { label: 'GPS Refresh Rate', value: '3 Secs' },
      { label: 'ETA Accuracy', value: '± 90 Secs' },
      { label: 'Private Calling', value: '100% Secure' }
    ],
    ctaText: 'Launch Live GPS Tracking Demo',
    actionRoute: '/order-tracking/CRV-894210',
    toastMessage: '📍 Opening Live GPS Order Tracker demo!'
  }
};

export const FeatureModal = ({ activeFeature, onClose, onSelectFeature }) => {
  const navigate = useNavigate();
  const { showToast } = useToast();

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!activeFeature) return null;

  const currentData = FEATURES_DATA[activeFeature] || FEATURES_DATA.lightning;
  const CurrentIcon = currentData.icon;

  const handleCtaClick = () => {
    onClose();
    if (currentData.toastMessage) {
      showToast(currentData.toastMessage, 'success');
    }
    navigate(currentData.actionRoute);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="bg-white dark:bg-slate-900 rounded-3xl max-w-2xl w-full shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col max-h-[92vh] transition-all transform animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header with Gradient */}
        <div className={`relative p-6 bg-gradient-to-br ${currentData.bannerGradient} border-b border-slate-200 dark:border-slate-800`}>
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div className={`w-12 h-12 rounded-2xl bg-gradient-to-tr ${currentData.color} flex items-center justify-center text-white shadow-lg shadow-black/10 shrink-0`}>
                <CurrentIcon className="w-6 h-6" />
              </div>
              <div>
                <div className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider border mb-1.5 ${currentData.bgBadge}`}>
                  <Sparkles className="w-3 h-3" />
                  <span>{currentData.badgeText}</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight">
                  {currentData.title}
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-0.5">
                  {currentData.tagline}
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-full text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition shrink-0"
              aria-label="Close Modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Quick Switch Tabs for all 4 features */}
          <div className="flex items-center gap-2 mt-5 overflow-x-auto pb-1 scrollbar-none">
            {Object.values(FEATURES_DATA).map((item) => {
              const Icon = item.icon;
              const isSelected = item.id === activeFeature;
              return (
                <button
                  key={item.id}
                  onClick={() => onSelectFeature(item.id)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 ${
                    isSelected
                      ? `bg-slate-900 dark:bg-white text-white dark:text-slate-900 shadow-md scale-105`
                      : `bg-white/70 dark:bg-slate-800/70 text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-800 border border-slate-200/60 dark:border-slate-700/60`
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{item.title.split(' ')[0]} {item.id === 'hygienic' ? 'Food' : item.id === 'bestprice' ? 'Price' : ''}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Modal Scrollable Content */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          {/* Key Stats Bar */}
          <div className="grid grid-cols-3 gap-3 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-800">
            {currentData.stats.map((stat, idx) => (
              <div key={idx} className="text-center">
                <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                  {stat.label}
                </p>
                <p className={`text-base sm:text-lg font-black mt-0.5 ${currentData.accentColor}`}>
                  {stat.value}
                </p>
              </div>
            ))}
          </div>

          {/* Feature Highlights List */}
          <div>
            <h4 className="text-xs font-black uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-3">
              Key Standards & Guarantees
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {currentData.highlights.map((item, index) => (
                <div
                  key={index}
                  className="p-3.5 rounded-2xl bg-white dark:bg-slate-800/70 border border-slate-200/80 dark:border-slate-800 flex items-start gap-3 hover:border-slate-300 dark:hover:border-slate-700 transition"
                >
                  <div className={`mt-0.5 p-1 rounded-lg ${currentData.bgBadge} shrink-0`}>
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <div>
                    <h5 className="font-bold text-xs sm:text-sm text-slate-900 dark:text-slate-100">
                      {item.title}
                    </h5>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Simulation Preview Box for Live GPS / Best Price */}
          {activeFeature === 'gps' && (
            <div className="p-4 rounded-2xl bg-gradient-to-br from-purple-950/40 via-indigo-950/30 to-slate-900 border border-purple-800/40 text-white space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-bold text-purple-300">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping inline-block" />
                  <span>Live Simulator: Order #CRV-894210</span>
                </div>
                <span className="text-xs font-black text-amber-400 bg-amber-400/10 px-2 py-0.5 rounded-full border border-amber-400/20">
                  ⚡ 22 Mins Away
                </span>
              </div>
              <div className="relative h-2 bg-slate-800 rounded-full overflow-hidden">
                <div className="absolute top-0 left-0 h-full bg-gradient-to-r from-purple-500 to-emerald-400 w-[65%] rounded-full animate-pulse" />
              </div>
              <div className="flex items-center justify-between text-[11px] text-slate-400">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-amber-400" /> Kitchen: Ram Path
                </span>
                <span className="flex items-center gap-1 text-emerald-400 font-semibold">
                  <Bike className="w-3.5 h-3.5" /> Rider En Route
                </span>
                <span className="flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-purple-400" /> Your Doorstep
                </span>
              </div>
            </div>
          )}

          {activeFeature === 'bestprice' && (
            <div className="p-4 rounded-2xl bg-gradient-to-br from-amber-500/10 via-orange-500/5 to-transparent border border-amber-500/20 flex items-center justify-between">
              <div className="space-y-0.5">
                <div className="flex items-center gap-1.5 text-xs font-bold text-amber-600 dark:text-amber-400">
                  <Tag className="w-3.5 h-3.5" />
                  <span>Available Coupon: WELCOME50</span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  Flat 50% OFF up to ₹100 on your first food order
                </p>
              </div>
              <button
                onClick={handleCtaClick}
                className="px-3 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs shadow-md transition"
              >
                Apply Coupon
              </button>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="p-4 sm:p-5 bg-slate-50 dark:bg-slate-800/50 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2.5 rounded-xl text-xs font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800 transition"
          >
            Close
          </button>
          <button
            onClick={handleCtaClick}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r ${currentData.color} text-white font-bold text-xs sm:text-sm shadow-lg shadow-black/10 hover:opacity-95 active:scale-95 transition-all`}
          >
            <span>{currentData.ctaText}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
