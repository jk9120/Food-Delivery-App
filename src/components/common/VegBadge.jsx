import React from 'react';

export const VegBadge = ({ isVeg, size = "md", showText = false }) => {
  const sizeClasses = {
    sm: "w-3.5 h-3.5 p-0.5",
    md: "w-4 h-4 p-0.5",
    lg: "w-5 h-5 p-1"
  };

  const dotSizeClasses = {
    sm: "w-1.5 h-1.5",
    md: "w-2 h-2",
    lg: "w-2.5 h-2.5"
  };

  return (
    <div className="inline-flex items-center gap-1.5 select-none">
      <div
        className={`border-2 flex items-center justify-center rounded-sm ${sizeClasses[size]} ${
          isVeg
            ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/40'
            : 'border-rose-600 bg-rose-50 dark:bg-rose-950/40'
        }`}
        title={isVeg ? "Pure Vegetarian" : "Non-Vegetarian"}
      >
        <div
          className={`rounded-full ${dotSizeClasses[size]} ${
            isVeg ? 'bg-emerald-600' : 'bg-rose-600'
          }`}
        />
      </div>
      {showText && (
        <span className={`text-xs font-semibold ${isVeg ? 'text-emerald-700 dark:text-emerald-400' : 'text-rose-700 dark:text-rose-400'}`}>
          {isVeg ? 'PURE VEG' : 'NON-VEG'}
        </span>
      )}
    </div>
  );
};
