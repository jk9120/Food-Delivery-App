import React, { createContext, useContext, useState, useCallback } from 'react';
import { CheckCircle2, AlertCircle, Info, X, AlertTriangle } from 'lucide-react';

const ToastContext = createContext();

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);

  const showToast = useCallback((message, type = 'success', duration = 3500) => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message, type }]);

    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, duration);
  }, []);

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      {/* Top Center Toast Notification Container for Mobile & All Devices */}
      <div className="fixed top-3 sm:top-5 inset-x-0 mx-auto z-[9999] flex flex-col items-center gap-2 pointer-events-none px-3 sm:px-4 max-w-lg w-full">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`pointer-events-auto flex items-center justify-between gap-2.5 sm:gap-3 px-3.5 py-2.5 sm:px-4 sm:py-3 rounded-2xl shadow-2xl border text-xs sm:text-sm font-semibold transition-all transform animate-in slide-in-from-top-4 fade-in duration-200 w-full sm:w-auto min-w-[280px] max-w-[94vw] sm:max-w-md backdrop-blur-xl ${
              toast.type === 'success'
                ? 'bg-emerald-950/95 text-emerald-100 border-emerald-500/40 shadow-emerald-950/50 ring-1 ring-emerald-500/20'
                : toast.type === 'error'
                ? 'bg-rose-950/95 text-rose-100 border-rose-500/40 shadow-rose-950/50 ring-1 ring-rose-500/20'
                : toast.type === 'warning'
                ? 'bg-amber-950/95 text-amber-100 border-amber-500/40 shadow-amber-950/50 ring-1 ring-amber-500/20'
                : 'bg-slate-900/95 text-slate-100 border-slate-700/80 shadow-slate-950/50 ring-1 ring-brand-500/30'
            }`}
          >
            <div className="flex items-center gap-2.5 min-w-0 flex-1">
              {toast.type === 'success' && (
                <div className="w-6 h-6 rounded-full bg-emerald-500/20 flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                </div>
              )}
              {toast.type === 'error' && (
                <div className="w-6 h-6 rounded-full bg-rose-500/20 flex items-center justify-center shrink-0">
                  <AlertCircle className="w-4 h-4 text-rose-400" />
                </div>
              )}
              {toast.type === 'warning' && (
                <div className="w-6 h-6 rounded-full bg-amber-500/20 flex items-center justify-center shrink-0">
                  <AlertTriangle className="w-4 h-4 text-amber-400" />
                </div>
              )}
              {toast.type === 'info' && (
                <div className="w-6 h-6 rounded-full bg-brand-500/20 flex items-center justify-center shrink-0">
                  <Info className="w-4 h-4 text-brand-400" />
                </div>
              )}
              <span className="leading-snug text-left line-clamp-2 break-words">{toast.message}</span>
            </div>
            <button
              onClick={() => removeToast(toast.id)}
              className="text-slate-400 hover:text-white p-1 sm:p-1.5 rounded-lg hover:bg-white/10 active:scale-95 transition-all shrink-0 ml-1"
              aria-label="Close notification"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
};

export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
};

