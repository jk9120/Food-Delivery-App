import React from 'react';
import { Star } from 'lucide-react';

export const RatingBadge = ({ rating, size = "md", showTotal = null }) => {
  const isHighRating = rating >= 4.0;
  
  const sizeClasses = {
    sm: "text-xs px-1.5 py-0.5 gap-1",
    md: "text-xs px-2 py-0.5 gap-1 font-bold",
    lg: "text-sm px-2.5 py-1 gap-1.5 font-bold"
  };

  const iconSizes = {
    sm: 11,
    md: 13,
    lg: 15
  };

  return (
    <div className="inline-flex items-center gap-1.5">
      <span
        className={`inline-flex items-center rounded-lg shadow-sm text-white ${sizeClasses[size]} ${
          isHighRating ? 'bg-emerald-600' : 'bg-amber-600'
        }`}
      >
        <span>{rating ? rating.toFixed(1) : "New"}</span>
        <Star size={iconSizes[size]} className="fill-white" />
      </span>
      {showTotal && (
        <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
          ({showTotal})
        </span>
      )}
    </div>
  );
};
