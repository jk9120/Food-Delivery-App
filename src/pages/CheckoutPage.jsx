import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useLocation } from '../context/LocationContext';
import { useToast } from '../context/ToastContext';
import { useAuth } from '../context/AuthContext';
import confetti from 'canvas-confetti';
import {
  MapPin,
  Clock,
  CreditCard,
  Smartphone,
  Banknote,
  CheckCircle2,
  ShieldCheck,
  Building,
  Home as HomeIcon,
  Briefcase,
  Sparkles,
  ArrowRight,
  Lock,
  LogIn,
  UserCheck
} from 'lucide-react';

export const CheckoutPage = () => {
  const {
    cartItems,
    activeRestaurant,
    grandTotal,
    subtotal,
    deliveryFee,
    platformFee,
    taxes,
    couponDiscount,
    appliedCouponCode,
    deliveryTip,
    clearCart
  } = useCart();

  const { currentLocation, savedAddresses } = useLocation();
  const { showToast } = useToast();
  const { currentUser, isLoggedIn, openLoginModal } = useAuth();
  const navigate = useNavigate();

  const [selectedAddress, setSelectedAddress] = useState(savedAddresses[0] || currentLocation);
  const [deliverySpeed, setDeliverySpeed] = useState('standard'); // 'standard' or 'express'
  const [paymentMethod, setPaymentMethod] = useState('upi'); // 'upi', 'card', 'cod', 'netbanking'
  const [upiId, setUpiId] = useState('');
  const [cardDetails, setCardDetails] = useState({ number: '', name: '', expiry: '', cvv: '' });
  const [deliveryNotes, setDeliveryNotes] = useState([]);
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);

  const expressFee = deliverySpeed === 'express' ? 25 : 0;
  const finalPayable = grandTotal + expressFee;

  const toggleDeliveryNote = (note) => {
    setDeliveryNotes((prev) =>
      prev.includes(note) ? prev.filter((n) => n !== note) : [...prev, note]
    );
  };

  const handlePlaceOrder = () => {
    if (cartItems.length === 0) {
      showToast("Your cart is empty!", "error");
      navigate('/');
      return;
    }

    if (!isLoggedIn) {
      showToast("Please login or create an account to place your order!", "warning");
      openLoginModal(() => handlePlaceOrder());
      return;
    }

    if (paymentMethod === 'upi' && !upiId && !['gpay', 'phonepe'].includes(paymentMethod)) {
      // Default to UPI app simulation
    }

    setIsPlacingOrder(true);

    // Trigger celebration confetti
    try {
      confetti({
        particleCount: 120,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch (e) {
      // Fallback
    }

    setTimeout(() => {
      const orderId = `CRV-${Math.floor(100000 + Math.random() * 900000)}`;
      const orderData = {
        orderId,
        customer: {
          name: currentUser?.name || 'Valued Foodie',
          email: currentUser?.email || '',
          phone: currentUser?.phone || ''
        },
        items: cartItems,
        restaurant: activeRestaurant,
        total: finalPayable,
        address: selectedAddress,
        deliverySpeed,
        paymentMethod,
        notes: deliveryNotes,
        timestamp: new Date().toISOString()
      };

      localStorage.setItem(`cravebite_order_${orderId}`, JSON.stringify(orderData));
      localStorage.setItem('cravebite_last_order', orderId);

      clearCart();
      setIsPlacingOrder(false);
      showToast("Order placed successfully! 🎉", "success");
      navigate(`/order-tracking/${orderId}`);
    }, 1200);
  };

  if (cartItems.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
          No items to checkout
        </h2>
        <p className="text-slate-500 mb-6 text-sm">
          Please add items to your cart before proceeding to checkout.
        </p>
        <button
          onClick={() => navigate('/')}
          className="px-6 py-3 rounded-2xl bg-brand-500 text-white font-bold text-sm hover:bg-brand-600 transition shadow-lg shadow-brand-500/25"
        >
          Return to Menu
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
      {/* Title */}
      <div className="mb-6">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
          Secure Checkout
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-1 flex items-center gap-1.5">
          <ShieldCheck className="w-4 h-4 text-emerald-500" />
          <span>256-bit SSL encrypted safe checkout</span>
        </p>
      </div>

      {/* Account Authentication Banner */}
      {!isLoggedIn ? (
        <div className="mb-6 p-4 sm:p-5 rounded-3xl bg-amber-500/10 border border-amber-500/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 animate-in fade-in">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-500 text-white flex items-center justify-center shrink-0 shadow-md shadow-amber-500/20">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                <span>Account Login Required to Order</span>
                <span className="text-[10px] font-black px-1.5 py-0.5 rounded bg-amber-500 text-white">MANDATORY</span>
              </h4>
              <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
                Please login or create an account to place this order and track your delivery.
              </p>
            </div>
          </div>
          <button
            onClick={() => openLoginModal()}
            className="flex items-center gap-2 px-5 py-2.5 bg-brand-500 hover:bg-brand-600 active:scale-95 text-white font-bold text-xs sm:text-sm rounded-2xl shadow-lg shadow-brand-500/25 transition shrink-0"
          >
            <LogIn className="w-4 h-4" />
            <span>Login / Register</span>
          </button>
        </div>
      ) : (
        <div className="mb-6 p-3.5 sm:p-4 rounded-3xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-between gap-3 animate-in fade-in">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl overflow-hidden bg-emerald-500 text-white flex items-center justify-center shrink-0 shadow-xs text-base">
              {typeof currentUser?.avatar === 'string' && (currentUser.avatar.startsWith('data:image') || currentUser.avatar.startsWith('http') || currentUser.avatar.startsWith('blob:')) ? (
                <img src={currentUser.avatar} alt={currentUser.name} className="w-full h-full object-cover" />
              ) : (
                currentUser?.avatar || <UserCheck className="w-5 h-5" />
              )}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-slate-900 dark:text-white">
                  Ordering as: <strong className="text-brand-500">{currentUser?.name}</strong>
                </span>
                <span className="text-[9px] font-black px-1.5 py-0.2 rounded bg-emerald-500 text-white">VERIFIED</span>
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                {currentUser?.email || currentUser?.phone} • Order receipt will be linked to your account
              </p>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Multi-step Options */}
        <div className="lg:col-span-8 space-y-6">
          {/* Step 1: Select Delivery Address */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 sm:p-6 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-4">
            <div className="flex items-center gap-3 pb-3 border-b border-slate-100 dark:border-slate-800">
              <div className="w-8 h-8 rounded-full bg-brand-500 text-white flex items-center justify-center text-xs font-black">
                1
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Choose Delivery Address
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {savedAddresses.map((addr) => {
                const isSelected = selectedAddress?.id === addr.id;
                return (
                  <button
                    key={addr.id}
                    onClick={() => setSelectedAddress(addr)}
                    className={`p-4 rounded-2xl border text-left transition flex items-start justify-between gap-3 ${
                      isSelected
                        ? 'border-brand-500 bg-brand-50/50 dark:bg-brand-950/20 shadow-xs'
                        : 'border-slate-200 dark:border-slate-800 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-start gap-2.5">
                      <div className="w-8 h-8 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-brand-500 shrink-0 mt-0.5">
                        {addr.type === 'Home' ? <HomeIcon className="w-4 h-4" /> : <Briefcase className="w-4 h-4" />}
                      </div>
                      <div>
                        <div className="flex items-center gap-1.5">
                          <span className="text-xs font-bold text-slate-900 dark:text-white">
                            {addr.type}
                          </span>
                          {isSelected && (
                            <span className="text-[9px] font-black px-1.5 py-0.2 rounded bg-brand-500 text-white">
                              DELIVER HERE
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">
                          {addr.name}, {addr.city} - {addr.pincode}
                        </p>
                      </div>
                    </div>
                    {isSelected && <CheckCircle2 className="w-4 h-4 text-brand-500 shrink-0" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 2: Delivery Speed */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 sm:p-6 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-4">
            <div className="flex items-center gap-3 pb-3 border-b border-slate-100 dark:border-slate-800">
              <div className="w-8 h-8 rounded-full bg-brand-500 text-white flex items-center justify-center text-xs font-black">
                2
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Delivery Speed Option
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* Standard */}
              <button
                onClick={() => setDeliverySpeed('standard')}
                className={`p-4 rounded-2xl border text-left transition flex items-center justify-between ${
                  deliverySpeed === 'standard'
                    ? 'border-brand-500 bg-brand-50/50 dark:bg-brand-950/20'
                    : 'border-slate-200 dark:border-slate-800 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-300">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <h5 className="text-xs font-bold text-slate-900 dark:text-white">Standard Delivery</h5>
                    <p className="text-[11px] text-slate-400">Arrives in 25-30 mins</p>
                  </div>
                </div>
                <span className="text-xs font-extrabold text-emerald-600 dark:text-emerald-400">FREE</span>
              </button>

              {/* Express Priority */}
              <button
                onClick={() => setDeliverySpeed('express')}
                className={`p-4 rounded-2xl border text-left transition flex items-center justify-between ${
                  deliverySpeed === 'express'
                    ? 'border-brand-500 bg-brand-50/50 dark:bg-brand-950/20'
                    : 'border-slate-200 dark:border-slate-800 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-amber-100 dark:bg-amber-950/60 flex items-center justify-center text-amber-600">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="flex items-center gap-1">
                      <h5 className="text-xs font-bold text-slate-900 dark:text-white">Priority Express</h5>
                      <span className="text-[8px] font-black px-1.5 py-0.5 rounded bg-amber-500 text-white">FAST</span>
                    </div>
                    <p className="text-[11px] text-slate-400">Direct drop in 15-20 mins</p>
                  </div>
                </div>
                <span className="text-xs font-extrabold text-slate-900 dark:text-white">+₹25</span>
              </button>
            </div>
          </div>

          {/* Step 3: Payment Method */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 sm:p-6 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-4">
            <div className="flex items-center gap-3 pb-3 border-b border-slate-100 dark:border-slate-800">
              <div className="w-8 h-8 rounded-full bg-brand-500 text-white flex items-center justify-center text-xs font-black">
                3
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Select Payment Method
              </h3>
            </div>

            <div className="space-y-3">
              {/* UPI Option */}
              <div
                onClick={() => setPaymentMethod('upi')}
                className={`p-4 rounded-2xl border transition cursor-pointer ${
                  paymentMethod === 'upi'
                    ? 'border-brand-500 bg-brand-50/40 dark:bg-brand-950/20'
                    : 'border-slate-200 dark:border-slate-800'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-emerald-100 dark:bg-emerald-950/60 flex items-center justify-center text-emerald-600">
                      <Smartphone className="w-4 h-4" />
                    </div>
                    <div>
                      <h5 className="text-xs font-bold text-slate-900 dark:text-white">
                        UPI (Google Pay, PhonePe, Paytm, BHIM)
                      </h5>
                      <p className="text-[11px] text-slate-400">Fast & Zero Transaction Fee</p>
                    </div>
                  </div>
                  <div className="w-4 h-4 rounded-full border-2 border-brand-500 flex items-center justify-center">
                    {paymentMethod === 'upi' && <div className="w-2 h-2 rounded-full bg-brand-500" />}
                  </div>
                </div>

                {paymentMethod === 'upi' && (
                  <div className="mt-3 pt-3 border-t border-slate-200/60 dark:border-slate-700/60 flex gap-2">
                    <input
                      type="text"
                      placeholder="Enter UPI ID (e.g. mobile@okaxis)"
                      value={upiId}
                      onChange={(e) => setUpiId(e.target.value)}
                      className="flex-1 px-3.5 py-2 text-xs bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-brand-500"
                    />
                    <button className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition">
                      Verify
                    </button>
                  </div>
                )}
              </div>

              {/* Credit / Debit Card */}
              <div
                onClick={() => setPaymentMethod('card')}
                className={`p-4 rounded-2xl border transition cursor-pointer ${
                  paymentMethod === 'card'
                    ? 'border-brand-500 bg-brand-50/40 dark:bg-brand-950/20'
                    : 'border-slate-200 dark:border-slate-800'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-blue-100 dark:bg-blue-950/60 flex items-center justify-center text-blue-600">
                      <CreditCard className="w-4 h-4" />
                    </div>
                    <div>
                      <h5 className="text-xs font-bold text-slate-900 dark:text-white">
                        Credit / Debit Card
                      </h5>
                      <p className="text-[11px] text-slate-400">Visa, Mastercard, RuPay, Diners</p>
                    </div>
                  </div>
                  <div className="w-4 h-4 rounded-full border-2 border-brand-500 flex items-center justify-center">
                    {paymentMethod === 'card' && <div className="w-2 h-2 rounded-full bg-brand-500" />}
                  </div>
                </div>

                {paymentMethod === 'card' && (
                  <div className="mt-3 pt-3 border-t border-slate-200/60 dark:border-slate-700/60 space-y-2.5">
                    <input
                      type="text"
                      placeholder="Card Number (XXXX XXXX XXXX XXXX)"
                      value={cardDetails.number}
                      onChange={(e) => setCardDetails({ ...cardDetails, number: e.target.value })}
                      className="w-full px-3.5 py-2 text-xs bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-brand-500"
                    />
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="text"
                        placeholder="MM / YY"
                        value={cardDetails.expiry}
                        onChange={(e) => setCardDetails({ ...cardDetails, expiry: e.target.value })}
                        className="px-3.5 py-2 text-xs bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-brand-500"
                      />
                      <input
                        type="password"
                        placeholder="CVV"
                        maxLength={4}
                        value={cardDetails.cvv}
                        onChange={(e) => setCardDetails({ ...cardDetails, cvv: e.target.value })}
                        className="px-3.5 py-2 text-xs bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-brand-500"
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Cash on Delivery */}
              <div
                onClick={() => setPaymentMethod('cod')}
                className={`p-4 rounded-2xl border transition cursor-pointer ${
                  paymentMethod === 'cod'
                    ? 'border-brand-500 bg-brand-50/40 dark:bg-brand-950/20'
                    : 'border-slate-200 dark:border-slate-800'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-amber-100 dark:bg-amber-950/60 flex items-center justify-center text-amber-600">
                      <Banknote className="w-4 h-4" />
                    </div>
                    <div>
                      <h5 className="text-xs font-bold text-slate-900 dark:text-white">
                        Cash / UPI on Delivery
                      </h5>
                      <p className="text-[11px] text-slate-400">Pay cash or scan QR upon arrival</p>
                    </div>
                  </div>
                  <div className="w-4 h-4 rounded-full border-2 border-brand-500 flex items-center justify-center">
                    {paymentMethod === 'cod' && <div className="w-2 h-2 rounded-full bg-brand-500" />}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Delivery Preferences Chips */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Delivery Preferences (Optional)
            </h4>
            <div className="flex flex-wrap gap-2">
              {[
                "🚪 Leave at door",
                "🔔 Don't ring bell",
                "📞 Call upon arrival",
                "🛡️ Contactless drop-off"
              ].map((note) => {
                const isSelected = deliveryNotes.includes(note);
                return (
                  <button
                    key={note}
                    type="button"
                    onClick={() => toggleDeliveryNote(note)}
                    className={`px-3 py-1.5 rounded-xl border text-xs font-semibold transition ${
                      isSelected
                        ? 'bg-brand-50 dark:bg-brand-950/40 border-brand-500 text-brand-600 dark:text-brand-400'
                        : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    {note}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Column: Order Review & Place Order Button */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 sm:p-6 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-4">
            <h4 className="text-base font-bold text-slate-900 dark:text-white pb-3 border-b border-slate-100 dark:border-slate-800">
              Order Summary
            </h4>

            {activeRestaurant && (
              <div className="text-xs text-slate-500">
                <span>Restaurant: </span>
                <strong className="text-slate-900 dark:text-white font-bold">
                  {activeRestaurant.name}
                </strong>
              </div>
            )}

            {/* Quick item pills */}
            <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
              {cartItems.map((item) => (
                <div key={item.customKey} className="flex justify-between text-xs">
                  <span className="text-slate-700 dark:text-slate-300 truncate max-w-[180px]">
                    {item.quantity}x {item.name}
                  </span>
                  <span className="font-semibold text-slate-900 dark:text-white shrink-0">
                    ₹{item.finalPrice * item.quantity}
                  </span>
                </div>
              ))}
            </div>

            {/* Bill Rows */}
            <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2 text-xs text-slate-600 dark:text-slate-300">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>₹{subtotal}</span>
              </div>
              {couponDiscount > 0 && (
                <div className="flex justify-between text-emerald-600 font-semibold">
                  <span>Discount ({appliedCouponCode})</span>
                  <span>-₹{couponDiscount}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Delivery</span>
                <span>{deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}</span>
              </div>
              {expressFee > 0 && (
                <div className="flex justify-between text-amber-600 font-semibold">
                  <span>Priority Delivery</span>
                  <span>+₹{expressFee}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Platform & Taxes</span>
                <span>₹{platformFee + taxes}</span>
              </div>
              {deliveryTip > 0 && (
                <div className="flex justify-between">
                  <span>Rider Tip</span>
                  <span>₹{deliveryTip}</span>
                </div>
              )}
              <div className="pt-2 border-t border-slate-200 dark:border-slate-700 flex justify-between items-center text-sm font-extrabold text-slate-900 dark:text-white">
                <span>TO PAY</span>
                <span className="text-base text-brand-500">₹{finalPayable}</span>
              </div>
            </div>

            {/* Place Order CTA */}
            {isLoggedIn ? (
              <button
                onClick={handlePlaceOrder}
                disabled={isPlacingOrder}
                className="w-full mt-2 py-4 px-6 rounded-2xl bg-brand-500 hover:bg-brand-600 active:scale-[0.98] disabled:opacity-75 text-white font-extrabold text-sm shadow-xl shadow-brand-500/30 flex items-center justify-center gap-2 transition"
              >
                {isPlacingOrder ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>Confirming Order...</span>
                  </>
                ) : (
                  <>
                    <Lock className="w-4 h-4" />
                    <span>Place Order • ₹{finalPayable}</span>
                  </>
                )}
              </button>
            ) : (
              <button
                onClick={() => {
                  showToast("Please login or register to place your order!", "warning");
                  openLoginModal(() => handlePlaceOrder());
                }}
                className="w-full mt-2 py-4 px-6 rounded-2xl bg-gradient-to-r from-brand-500 via-brand-600 to-amber-500 hover:from-brand-600 hover:to-amber-600 active:scale-[0.98] text-white font-extrabold text-sm shadow-xl shadow-brand-500/30 flex items-center justify-center gap-2 transition group"
              >
                <LogIn className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                <span>Login to Place Order • ₹{finalPayable}</span>
              </button>
            )}

            <p className="text-[10px] text-slate-400 text-center leading-tight">
              By placing the order, you agree to JGNBite's Terms of Service and Privacy Policy.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
