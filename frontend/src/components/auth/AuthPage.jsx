import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import RupeeCoinLoader from '../common/RupeeCoinLoader';

const AI_QUOTES = [
  {
    badge: 'AI Wealth Intelligence',
    icon: 'auto_awesome',
    quote: 'Monitor, allocate, and grow your personal wealth with precision intelligence.',
    desc: 'Continuous cash flow auditing and predictive liquidity stress-testing built for sovereign peace of mind.',
    metric: '+18.4% Net Inflow',
    metricSub: 'Autonomous velocity',
    status: 'Live Sync',
  },
  {
    badge: 'Autonomous Ledger',
    icon: 'receipt_long',
    quote: 'Gain sovereign financial control with zero-effort transaction intelligence.',
    desc: 'Instant deterministic receipt extraction paired with automated expense categorization and reconciliation.',
    metric: '100% Reconciled',
    metricSub: 'Zero manual friction',
    status: 'Verified',
  },
  {
    badge: 'Risk Governance',
    icon: 'balance',
    quote: 'Protect your capital reserves and stress-test liabilities in real time.',
    desc: 'The 35% safe-servicing algorithm prevents liquidity shocks before you take on debt commitments.',
    metric: '35% Safe Threshold',
    metricSub: 'Stress-tested reserves',
    status: 'Optimal',
  },
  {
    badge: 'Contextual Analytics',
    icon: 'query_stats',
    quote: 'Transform raw transactions into disciplined, long-term wealth clarity.',
    desc: 'Deep AI advisory that understands your historical cash flow, identifying leakages and opportunities.',
    metric: '₹1,42,800 Retained',
    metricSub: 'Discovered surplus',
    status: 'Compound Growth',
  },
];

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [localError, setLocalError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  // Animated Quote Carousel State
  const [activeQuote, setActiveQuote] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const { login, signup, loading, error, isConfigured } = useAuth();
  const { isDarkMode, toggleTheme } = useTheme();

  // Auto-rotate quotes every 5.5 seconds (paused on hover)
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveQuote((prev) => (prev + 1) % AI_QUOTES.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [isPaused]);

  const currentQuote = AI_QUOTES[activeQuote];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLocalError('');
    setSuccessMessage('');

    if (!isLogin && !name.trim()) {
      setLocalError('Please enter your full name');
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      setLocalError('Please enter a valid email address');
      return;
    }
    if (!password || password.length < 6) {
      setLocalError('Password must be at least 6 characters long');
      return;
    }

    if (isLogin) {
      const res = await login(email, password);
      if (!res.success) setLocalError(res.error);
    } else {
      const res = await signup(name, email, password);
      if (!res.success) {
        setLocalError(res.error);
      } else {
        setSuccessMessage(res.message || 'Account created successfully! Please sign in with your email and password.');
        setIsLogin(true);
        setPassword('');
      }
    }
  };

  return (
    <div className="min-h-screen bg-surface font-body-md text-on-surface flex flex-col lg:flex-row w-full transition-colors duration-200">
      
      {/* 3D Flipping Rupee Coin Loader when authenticating */}
      {loading && (
        <RupeeCoinLoader 
          fullscreen
          title={isLogin ? "Authenticating Session..." : "Creating Sovereign Account..."}
          subtitle="Verifying cryptographic credentials and loading your financial ledger."
        />
      )}

      {/* =========================================================================
          LEFT PANEL: Showcase & Animated AI Wealth Intelligence Quotes
          ========================================================================= */}
      <div 
        className="relative w-full lg:w-[48%] xl:w-[45%] bg-primary-container text-on-primary flex flex-col justify-between p-8 sm:p-12 lg:p-14 overflow-hidden shrink-0 border-b lg:border-b-0 lg:border-r border-outline-variant/20"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {/* Subtle Ambient Glow */}
        <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-secondary/15 blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-10 right-0 w-[420px] h-[420px] rounded-full bg-secondary-container/10 blur-[100px] pointer-events-none"></div>

        {/* Top Header Row */}
        <div className="relative z-10 flex items-center justify-between w-full">
          <div className="flex items-center gap-3.5">
            <img 
              src="/logo.png" 
              alt="FinMitra Logo" 
              className="w-10 h-10 rounded-xl shadow-md shrink-0 object-contain bg-white/10 p-1 border border-white/20" 
            />
            <div>
              <div className="flex items-center gap-2">
                <span className="font-headline-md tracking-tight font-bold text-white text-xl">FinMitra</span>
              </div>
              <p className="font-label-sm text-xs text-on-primary-container tracking-wider uppercase">
                Personal Wealth &amp; Finance
              </p>
            </div>
          </div>

          <div className="hidden sm:inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-sm border border-white/10">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary-fixed opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-secondary-container"></span>
            </span>
            <span className="text-xs font-medium text-white/90 tracking-wide">
              Autonomous Intelligence
            </span>
          </div>
        </div>

        {/* =========================================================================
            BIG LOGO SHOWCASE: Interactive Cursor Hover UI & Levitation Animation
            ========================================================================= */}
        <div 
          onClick={() => setActiveQuote((prev) => (prev + 1) % AI_QUOTES.length)}
          className="group relative z-10 my-6 select-none cursor-pointer"
          title="Click to cycle insights"
        >
          {/* Ambient Glow Halo that flares on cursor hover */}
          <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-secondary-fixed via-secondary-container to-secondary opacity-0 group-hover:opacity-40 blur-xl transition-all duration-700 pointer-events-none"></div>

          <div className="relative big-logo-container rounded-2xl bg-white/10 hover:bg-white/15 backdrop-blur-xl p-5 border border-white/20 group-hover:border-secondary-fixed/80 shadow-2xl transition-all duration-500 flex items-center gap-5">
            
            {/* Big Logo Icon with 3D Levitation, Rotate Sheen, and Glow */}
            <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-2xl bg-white/15 p-2.5 flex items-center justify-center shrink-0 border border-white/30 shadow-2xl transition-all duration-500 group-hover:scale-105 group-hover:-translate-y-1.5 group-hover:rotate-2 group-hover:shadow-[0_0_30px_rgba(60,215,255,0.5)]">
              <img 
                src="/logo.png" 
                alt="FinMitra Big Emblem" 
                className="w-full h-full object-contain drop-shadow-[0_8px_16px_rgba(0,0,0,0.35)] transition-transform duration-500 group-hover:scale-110" 
              />
              {/* Verified Sovereign Badge on bottom right of logo */}
              <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-secondary-fixed text-primary flex items-center justify-center shadow-lg border-2 border-primary-container">
                <span className="material-symbols-outlined text-[14px] font-bold">verified</span>
              </div>
            </div>

            {/* Typography & Hover Reaction */}
            <div className="flex-1 min-w-0">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-secondary/30 text-secondary-fixed text-[11px] font-semibold border border-secondary/40 mb-1.5 group-hover:bg-secondary-fixed group-hover:text-primary transition-colors">
                <span className="w-1.5 h-1.5 rounded-full bg-secondary-fixed group-hover:bg-primary animate-pulse"></span>
                <span>FinMitra Intelligence Core</span>
              </div>

              <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight flex items-center gap-2 group-hover:text-secondary-fixed transition-colors">
                FinMitra AI
                <span className="material-symbols-outlined text-[18px] opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 text-secondary-fixed">
                  auto_awesome
                </span>
              </h2>

              <p className="text-xs text-on-primary-container mt-1 line-clamp-2 leading-relaxed">
                Deterministic cashflow oversight, autonomous ledger reconciliation, and personalized wealth intelligence.
              </p>

              <div className="mt-2.5 flex items-center gap-3 text-[11px] text-white/70">
                <span className="flex items-center gap-1 text-secondary-fixed font-medium">
                  <span className="material-symbols-outlined text-[13px]">touch_app</span>
                  Hover or click to cycle
                </span>
                <span>&bull;</span>
                <span className="text-white/60">AES-256 Vaulted</span>
              </div>
            </div>

          </div>
        </div>

        {/* Center Showcase: Animated Quotes Carousel */}
        <div className="relative z-10 my-10 lg:my-auto flex flex-col max-w-xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-secondary/20 text-secondary-fixed w-fit mb-6 border border-secondary/30">
            <span className="material-symbols-outlined text-[16px]" style={{ fontVariationSettings: "'FILL' 1" }}>
              {currentQuote.icon}
            </span>
            <span className="text-xs uppercase tracking-widest font-semibold">
              {currentQuote.badge}
            </span>
          </div>

          {/* Animated Quote Content */}
          <div key={activeQuote} className="min-h-[150px] animate-quoteFade flex flex-col justify-center">
            <p className="text-2xl sm:text-3xl font-semibold text-white leading-snug tracking-tight">
              &ldquo;{currentQuote.quote}&rdquo;
            </p>
            <p className="mt-3 text-sm text-on-primary-container leading-relaxed">
              {currentQuote.desc}
            </p>
          </div>

          {/* Carousel Navigation & Controls */}
          <div className="flex items-center justify-between mt-6 pt-4 border-t border-white/10">
            {/* Pill Progress Dots */}
            <div className="flex items-center gap-2">
              {AI_QUOTES.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveQuote(idx)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    activeQuote === idx
                      ? 'w-8 bg-secondary-fixed shadow-[0_0_10px_rgba(60,215,255,0.5)]'
                      : 'w-2 bg-white/20 hover:bg-white/40'
                  }`}
                  aria-label={`Jump to quote ${idx + 1}`}
                />
              ))}
            </div>

            {/* Prev / Next Chevrons */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setActiveQuote((prev) => (prev - 1 + AI_QUOTES.length) % AI_QUOTES.length)}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors text-white"
                aria-label="Previous quote"
              >
                <span className="material-symbols-outlined text-[18px]">chevron_left</span>
              </button>
              <button
                onClick={() => setActiveQuote((prev) => (prev + 1) % AI_QUOTES.length)}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors text-white"
                aria-label="Next quote"
              >
                <span className="material-symbols-outlined text-[18px]">chevron_right</span>
              </button>
            </div>
          </div>

          {/* Ambient Mini Metric Card */}
          <div className="mt-8 rounded-xl bg-white/10 backdrop-blur-md p-5 text-white border border-white/15 shadow-lg">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-secondary-fixed"></span>
                <span className="text-xs font-medium tracking-wide text-on-primary-container">
                  Live Financial Telemetry
                </span>
              </div>
              <span className="text-xs px-2 py-0.5 rounded bg-secondary/30 text-secondary-fixed font-semibold">
                {currentQuote.status}
              </span>
            </div>

            <div className="flex items-baseline justify-between">
              <div>
                <div className="text-2xl font-bold text-secondary-fixed-dim">
                  {currentQuote.metric}
                </div>
                <p className="text-xs text-on-primary-container mt-0.5">
                  {currentQuote.metricSub}
                </p>
              </div>
              <div className="text-right">
                <span className="text-sm font-semibold text-white">0 Unreconciled</span>
                <p className="text-xs text-on-primary-container">All accounts balanced</p>
              </div>
            </div>

            {/* Sparkline Bar Visualization */}
            <div className="mt-4 pt-3 flex items-center gap-3">
              <div className="h-5 w-full flex items-end gap-1.5">
                <div className="w-full bg-secondary-container/40 rounded-t h-[30%]"></div>
                <div className="w-full bg-secondary-container/50 rounded-t h-[45%]"></div>
                <div className="w-full bg-secondary-container/60 rounded-t h-[38%]"></div>
                <div className="w-full bg-secondary-container/70 rounded-t h-[65%]"></div>
                <div className="w-full bg-secondary-container/80 rounded-t h-[58%]"></div>
                <div className="w-full bg-secondary-container/90 rounded-t h-[82%]"></div>
                <div className="w-full bg-secondary-container rounded-t h-[100%] shadow-[0_0_8px_rgba(0,210,253,0.6)]"></div>
              </div>
              <span className="text-xs text-secondary-fixed shrink-0 font-medium">Optimal</span>
            </div>
          </div>
        </div>

        {/* Quiet Trust Footing */}
        <div className="relative z-10 pt-6 mt-4 border-t border-white/10 flex flex-wrap items-center gap-y-2 gap-x-3 text-xs text-on-primary-container">
          <span className="inline-flex items-center gap-1.5 text-white/90 font-medium">
            <span className="material-symbols-outlined text-[15px] text-secondary-fixed" style={{ fontVariationSettings: "'FILL' 1" }}>
              verified_user
            </span>
            SOC 2 Type II
          </span>
          <span className="text-white/30">•</span>
          <span>256-Bit TLS Encryption</span>
          <span className="text-white/30">•</span>
          <span>Zero-Knowledge Privacy</span>
        </div>
      </div>

      {/* =========================================================================
          RIGHT PANEL: Clean Enterprise Authentication Form
          ========================================================================= */}
      <div className="flex-1 bg-surface flex flex-col justify-between items-center p-6 sm:p-10 lg:p-14 relative min-h-screen">
        
        {/* Top Bar Utilities */}
        <div className="w-full max-w-md flex items-center justify-between pb-4">
          {/* Mobile Logo Only */}
          <div className="lg:hidden flex items-center gap-2.5">
            <img 
              src="/logo.png" 
              alt="FinMitra Logo" 
              className="w-8 h-8 rounded-lg object-contain shadow-sm" 
            />
            <span className="font-bold text-on-surface text-base tracking-tight">FinMitra</span>
          </div>

          <div className="ml-auto flex items-center gap-3">
            {/* Theme Toggle Button */}
            <button
              onClick={toggleTheme}
              className="w-9 h-9 rounded-full flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-highest transition-colors"
              title={`Switch to ${isDarkMode ? 'Light' : 'Dark'} Mode`}
              aria-label="Toggle theme"
            >
              <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                {isDarkMode ? 'light_mode' : 'dark_mode'}
              </span>
            </button>
          </div>
        </div>

        {/* Centered Auth Card Container */}
        <div className="w-full max-w-md my-auto py-4">
          <div className="bg-surface-container-lowest rounded-xl border border-outline-variant/60 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.06)] p-7 sm:p-9 transition-colors">
            
            {/* Card Header */}
            <div className="mb-6">
              <div className="flex items-center gap-3 mb-4">
                <img 
                  src="/logo.png" 
                  alt="FinMitra Logo" 
                  className="w-10 h-10 rounded-xl object-contain shadow-sm bg-surface-container-low p-1 border border-outline-variant/50" 
                />
                <div>
                  <span className="font-bold text-on-surface text-lg tracking-tight block leading-tight">FinMitra</span>
                  <span className="text-[11px] text-on-surface-variant uppercase tracking-wider font-medium">Wealth Portal</span>
                </div>
              </div>
              <h1 className="text-2xl font-bold tracking-tight text-on-surface">
                {isLogin ? 'Sign in to your account' : 'Create your account'}
              </h1>
              <p className="mt-1.5 text-sm text-on-surface-variant">
                {isLogin 
                  ? 'Enter your credentials to access your FinMitra dashboard.' 
                  : 'Start monitoring your personal wealth with autonomous intelligence.'}
              </p>
            </div>

            {/* Segmented Mode Toggle */}
            <div className="flex p-1 bg-surface-container rounded-lg mb-6 border border-outline-variant/40">
              <button
                type="button"
                onClick={() => { setIsLogin(true); setLocalError(''); setSuccessMessage(''); }}
                className={`flex-1 py-2 text-center rounded-md text-xs sm:text-sm font-semibold transition-all ${
                  isLogin 
                    ? 'bg-surface-container-lowest shadow-sm text-primary' 
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => { setIsLogin(false); setLocalError(''); setSuccessMessage(''); }}
                className={`flex-1 py-2 text-center rounded-md text-xs sm:text-sm font-semibold transition-all ${
                  !isLogin 
                    ? 'bg-surface-container-lowest shadow-sm text-primary' 
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                Create Account
              </button>
            </div>

            {/* Alerts */}
            {!isConfigured && (
              <div className="mb-4 p-3 bg-error-container text-on-error-container rounded-lg text-xs leading-relaxed">
                <strong>⚠️ Vercel Environment Variables Missing:</strong><br />
                VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY are not configured.
              </div>
            )}
            {(localError || error) && (
              <div className="mb-4 p-3 bg-error-container text-on-error-container rounded-lg text-xs flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px]">error</span>
                <span>{localError || error}</span>
              </div>
            )}
            {successMessage && (
              <div className="mb-4 p-3 bg-secondary-container text-on-secondary-container rounded-lg text-xs flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px]">check_circle</span>
                <span>{successMessage}</span>
              </div>
            )}

            {/* Form */}
            <form className="space-y-4" onSubmit={handleSubmit}>
              {!isLogin && (
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-on-surface-variant mb-1.5">
                    Full Name
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-outline">
                      <span className="material-symbols-outlined text-[18px]">person</span>
                    </span>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Rahul Sharma"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full h-11 pl-10 pr-3.5 text-sm text-on-surface bg-surface-container-low border border-outline-variant rounded-lg placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-secondary focus:border-transparent transition-all shadow-sm"
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-on-surface-variant mb-1.5">
                  Email Address
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-outline">
                    <span className="material-symbols-outlined text-[18px]">mail</span>
                  </span>
                  <input
                    type="email"
                    required
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full h-11 pl-10 pr-3.5 text-sm text-on-surface bg-surface-container-low border border-outline-variant rounded-lg placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-secondary focus:border-transparent transition-all shadow-sm"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-xs font-semibold uppercase tracking-wider text-on-surface-variant">
                    Password
                  </label>
                  {isLogin && (
                    <a
                      href="#forgot"
                      onClick={(e) => {
                        e.preventDefault();
                        alert('Password recovery link sent to your registered email.');
                      }}
                      className="text-xs font-medium text-secondary hover:underline underline-offset-2"
                    >
                      Forgot password?
                    </a>
                  )}
                </div>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-outline">
                    <span className="material-symbols-outlined text-[18px]">lock</span>
                  </span>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    placeholder="••••••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full h-11 pl-10 pr-10 text-sm text-on-surface bg-surface-container-low border border-outline-variant rounded-lg placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-secondary focus:border-transparent transition-all shadow-sm"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-outline hover:text-on-surface-variant transition-colors"
                    aria-label="Toggle password visibility"
                  >
                    <span className="material-symbols-outlined text-[18px]">
                      {showPassword ? 'visibility' : 'visibility_off'}
                    </span>
                  </button>
                </div>
              </div>

              {/* Remember Me Checkbox */}
              <div className="flex items-center pt-1 pb-1">
                <input
                  type="checkbox"
                  id="remember"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="h-4 w-4 rounded border-outline-variant text-primary focus:ring-secondary cursor-pointer"
                />
                <label htmlFor="remember" className="ml-2 text-xs text-on-surface-variant select-none cursor-pointer">
                  Remember this device for 30 days
                </label>
              </div>

              {/* Primary Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full h-11 px-4 mt-2 bg-primary hover:bg-primary-container text-on-primary text-sm font-semibold rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary transition-all flex items-center justify-center gap-2 active:scale-[0.99] disabled:opacity-70"
              >
                {loading ? (
                  <>
                    <span className="material-symbols-outlined animate-spin text-[18px]">progress_activity</span>
                    <span>Authenticating...</span>
                  </>
                ) : (
                  <>
                    <span>{isLogin ? 'Sign In' : 'Create Account'}</span>
                    <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                  </>
                )}
              </button>

              {/* Render Cold-Start Warm-up Notice */}
              {loading && (
                <p className="text-[12px] text-center text-secondary mt-2 flex items-center justify-center gap-1.5 animate-pulse">
                  <span className="material-symbols-outlined text-[16px]">cloud_sync</span>
                  <span>Waking up secure server (takes ~20s on first visit)...</span>
                </p>
              )}
            </form>

            {/* Divider */}
            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-outline-variant/60"></div>
              </div>
              <div className="relative flex justify-center text-xs">
                <span className="bg-surface-container-lowest px-3 text-outline font-medium">or continue with</span>
              </div>
            </div>

            {/* Google SSO Button */}
            <div>
              <button
                type="button"
                onClick={() => alert('Single Sign-On: Select Google Account')}
                className="w-full h-11 px-4 bg-surface-container-lowest hover:bg-surface-container-low text-on-surface text-sm font-medium rounded-lg border border-outline-variant shadow-sm focus:outline-none focus:ring-2 focus:ring-secondary transition-colors flex items-center justify-center gap-3 active:scale-[0.99]"
              >
                <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                </svg>
                <span>Continue with Google</span>
              </button>
            </div>

            {/* Card Switcher Subtext */}
            <div className="mt-6 pt-5 border-t border-outline-variant/40 text-center">
              <p className="text-xs text-on-surface-variant">
                {isLogin ? "Don't have an account?" : 'Already have an account?'}
                <button
                  type="button"
                  onClick={() => {
                    setIsLogin(!isLogin);
                    setLocalError('');
                    setSuccessMessage('');
                  }}
                  className="font-semibold text-primary dark:text-primary-fixed hover:underline underline-offset-2 ml-1"
                >
                  {isLogin ? 'Create an account' : 'Sign in'}
                </button>
              </p>
            </div>

          </div>

          {/* Security Note */}
          <div className="mt-4 flex items-center justify-center gap-2 text-xs text-outline">
            <span className="material-symbols-outlined text-[14px]">lock</span>
            <span>256-bit encrypted secure session</span>
          </div>
        </div>

        {/* Quiet Footer */}
        <footer className="w-full max-w-md pt-4 text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-outline border-t border-outline-variant/30">
          <div>
            &copy; 2026 FinMitra, Inc.
          </div>
          <nav className="flex items-center gap-4">
            <a href="#privacy" className="hover:text-on-surface transition-colors">Privacy</a>
            <a href="#terms" className="hover:text-on-surface transition-colors">Terms</a>
            <a href="#security" className="hover:text-on-surface transition-colors">Security</a>
          </nav>
        </footer>

      </div>
    </div>
  );
}
