import React, { useState, useRef, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import {
  X,
  Camera,
  Upload,
  User,
  Phone,
  Mail,
  Trash2,
  Check,
  Sparkles,
  ShieldCheck,
  Smile,
  LogOut
} from 'lucide-react';

const PRESET_AVATARS = ['👨‍💼', '👩‍🍳', '🧑‍💻', '😋', '🍔', '🍕', '👑', '🌟', '🥑', '🥗', '🍱', '🍩', '🌮', '🍓'];

export const ProfileModal = () => {
  const { currentUser, isProfileModalOpen, setIsProfileModalOpen, updateUserProfile, logout } = useAuth();
  const { showToast } = useToast();
  const fileInputRef = useRef(null);

  const [previewAvatar, setPreviewAvatar] = useState(currentUser?.avatar || '👤');
  const [userName, setUserName] = useState(currentUser?.name || '');
  const [userPhone, setUserPhone] = useState(currentUser?.phone || '');
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (currentUser) {
      setPreviewAvatar(currentUser.avatar || '👤');
      setUserName(currentUser.name || '');
      setUserPhone(currentUser.phone || '');
    }
  }, [currentUser, isProfileModalOpen]);

  if (!isProfileModalOpen || !currentUser) return null;

  const isImageAvatar = (avatar) => {
    return (
      typeof avatar === 'string' &&
      (avatar.startsWith('data:') ||
        avatar.startsWith('http') ||
        avatar.startsWith('blob:') ||
        avatar.startsWith('/') ||
        avatar.includes('.') ||
        avatar.startsWith('@fs') ||
        avatar.startsWith('src/'))
    );
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Check size limit (e.g. max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      showToast('Image size should be under 5MB', 'warning');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setPreviewAvatar(reader.result);
      showToast('Photo loaded! Click Save to apply.', 'info');
    };
    reader.onerror = () => {
      showToast('Failed to read image file', 'error');
    };
    reader.readAsDataURL(file);
  };

  const handleRemovePhoto = () => {
    setPreviewAvatar(currentUser?.name?.charAt(0) || '👤');
  };

  const handleSave = (e) => {
    e.preventDefault();
    setIsSaving(true);

    setTimeout(() => {
      updateUserProfile({
        name: userName.trim() || currentUser.name,
        phone: userPhone.trim() || currentUser.phone,
        avatar: previewAvatar
      });
      setIsSaving(false);
      setIsProfileModalOpen(false);
      showToast('Profile photo & details updated! 📸🎉', 'success');
    }, 400);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-sm animate-in fade-in duration-200">
      {/* Backdrop */}
      <div className="fixed inset-0" onClick={() => setIsProfileModalOpen(false)} />

      {/* Modal Container */}
      <div className="relative w-full max-w-md bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200/90 dark:border-slate-800 p-6 sm:p-7 z-10 animate-in zoom-in-95 duration-200 max-h-[90vh] overflow-y-auto">
        {/* Close Button */}
        <button
          onClick={() => setIsProfileModalOpen(false)}
          className="absolute top-5 right-5 w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-slate-900 dark:hover:text-white flex items-center justify-center transition"
          aria-label="Close"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Title */}
        <div className="mb-5">
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <span>Profile Photo & Details</span>
            <Sparkles className="w-5 h-5 text-amber-500" />
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Upload your photo or choose an avatar for your JGNBite account
          </p>
        </div>

        <form onSubmit={handleSave} className="space-y-5">
          {/* Avatar Preview & Upload Area */}
          <div className="flex flex-col items-center justify-center p-5 rounded-3xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80">
            <div className="relative group mb-3">
              <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-brand-500/40 bg-gradient-to-tr from-brand-500 to-amber-500 flex items-center justify-center shadow-xl shadow-brand-500/20">
                {isImageAvatar(previewAvatar) ? (
                  <img
                    src={previewAvatar}
                    alt="User Profile"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <span className="text-4xl">{previewAvatar}</span>
                )}
              </div>

              {/* Quick Camera Overlay Button */}
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="absolute bottom-0 right-0 w-8 h-8 rounded-full bg-brand-500 hover:bg-brand-600 text-white flex items-center justify-center shadow-lg border-2 border-white dark:border-slate-900 transition active:scale-95"
                title="Upload Photo"
              >
                <Camera className="w-4 h-4" />
              </button>
            </div>

            {/* Hidden Native File Input */}
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              accept="image/*"
              className="hidden"
            />

            {/* Action Buttons */}
            <div className="flex items-center gap-2 mt-1">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-brand-500/10 hover:bg-brand-500/20 text-brand-600 dark:text-brand-400 text-xs font-bold transition"
              >
                <Upload className="w-3.5 h-3.5" />
                <span>Upload Device Photo</span>
              </button>

              {isImageAvatar(previewAvatar) && (
                <button
                  type="button"
                  onClick={handleRemovePhoto}
                  className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400 hover:bg-rose-100 text-xs font-semibold transition"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Remove</span>
                </button>
              )}
            </div>
          </div>

          {/* Quick Preset Avatars Picker */}
          <div>
            <label className="flex items-center gap-1.5 text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">
              <Smile className="w-3.5 h-3.5 text-amber-500" />
              <span>Or Choose Foodie Avatar Preset:</span>
            </label>
            <div className="grid grid-cols-7 gap-2">
              {PRESET_AVATARS.map((avatar) => {
                const isSelected = previewAvatar === avatar;
                return (
                  <button
                    key={avatar}
                    type="button"
                    onClick={() => setPreviewAvatar(avatar)}
                    className={`h-10 rounded-2xl flex items-center justify-center text-xl transition ${
                      isSelected
                        ? 'bg-brand-500/20 border-2 border-brand-500 scale-110 shadow-sm'
                        : 'bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 border border-slate-200/60 dark:border-slate-700'
                    }`}
                  >
                    {avatar}
                  </button>
                );
              })}
            </div>
          </div>

          {/* User Name & Info */}
          <div className="space-y-3 pt-2 border-t border-slate-100 dark:border-slate-800">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Your Full Name
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <User className="w-4 h-4" />
                </div>
                <input
                  type="text"
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  placeholder="Your Name"
                  className="w-full pl-10 pr-4 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl text-xs sm:text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-brand-500 font-medium"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Mobile Number
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <Phone className="w-4 h-4" />
                </div>
                <input
                  type="tel"
                  value={userPhone}
                  onChange={(e) => setUserPhone(e.target.value)}
                  placeholder="+91 98765 43210"
                  className="w-full pl-10 pr-4 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl text-xs sm:text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-brand-500 font-medium"
                />
              </div>
            </div>
          </div>

          {/* Submit & Cancel */}
          <div className="flex gap-2.5 pt-2">
            <button
              type="button"
              onClick={() => setIsProfileModalOpen(false)}
              className="flex-1 py-3 px-4 rounded-2xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 font-bold text-xs sm:text-sm transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSaving}
              className="flex-1 py-3 px-4 rounded-2xl bg-brand-500 hover:bg-brand-600 active:scale-95 text-white font-extrabold text-xs sm:text-sm shadow-xl shadow-brand-500/25 flex items-center justify-center gap-2 transition disabled:opacity-75"
            >
              {isSaving ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Saving...</span>
                </>
              ) : (
                <>
                  <Check className="w-4 h-4" />
                  <span>Save Profile</span>
                </>
              )}
            </button>
          </div>

          {/* Logout Section for Mobile & All Devices */}
          <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
            <button
              type="button"
              onClick={() => {
                setIsProfileModalOpen(false);
                logout();
                showToast('Logged out successfully. See you soon! 👋', 'info');
              }}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition group"
            >
              <LogOut className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
              <span>Log Out</span>
            </button>
            <span className="text-[11px] font-semibold text-slate-400">
              {currentUser?.tier || 'Foodie Member'}
            </span>
          </div>
        </form>
      </div>
    </div>
  );
};
