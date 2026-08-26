import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useToast } from '../context/ToastContext';
import {
  CheckCircle2,
  Clock,
  Bike,
  Phone,
  MessageSquare,
  HelpCircle,
  MapPin,
  Utensils,
  ChevronDown,
  ChevronUp,
  Sparkles,
  ShieldCheck,
  Flame
} from 'lucide-react';

export const OrderTrackingPage = () => {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const { showToast } = useToast();

  const [order, setOrder] = useState(null);
  const [currentStep, setCurrentStep] = useState(2); // 1: Confirmed, 2: Preparing, 3: On The Way, 4: Delivered
  const [secondsRemaining, setSecondsRemaining] = useState(1320); // 22 minutes
  const [isInvoiceOpen, setIsInvoiceOpen] = useState(false);
  const [bikePosition, setBikePosition] = useState(35); // percentage along route

  useEffect(() => {
    // Retrieve saved order or fallback to mock order
    const saved = localStorage.getItem(`cravebite_order_${orderId}`);
    if (saved) {
      setOrder(JSON.parse(saved));
    } else {
      setOrder({
        orderId: orderId || "CRV-894210",
        items: [
          { name: "Dum Handi Chicken Biryani (Special)", quantity: 1, finalPrice: 349, isVeg: false },
          { name: "Garlic Butter Naan (2 Pcs)", quantity: 2, finalPrice: 90, isVeg: true },
          { name: "Gulab Jamun with Rabdi", quantity: 1, finalPrice: 119, isVeg: true }
        ],
        restaurant: {
          name: "Royal Hyderabadi Biryani & Kebabs",
          locality: "Ram Path, Ayodhya"
        },
        total: 673,
        address: {
          type: "Home",
          name: "House 108, Ram Path, Near Ram Mandir",
          city: "Ayodhya"
        }
      });
    }
  }, [orderId]);

  // Dynamic countdown timer & progress simulator
  useEffect(() => {
    const timer = setInterval(() => {
      setSecondsRemaining((prev) => {
        if (prev <= 1) {
          setCurrentStep(4);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Bike position simulator
  useEffect(() => {
    const bikeTimer = setInterval(() => {
      setBikePosition((prev) => {
        if (prev >= 88) return 88;
        return prev + 1;
      });
    }, 3000);

    return () => clearInterval(bikeTimer);
  }, []);

  const formatTime = (totalSeconds) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins}m ${secs < 10 ? '0' : ''}${secs}s`;
  };

  const steps = [
    {
      id: 1,
      title: "Order Placed & Accepted",
      time: "Just now",
      desc: "Restaurant accepted your order",
      icon: CheckCircle2,
      done: currentStep >= 1
    },
    {
      id: 2,
      title: "Kitchen Preparing Food",
      time: "Estimated 8 mins",
      desc: "Chef is cooking your fresh hot meal",
      icon: Utensils,
      done: currentStep >= 2,
      active: currentStep === 2
    },
    {
      id: 3,
      title: "Rider Picked Up & On The Way",
      time: "Estimated 14 mins",
      desc: "Rider Lucky Babu is on his way to your home",
      icon: Bike,
      done: currentStep >= 3,
      active: currentStep === 3
    },
    {
      id: 4,
      title: "Delivered & Enjoyed",
      time: "At doorstep",
      desc: "Order handed over to you safely",
      icon: Sparkles,
      done: currentStep >= 4,
      active: currentStep === 4
    }
  ];

  const handleCallRider = () => {
    showToast("Connecting call to Delivery Partner Lucky Babu... 📞", "info");
  };

  const handleChatRider = () => {
    showToast("Chat channel opened with rider: 'I am at the main gate'", "info");
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              Live Order Tracking
            </h1>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Order ID: <strong className="text-slate-900 dark:text-white">{order?.orderId || orderId}</strong>
            {order?.customer?.name && (
              <span className="ml-2 pl-2 border-l border-slate-300 dark:border-slate-700">
                Customer: <strong className="text-brand-500">{order.customer.name}</strong>
              </span>
            )}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => showToast("Support representative will assist you shortly", "info")}
            className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-200 transition flex items-center gap-1.5"
          >
            <HelpCircle className="w-4 h-4" />
            <span>Need Help?</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Map & Live Rider Progress */}
        <div className="lg:col-span-7 space-y-6">
          {/* Animated Route Map Card */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-4 sm:p-5 border border-slate-200/80 dark:border-slate-800 shadow-sm overflow-hidden relative">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-brand-500" />
                Live GPS Delivery Route
              </span>
              <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300">
                LIVE 25M DELIVERY
              </span>
            </div>

            {/* SVG Simulated Interactive Map */}
            <div className="h-64 sm:h-72 w-full rounded-2xl bg-gradient-to-br from-slate-100 via-slate-200 to-slate-100 dark:from-slate-800 dark:via-slate-850 dark:to-slate-800 relative overflow-hidden flex items-center justify-center border border-slate-300/60 dark:border-slate-700/60 shadow-inner">
              {/* Simulated Map Grid Roads */}
              <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
                {/* Secondary Roads */}
                <path d="M 0 50 Q 150 70 300 40 T 600 80" stroke="#cbd5e1" strokeWidth="8" fill="none" className="dark:stroke-slate-700" />
                <path d="M 80 0 Q 120 180 180 300" stroke="#cbd5e1" strokeWidth="8" fill="none" className="dark:stroke-slate-700" />
                <path d="M 400 0 Q 380 150 480 300" stroke="#cbd5e1" strokeWidth="8" fill="none" className="dark:stroke-slate-700" />

                {/* Primary Delivery Route */}
                <path
                  id="deliveryPath"
                  d="M 60 200 C 150 200, 180 90, 300 90 S 420 180, 520 150"
                  stroke="#e2e8f0"
                  strokeWidth="12"
                  strokeLinecap="round"
                  fill="none"
                  className="dark:stroke-slate-600"
                />
                <path
                  d="M 60 200 C 150 200, 180 90, 300 90 S 420 180, 520 150"
                  stroke="#ff5200"
                  strokeWidth="6"
                  strokeLinecap="round"
                  fill="none"
                  className="animate-dash"
                />
              </svg>

              {/* Origin: Restaurant Pin */}
              <div className="absolute left-6 bottom-10 flex flex-col items-center group">
                <div className="w-10 h-10 rounded-full bg-brand-500 text-white shadow-xl shadow-brand-500/40 flex items-center justify-center text-lg border-2 border-white animate-bounce-subtle">
                  🍲
                </div>
                <span className="mt-1 px-2 py-0.5 rounded-md bg-white/95 dark:bg-slate-900/95 text-[10px] font-bold text-slate-800 dark:text-slate-200 shadow-sm border border-slate-200 dark:border-slate-700 max-w-[100px] truncate">
                  {order?.restaurant?.name || "Kitchen"}
                </span>
              </div>

              {/* Dynamic Animated Rider Pin */}
              <div
                className="absolute transition-all duration-1000 flex flex-col items-center z-10"
                style={{
                  left: `${bikePosition}%`,
                  top: '38%'
                }}
              >
                <div className="w-11 h-11 rounded-full bg-slate-900 text-white border-2 border-brand-500 shadow-2xl flex items-center justify-center animate-pulse-subtle">
                  <Bike className="w-6 h-6 text-brand-500 animate-float" />
                </div>
                <span className="mt-1 px-2 py-0.5 rounded bg-brand-500 text-white text-[9px] font-black tracking-wider uppercase shadow-md">
                  Rider on the way
                </span>
              </div>

              {/* Destination: Delivery Home Pin */}
              <div className="absolute right-6 top-12 flex flex-col items-center">
                <div className="w-10 h-10 rounded-full bg-emerald-600 text-white shadow-xl shadow-emerald-600/40 flex items-center justify-center text-lg border-2 border-white">
                  🏠
                </div>
                <span className="mt-1 px-2 py-0.5 rounded-md bg-white/95 dark:bg-slate-900/95 text-[10px] font-bold text-slate-800 dark:text-slate-200 shadow-sm border border-slate-200 dark:border-slate-700">
                  Your Address
                </span>
              </div>
            </div>

            {/* Estimated Arrival Banner */}
            <div className="mt-4 p-4 rounded-2xl bg-brand-50 dark:bg-brand-950/40 border border-brand-200 dark:border-brand-900/50 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-brand-500 text-white flex items-center justify-center shrink-0 shadow-md shadow-brand-500/25">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs text-brand-700 dark:text-brand-300 font-bold block">
                    ESTIMATED TIME OF ARRIVAL
                  </span>
                  <span className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
                    {secondsRemaining > 0 ? formatTime(secondsRemaining) : "Arrived!"}
                  </span>
                </div>
              </div>

              <div className="text-right">
                <span className="text-xs font-semibold text-slate-500 block">Status:</span>
                <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">
                  On Time & Hot
                </span>
              </div>
            </div>
          </div>

          {/* Delivery Hero Agent Card */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 border border-slate-200/80 dark:border-slate-800 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80"
                  alt="Delivery Partner"
                  className="w-14 h-14 rounded-2xl object-cover border-2 border-brand-500 shadow-md"
                />
                <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-emerald-500 text-white flex items-center justify-center text-[10px] font-bold border-2 border-white">
                  ✓
                </div>
              </div>

              <div>
                <div className="flex items-center gap-2">
                  <h4 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                    Lucky Babu
                  </h4>
                  <span className="text-[10px] font-extrabold px-1.5 py-0.5 rounded bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-400">
                    ★ 4.9 (2.4k+ Deliveries)
                  </span>
                </div>
                <p className="text-xs text-slate-400 mt-0.5">
                  Vaccinated • Wearing Helmet & Thermal Bag
                </p>
              </div>
            </div>

            {/* Rider Action Buttons */}
            <div className="flex items-center gap-2 w-full sm:w-auto">
              <button
                onClick={handleCallRider}
                className="flex-1 sm:flex-none px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-md shadow-emerald-600/20 transition"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Call Partner</span>
              </button>
              <button
                onClick={handleChatRider}
                className="flex-1 sm:flex-none px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-800 dark:text-slate-200 text-xs font-bold flex items-center justify-center gap-1.5 transition"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>Message</span>
              </button>
            </div>
          </div>
        </div>

        {/* Right: Step Progress Tracker & Invoice */}
        <div className="lg:col-span-5 space-y-6">
          {/* Order Progress Stepper */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 sm:p-6 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-5">
            <h3 className="text-base font-bold text-slate-900 dark:text-white pb-3 border-b border-slate-100 dark:border-slate-800">
              Delivery Steps
            </h3>

            <div className="space-y-6 relative before:absolute before:left-4 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-200 dark:before:bg-slate-800">
              {steps.map((step) => {
                const Icon = step.icon;
                return (
                  <div key={step.id} className="relative flex items-start gap-4">
                    {/* Step Icon Indicator */}
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 z-10 transition-colors ${
                        step.done
                          ? 'bg-brand-500 text-white shadow-md shadow-brand-500/30'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-400 border border-slate-300 dark:border-slate-700'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>

                    {/* Step Text */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <h5
                          className={`text-xs sm:text-sm font-bold ${
                            step.done
                              ? 'text-slate-900 dark:text-white'
                              : 'text-slate-400 dark:text-slate-600'
                          }`}
                        >
                          {step.title}
                        </h5>
                        <span className="text-[10px] text-slate-400 font-semibold">
                          {step.time}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                        {step.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Invoice & Order Summary Accordion */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-3">
            <button
              onClick={() => setIsInvoiceOpen(!isInvoiceOpen)}
              className="w-full flex items-center justify-between text-xs font-bold text-slate-900 dark:text-white"
            >
              <span>Order Summary & Invoice</span>
              {isInvoiceOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>

            {isInvoiceOpen && (
              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2 text-xs animate-in fade-in duration-150">
                {order?.items?.map((item, idx) => (
                  <div key={idx} className="flex justify-between text-slate-600 dark:text-slate-300">
                    <span>
                      {item.quantity}x {item.name}
                    </span>
                    <span className="font-semibold text-slate-900 dark:text-white">
                      ₹{item.finalPrice * item.quantity}
                    </span>
                  </div>
                ))}

                <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex justify-between font-extrabold text-slate-900 dark:text-white text-sm">
                  <span>Total Paid</span>
                  <span className="text-brand-500">₹{order?.total}</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
