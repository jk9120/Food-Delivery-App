import React, { useState } from 'react';
import { VegBadge } from '../common/VegBadge';
import { X, Check } from 'lucide-react';

export const CustomizationModal = ({ dish, restaurant, isOpen, onClose, onConfirm }) => {
  if (!isOpen || !dish) return null;

  const portionSizes = dish.customizations?.portionSizes || [];
  const addons = dish.customizations?.addons || [];

  const [selectedSize, setSelectedSize] = useState(portionSizes[0] || null);
  const [selectedAddons, setSelectedAddons] = useState([]);

  const toggleAddon = (addon) => {
    setSelectedAddons((prev) => {
      const exists = prev.some((a) => a.name === addon.name);
      if (exists) {
        return prev.filter((a) => a.name !== addon.name);
      } else {
        return [...prev, addon];
      }
    });
  };

  const calculatedTotal =
    dish.price +
    (selectedSize?.price || 0) +
    selectedAddons.reduce((sum, a) => sum + (a.price || 0), 0);

  const handleAdd = () => {
    onConfirm(dish, restaurant, {
      size: selectedSize,
      addons: selectedAddons
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-150">
      <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-lg w-full shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="p-5 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <VegBadge isVeg={dish.isVeg} size="md" />
            <div>
              <h3 className="font-bold text-slate-900 dark:text-white text-base">
                Customize "{dish.name}"
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Base price: ₹{dish.price}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-500 hover:text-slate-900 dark:hover:text-white transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Customization Options */}
        <div className="overflow-y-auto p-5 space-y-6 flex-1">
          {/* Portion Size */}
          {portionSizes.length > 0 && (
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Select Size / Portion
                </span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-brand-50 dark:bg-brand-950/50 text-brand-600 dark:text-brand-400">
                  REQUIRED (1)
                </span>
              </div>
              <div className="space-y-2">
                {portionSizes.map((size) => {
                  const isSelected = selectedSize?.name === size.name;
                  return (
                    <button
                      key={size.name}
                      onClick={() => setSelectedSize(size)}
                      className={`w-full flex items-center justify-between p-3.5 rounded-2xl border transition text-left ${
                        isSelected
                          ? 'border-brand-500 bg-brand-50/60 dark:bg-brand-950/30 text-brand-700 dark:text-brand-300'
                          : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                            isSelected
                              ? 'border-brand-500 bg-brand-500'
                              : 'border-slate-400'
                          }`}
                        >
                          {isSelected && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                        </div>
                        <span className="text-sm font-semibold">{size.name}</span>
                      </div>
                      <span className="text-xs font-bold">
                        {size.price === 0 ? 'Free' : `+₹${size.price}`}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Add-ons & Extra Toppings */}
          {addons.length > 0 && (
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Add-ons & Toppings
                </span>
                <span className="text-[10px] font-bold text-slate-400">OPTIONAL</span>
              </div>
              <div className="space-y-2">
                {addons.map((addon) => {
                  const isSelected = selectedAddons.some((a) => a.name === addon.name);
                  return (
                    <button
                      key={addon.name}
                      onClick={() => toggleAddon(addon)}
                      className={`w-full flex items-center justify-between p-3.5 rounded-2xl border transition text-left ${
                        isSelected
                          ? 'border-brand-500 bg-brand-50/60 dark:bg-brand-950/30 text-brand-700 dark:text-brand-300'
                          : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-4 h-4 rounded-md border-2 flex items-center justify-center ${
                            isSelected
                              ? 'border-brand-500 bg-brand-500 text-white'
                              : 'border-slate-400'
                          }`}
                        >
                          {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                        </div>
                        <span className="text-sm font-semibold">{addon.name}</span>
                      </div>
                      <span className="text-xs font-bold">+₹{addon.price}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-850 flex items-center justify-between gap-4">
          <div>
            <span className="text-xs text-slate-500 dark:text-slate-400 block">TOTAL</span>
            <span className="text-lg font-extrabold text-slate-900 dark:text-white">
              ₹{calculatedTotal}
            </span>
          </div>
          <button
            onClick={handleAdd}
            className="px-6 py-3 rounded-2xl bg-brand-500 hover:bg-brand-600 active:scale-[0.98] text-white font-bold text-sm shadow-lg shadow-brand-500/25 transition"
          >
            Add Item to Cart
          </button>
        </div>
      </div>
    </div>
  );
};
