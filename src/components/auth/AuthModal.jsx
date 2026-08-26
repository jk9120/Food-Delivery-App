import React, { useState, useEffect, useRef } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import {
  X,
  User,
  Mail,
  Lock,
  Phone,
  ArrowRight,
  Sparkles,
  Eye,
  EyeOff,
  CheckCircle2,
  UtensilsCrossed,
  ShieldCheck,
  Zap,
  KeyRound,
  RotateCcw,
  ArrowLeft,
  Copy,
  Check
} from 'lucide-react';

export const AuthModal = () => {
  const {
    isAuthModalOpen,
    closeAuthModal,
    authModalMode,
    setAuthModalMode,
    login,
    signup,
    quickLogin,
    demoUsers
  } = useAuth();

  const { showToast } = useToast();

  // Step state: 'form' | 'otp'
  const [step, setStep] = useState('form');

  // Form states
  const [loginIdentifier, setLoginIdentifier] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  const [signupName, setSignupName] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [signupPhone, setSignupPhone] = useState('');
  const [signupPassword, setSignupPassword] = useState('');

  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  // OTP Verification states
  const [generatedOtp, setGeneratedOtp] = useState('');
  const [otpDigits, setOtpDigits] = useState(['', '', '', '']);
  const [pendingAuthData, setPendingAuthData] = useState(null);
  const [resendTimer, setResendTimer] = useState(30);
  const [copiedOtp, setCopiedOtp] = useState(false);
  const [otpError, setOtpError] = useState(false);

  const otpInputRefs = [useRef(null), useRef(null), useRef(null), useRef(null)];

  // Helper to generate a random 4-digit OTP (e.g. 1000 - 9999)
  const createRandomOtp = () => {
    return Math.floor(1000 + Math.random() * 9000).toString();
  };

  // Timer countdown for resend OTP
  useEffect(() => {
    let interval = null;
    if (step === 'otp' && resendTimer > 0) {
      interval = setInterval(() => {
        setResendTimer((prev) => (prev > 0 ? prev - 1 : 0));
      }, 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [step, resendTimer]);

  // Focus first OTP input when moving to OTP step
  useEffect(() => {
    if (step === 'otp') {
      setTimeout(() => {
        otpInputRefs[0]?.current?.focus();
      }, 150);
    }
  }, [step]);

  // Reset state when modal is closed
  const handleClose = () => {
    setStep('form');
    setErrorMessage('');
    setOtpDigits(['', '', '', '']);
    setPendingAuthData(null);
    setOtpError(false);
    closeAuthModal();
  };

  if (!isAuthModalOpen) return null;

  // Handle Login form submit -> Generate 4-digit OTP and show OTP screen
  const handleLoginSubmit = (e) => {
    e.preventDefault();
    setErrorMessage('');

    if (!loginIdentifier.trim()) {
      setErrorMessage('Please enter your email, mobile number, or name.');
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      // Generate a fresh dynamic 4-digit OTP every time
      const newOtp = createRandomOtp();
      setGeneratedOtp(newOtp);
      setPendingAuthData({
        type: 'login',
        identifier: loginIdentifier.trim(),
        password: loginPassword
      });
      setOtpDigits(['', '', '', '']);
      setOtpError(false);
      setResendTimer(30);
      setStep('otp');

      // Show toast with newly generated OTP
      showToast(`🔑 Your Login OTP is ${newOtp}`, 'info');
    }, 400);
  };

  // Handle Sign Up form submit -> Generate 4-digit OTP and show OTP screen
  const handleSignupSubmit = (e) => {
    e.preventDefault();
    setErrorMessage('');

    if (!signupName.trim()) {
      setErrorMessage('Please enter your full name.');
      return;
    }
    if (!signupEmail.trim() || !signupEmail.includes('@')) {
      setErrorMessage('Please enter a valid email address.');
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      // Generate a fresh dynamic 4-digit OTP every time
      const newOtp = createRandomOtp();
      setGeneratedOtp(newOtp);
      setPendingAuthData({
        type: 'signup',
        name: signupName.trim(),
        email: signupEmail.trim(),
        phone: signupPhone.trim() || '+91 98765 00000',
        password: signupPassword
      });
      setOtpDigits(['', '', '', '']);
      setOtpError(false);
      setResendTimer(30);
      setStep('otp');

      // Show toast with newly generated OTP
      showToast(`🎉 Your Registration OTP is ${newOtp}`, 'info');
    }, 400);
  };

  // Resend a brand new 4-digit OTP
  const handleResendOtp = () => {
    const newOtp = createRandomOtp();
    setGeneratedOtp(newOtp);
    setOtpDigits(['', '', '', '']);
    setOtpError(false);
    setErrorMessage('');
    setResendTimer(30);
    showToast(`🔄 New OTP generated: ${newOtp}`, 'success');
    otpInputRefs[0]?.current?.focus();
  };

  // Copy OTP to clipboard
  const handleCopyOtp = () => {
    if (generatedOtp) {
      navigator.clipboard?.writeText(generatedOtp);
      setCopiedOtp(true);
      showToast(`OTP ${generatedOtp} copied to clipboard!`, 'info');
      setTimeout(() => setCopiedOtp(false), 2000);
    }
  };

  // Auto-fill OTP for instant convenience
  const handleAutoFillOtp = () => {
    if (generatedOtp && generatedOtp.length === 4) {
      const digits = generatedOtp.split('');
      setOtpDigits(digits);
      setOtpError(false);
      setErrorMessage('');
      otpInputRefs[3]?.current?.focus();
    }
  };

  // Handle single digit input change
  const handleOtpDigitChange = (index, value) => {
    // Only accept numeric digit
    const cleaned = value.replace(/\D/g, '');
    if (!cleaned && value !== '') return;

    const singleDigit = cleaned.slice(-1);
    const newDigits = [...otpDigits];
    newDigits[index] = singleDigit;
    setOtpDigits(newDigits);
    setOtpError(false);
    setErrorMessage('');

    // If digit entered, focus next input box
    if (singleDigit && index < 3) {
      otpInputRefs[index + 1]?.current?.focus();
    }
  };

  // Handle backspace / key navigation
  const handleOtpKeyDown = (index, e) => {
    if (e.key === 'Backspace') {
      if (!otpDigits[index] && index > 0) {
        otpInputRefs[index - 1]?.current?.focus();
      }
    } else if (e.key === 'ArrowLeft' && index > 0) {
      otpInputRefs[index - 1]?.current?.focus();
    } else if (e.key === 'ArrowRight' && index < 3) {
      otpInputRefs[index + 1]?.current?.focus();
    }
  };

  // Handle paste in OTP inputs
  const handleOtpPaste = (e) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text').trim().replace(/\D/g, '');
    if (pastedData.length >= 4) {
      const digits = pastedData.slice(0, 4).split('');
      setOtpDigits(digits);
      setOtpError(false);
      setErrorMessage('');
      otpInputRefs[3]?.current?.focus();
    }
  };

  // Verify OTP and complete login / signup
  const handleVerifyOtp = (e) => {
    if (e) e.preventDefault();
    const enteredOtp = otpDigits.join('');

    if (enteredOtp.length < 4) {
      setErrorMessage('Please enter all 4 digits of the OTP.');
      setOtpError(true);
      return;
    }

    if (enteredOtp !== generatedOtp) {
      setErrorMessage(`Incorrect OTP! Please enter the correct 4-digit code (${generatedOtp}).`);
      setOtpError(true);
      return;
    }

    setIsLoading(true);
    setErrorMessage('');

    setTimeout(() => {
      setIsLoading(false);

      if (pendingAuthData?.type === 'login') {
        const res = login(pendingAuthData.identifier, pendingAuthData.password);
        if (res.success) {
          showToast(`Welcome back, ${res.user.name}! 👋`, 'success');
          handleClose();
          setLoginIdentifier('');
          setLoginPassword('');
        } else {
          setErrorMessage(res.message || 'Login failed. Please try again.');
        }
      } else if (pendingAuthData?.type === 'signup') {
        const res = signup({
          name: pendingAuthData.name,
          email: pendingAuthData.email,
          phone: pendingAuthData.phone,
          password: pendingAuthData.password
        });
        if (res.success) {
          showToast(`Account created! Welcome to JGNBite, ${res.user.name}! 🎉`, 'success');
          handleClose();
          setSignupName('');
          setSignupEmail('');
          setSignupPhone('');
          setSignupPassword('');
        } else {
          setErrorMessage(res.message || 'Sign up failed. Please try again.');
        }
      }
    }, 450);
  };

  const handleQuickDemoLogin = (user) => {
    quickLogin(user);
    showToast(`Logged in as ${user.name} 🚀`, 'success');
    handleClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-sm animate-in fade-in duration-200">
      {/* Backdrop click to close */}
      <div className="fixed inset-0" onClick={handleClose} />

      {/* Modal Card */}
      <div className="relative w-full max-w-md bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200/90 dark:border-slate-800 p-6 sm:p-7 z-10 animate-in zoom-in-95 duration-200 overflow-hidden max-h-[90vh] overflow-y-auto">
        
        {/* Background ambient gradient glow */}
        <div className="absolute -top-24 -right-24 w-48 h-48 rounded-full bg-brand-500/10 dark:bg-brand-500/20 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-48 h-48 rounded-full bg-amber-500/10 dark:bg-amber-500/20 blur-3xl pointer-events-none" />

        {/* Close Button */}
        <button
          onClick={handleClose}
          className="absolute top-5 right-5 w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-slate-900 dark:hover:text-white flex items-center justify-center transition"
          aria-label="Close modal"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Header Branding */}
        <div className="flex items-center gap-3 mb-5">
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-brand-600 to-amber-500 flex items-center justify-center text-white shadow-md shadow-brand-500/25">
            {step === 'otp' ? <KeyRound className="w-6 h-6 animate-pulse" /> : <UtensilsCrossed className="w-6 h-6" />}
          </div>
          <div>
            <h2 className="text-xl font-black tracking-tight text-slate-900 dark:text-white flex items-center gap-1">
              JGN<span className="text-brand-500">Bite</span>
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {step === 'otp'
                ? '4-Digit OTP Verification'
                : authModalMode === 'login'
                ? 'Login to order your favorite meal'
                : 'Join JGNBite for fast & fresh delivery'}
            </p>
          </div>
        </div>

        {/* STEP 1: LOGIN / SIGN UP FORMS */}
        {step === 'form' && (
          <>
            {/* Tabs: Login / Sign Up */}
            <div className="flex bg-slate-100 dark:bg-slate-800/80 p-1 rounded-2xl mb-5">
              <button
                type="button"
                onClick={() => {
                  setAuthModalMode('login');
                  setErrorMessage('');
                }}
                className={`flex-1 py-2 rounded-xl text-xs font-bold transition duration-200 ${
                  authModalMode === 'login'
                    ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm'
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                Login
              </button>
              <button
                type="button"
                onClick={() => {
                  setAuthModalMode('signup');
                  setErrorMessage('');
                }}
                className={`flex-1 py-2 rounded-xl text-xs font-bold transition duration-200 ${
                  authModalMode === 'signup'
                    ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm'
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                Sign Up
              </button>
            </div>

            {/* Error Alert Box */}
            {errorMessage && (
              <div className="mb-4 p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900 text-rose-600 dark:text-rose-400 text-xs font-semibold animate-in fade-in">
                {errorMessage}
              </div>
            )}

            {/* Login Form */}
            {authModalMode === 'login' ? (
              <form onSubmit={handleLoginSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                    Email / Mobile Number / Name
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                      <User className="w-4 h-4" />
                    </div>
                    <input
                      type="text"
                      placeholder="e.g. jgn@example.com or 9876543210"
                      value={loginIdentifier}
                      onChange={(e) => setLoginIdentifier(e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl text-xs sm:text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 transition"
                      required
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                      Password
                    </label>
                    <button
                      type="button"
                      onClick={() => showToast('Password reset OTP will be generated on login!', 'info')}
                      className="text-[11px] text-brand-500 hover:underline font-semibold"
                    >
                      Forgot password?
                    </button>
                  </div>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                      <Lock className="w-4 h-4" />
                    </div>
                    <input
                      type={showPassword ? 'text' : 'password'}
                      placeholder="Enter your password (e.g. password123)"
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      className="w-full pl-10 pr-10 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl text-xs sm:text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 transition"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-3 px-5 rounded-2xl bg-brand-500 hover:bg-brand-600 active:scale-[0.99] text-white font-extrabold text-xs sm:text-sm shadow-xl shadow-brand-500/25 flex items-center justify-center gap-2 transition duration-200 disabled:opacity-75"
                >
                  {isLoading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>Generating OTP...</span>
                    </>
                  ) : (
                    <>
                      <span>Login with OTP</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            ) : (
              /* Sign Up Form */
              <form onSubmit={handleSignupSubmit} className="space-y-3.5">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Full Name
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                      <User className="w-4 h-4" />
                    </div>
                    <input
                      type="text"
                      placeholder="e.g. JGN"
                      value={signupName}
                      onChange={(e) => setSignupName(e.target.value)}
                      className="w-full pl-10 pr-4 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl text-xs sm:text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Email Address
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                      <Mail className="w-4 h-4" />
                    </div>
                    <input
                      type="email"
                      placeholder="e.g. jgn@example.com"
                      value={signupEmail}
                      onChange={(e) => setSignupEmail(e.target.value)}
                      className="w-full pl-10 pr-4 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl text-xs sm:text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
                      required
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
                      placeholder="+91 98765 43210"
                      value={signupPhone}
                      onChange={(e) => setSignupPhone(e.target.value)}
                      className="w-full pl-10 pr-4 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl text-xs sm:text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Create Password
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                      <Lock className="w-4 h-4" />
                    </div>
                    <input
                      type={showPassword ? 'text' : 'password'}
                      placeholder="Choose a secure password"
                      value={signupPassword}
                      onChange={(e) => setSignupPassword(e.target.value)}
                      className="w-full pl-10 pr-10 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl text-xs sm:text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-3 px-5 rounded-2xl bg-brand-500 hover:bg-brand-600 active:scale-[0.99] text-white font-extrabold text-xs sm:text-sm shadow-xl shadow-brand-500/25 flex items-center justify-center gap-2 transition duration-200 disabled:opacity-75"
                >
                  {isLoading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>Generating OTP...</span>
                    </>
                  ) : (
                    <>
                      <span>Generate OTP & Register</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            )}

            {/* Quick Demo Test Accounts (1-Click Test) */}
            <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400 flex items-center gap-1">
                  <Zap className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                  1-Click Instant Demo Login:
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2">
                {demoUsers.map((u) => (
                  <button
                    key={u.id}
                    type="button"
                    onClick={() => handleQuickDemoLogin(u)}
                    className="p-2 rounded-xl bg-slate-50 dark:bg-slate-800 hover:bg-brand-50 dark:hover:bg-brand-950/40 hover:border-brand-500/50 border border-slate-200 dark:border-slate-700 text-left transition group"
                  >
                    <div className="w-6 h-6 rounded-full overflow-hidden mb-1 bg-brand-100 dark:bg-slate-700 flex items-center justify-center text-xs shrink-0">
                      {typeof u.avatar === 'string' && (u.avatar.startsWith('data:') || u.avatar.startsWith('http') || u.avatar.startsWith('/') || u.avatar.includes('.') || u.avatar.startsWith('@fs') || u.avatar.startsWith('blob:')) ? (
                        <img src={u.avatar} alt={u.name} className="w-full h-full object-cover" />
                      ) : (
                        <span>{u.avatar}</span>
                      )}
                    </div>
                    <div className="text-[11px] font-bold text-slate-900 dark:text-white truncate group-hover:text-brand-500">
                      {u.name.split(' ')[0]}
                    </div>
                    <div className="text-[9px] text-slate-400 truncate">
                      {u.tier.split(' ')[0]}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </>
        )}

        {/* STEP 2: 4-DIGIT DYNAMIC OTP VERIFICATION SCREEN */}
        {step === 'otp' && (
          <div className="space-y-5 animate-in fade-in slide-in-from-right-4 duration-300">
            {/* Back Button */}
            <button
              type="button"
              onClick={() => {
                setStep('form');
                setErrorMessage('');
                setOtpError(false);
              }}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-brand-500 transition mb-1"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back / Edit Details</span>
            </button>

            {/* OTP Generated Highlight Banner */}
            <div className="p-4 rounded-2xl bg-gradient-to-r from-brand-500/10 via-amber-500/10 to-brand-500/10 border border-brand-500/30 dark:border-brand-500/20 text-center relative overflow-hidden">
              <div className="text-[11px] uppercase tracking-wider font-extrabold text-brand-600 dark:text-brand-400 mb-1 flex items-center justify-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 animate-spin text-amber-500" />
                Your 4-Digit Verification OTP
              </div>

              {/* Digits Display */}
              <div className="flex items-center justify-center gap-2.5 my-2.5">
                {generatedOtp.split('').map((char, i) => (
                  <div
                    key={i}
                    className="w-11 h-12 rounded-xl bg-white dark:bg-slate-800 border-2 border-brand-500/50 shadow-md flex items-center justify-center text-xl font-black text-brand-600 dark:text-brand-400 tracking-wider animate-in zoom-in duration-200"
                  >
                    {char}
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-center gap-2 mt-2">
                <button
                  type="button"
                  onClick={handleAutoFillOtp}
                  className="inline-flex items-center gap-1 px-3 py-1 bg-brand-500 text-white rounded-lg text-[11px] font-bold shadow-sm hover:bg-brand-600 active:scale-95 transition"
                >
                  <Zap className="w-3 h-3 fill-white" />
                  Auto-Fill OTP
                </button>

                <button
                  type="button"
                  onClick={handleCopyOtp}
                  className="inline-flex items-center gap-1 px-2.5 py-1 bg-slate-200 dark:bg-slate-750 text-slate-700 dark:text-slate-200 rounded-lg text-[11px] font-semibold hover:bg-slate-300 dark:hover:bg-slate-700 active:scale-95 transition"
                >
                  {copiedOtp ? (
                    <>
                      <Check className="w-3 h-3 text-emerald-500" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-2">
                {pendingAuthData?.type === 'signup'
                  ? `OTP for registering ${pendingAuthData?.name || 'Account'}`
                  : `OTP for login ID: ${pendingAuthData?.identifier || 'User'}`}
              </p>
            </div>

            {/* Error Message */}
            {errorMessage && (
              <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900 text-rose-600 dark:text-rose-400 text-xs font-semibold animate-in fade-in">
                {errorMessage}
              </div>
            )}

            {/* Form with 4 individual OTP input boxes */}
            <form onSubmit={handleVerifyOtp} className="space-y-4">
              <div>
                <label className="block text-center text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">
                  Enter the 4-digit code above:
                </label>

                <div className="flex items-center justify-center gap-3" onPaste={handleOtpPaste}>
                  {otpDigits.map((digit, index) => (
                    <input
                      key={index}
                      ref={otpInputRefs[index]}
                      type="text"
                      inputMode="numeric"
                      pattern="[0-9]*"
                      maxLength={1}
                      value={digit}
                      onChange={(e) => handleOtpDigitChange(index, e.target.value)}
                      onKeyDown={(e) => handleOtpKeyDown(index, e)}
                      className={`w-12 h-14 text-center text-xl font-black rounded-2xl bg-slate-50 dark:bg-slate-800 border-2 transition focus:outline-none focus:ring-4 ${
                        otpError
                          ? 'border-rose-500 ring-rose-500/20 text-rose-600 dark:text-rose-400 animate-shake'
                          : digit
                          ? 'border-brand-500 ring-brand-500/20 text-slate-900 dark:text-white bg-white dark:bg-slate-700 shadow-sm'
                          : 'border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:border-brand-500 focus:ring-brand-500/20'
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Verify Button */}
              <button
                type="submit"
                disabled={isLoading || otpDigits.join('').length < 4}
                className="w-full py-3 px-5 rounded-2xl bg-brand-500 hover:bg-brand-600 active:scale-[0.99] text-white font-extrabold text-xs sm:text-sm shadow-xl shadow-brand-500/25 flex items-center justify-center gap-2 transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>Verifying OTP...</span>
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Verify OTP & {pendingAuthData?.type === 'signup' ? 'Complete Sign Up' : 'Log In'}</span>
                  </>
                )}
              </button>
            </form>

            {/* Resend OTP Section */}
            <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-slate-800 text-xs">
              <span className="text-slate-500 dark:text-slate-400">
                Didn't receive code?
              </span>

              <button
                type="button"
                onClick={handleResendOtp}
                className="font-bold text-brand-500 hover:text-brand-600 dark:hover:text-brand-400 inline-flex items-center gap-1 hover:underline transition"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Resend New OTP</span>
                {resendTimer > 0 && (
                  <span className="text-slate-400 text-[11px] font-normal">({resendTimer}s)</span>
                )}
              </button>
            </div>
          </div>
        )}

        {/* Security & Privacy note */}
        <div className="mt-4 flex items-center justify-center gap-1.5 text-[10px] text-slate-400 text-center">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
          <span>Your data is 100% safe & protected with JGNBite</span>
        </div>
      </div>
    </div>
  );
};
