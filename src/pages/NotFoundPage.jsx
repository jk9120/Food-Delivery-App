import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Home, ArrowLeft } from 'lucide-react';

export const NotFoundPage = () => {
  const navigate = useNavigate();

  return (
    <div className="max-w-7xl mx-auto px-4 py-24 text-center">
      <div className="w-24 h-24 mx-auto rounded-full bg-brand-50 dark:bg-brand-950/60 text-brand-500 flex items-center justify-center text-4xl mb-4">
        🍕
      </div>
      <h1 className="text-4xl sm:text-5xl font-black text-slate-900 dark:text-white mb-3">
        404 - Page Not Found
      </h1>
      <p className="text-slate-500 max-w-md mx-auto text-sm sm:text-base mb-8 leading-relaxed">
        Oops! Looks like this delivery route took a wrong turn. The page you are looking for has been eaten or relocated.
      </p>
      <div className="flex items-center justify-center gap-3">
        <button
          onClick={() => navigate(-1)}
          className="px-5 py-3 rounded-2xl border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-bold text-xs sm:text-sm hover:bg-slate-100 dark:hover:bg-slate-800 transition flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Go Back</span>
        </button>
        <button
          onClick={() => navigate('/')}
          className="px-6 py-3 rounded-2xl bg-brand-500 hover:bg-brand-600 text-white font-bold text-xs sm:text-sm shadow-xl shadow-brand-500/25 transition flex items-center gap-2"
        >
          <Home className="w-4 h-4" />
          <span>Return Home</span>
        </button>
      </div>
    </div>
  );
};
