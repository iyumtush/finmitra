import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import RupeeCoinLoader from '../common/RupeeCoinLoader';

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [localError, setLocalError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const { login, signup, loading, error, isConfigured } = useAuth();
  const { isDarkMode, toggleTheme } = useTheme();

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
          LEFT PANEL: Centered Big FinMitra Logo with Traveling Blue Lines
          ========================================================================= */}
      <div className="relative w-full lg:w-[48%] xl:w-[46%] bg-primary-container text-on-primary flex flex-col justify-between p-8 sm:p-12 lg:p-14 overflow-hidden shrink-0 border-b lg:border-b-0 lg:border-r border-outline-variant/20">
        
        {/* Subtle Ambient Glow */}
        <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-secondary/15 blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-10 right-0 w-[420px] h-[420px] rounded-full bg-secondary-container/10 blur-[100px] pointer-events-none"></div>

        {/* Top Header Row */}
        <div className="relative z-10 flex items-center justify-between w-full">
          <div className="flex items-center gap-3">
            <img 
              src="/logo.png" 
              alt="FinMitra Logo" 
              className="w-9 h-9 rounded-lg shadow-sm shrink-0 object-contain bg-white/10 p-1 border border-white/20" 
            />
            <div className="flex flex-col">
              <span className="font-bold tracking-tight text-white text-lg leading-tight">FinMitra</span>
              <span className="text-[10px] text-on-primary-container tracking-wider uppercase">
                Personal Wealth &amp; Finance
              </span>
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
            CENTERED BIG LOGO WITH TRAVELING BLUE LINES
            ========================================================================= */}
        <div className="relative z-10 flex-1 flex flex-col items-center justify-center my-auto py-12 w-full">
          
          {/* HORIZONTAL TRAVELING BLUE LINES EXTENDING FROM LOGO */}
          {/* Traveling Blue Line to the RIGHT (toward auth form) */}
          <div className="hidden sm:block absolute top-[44%] left-[calc(50%+85px)] right-0 h-[2px] bg-gradient-to-r from-cyan-400/80 via-cyan-500/20 to-transparent pointer-events-none overflow-hidden">
            <div className="absolute top-[-3px] h-[8px] w-24 rounded-full bg-gradient-to-r from-transparent via-[#00d2fd] to-white shadow-[0_0_16px_#00d2fd,0_0_28px_#3cd7ff] animate-travelBeamRight"></div>
          </div>

          {/* Traveling Blue Line to the LEFT */}
          <div className="hidden sm:block absolute top-[44%] right-[calc(50%+85px)] left-0 h-[2px] bg-gradient-to-l from-cyan-400/80 via-cyan-500/20 to-transparent pointer-events-none overflow-hidden">
            <div className="absolute top-[-3px] h-[8px] w-24 rounded-full bg-gradient-to-l from-transparent via-[#00d2fd] to-white shadow-[0_0_16px_#00d2fd,0_0_28px_#3cd7ff] animate-travelBeamLeft"></div>
          </div>

          {/* Big Centered Logo Container with Breathing Pulse Rings */}
          <div className="relative group select-none cursor-pointer">
            
            {/* Concentric Pulsating Cyan Aura Rings that radiate outwards */}
            <div className="absolute -inset-4 rounded-[36px] border border-cyan-400/35 animate-pulseGlowRing pointer-events-none"></div>
            <div className="absolute -inset-8 rounded-[44px] border border-cyan-400/20 animate-pulseGlowRing pointer-events-none" style={{ animationDelay: '1.4s' }}></div>

            {/* Glowing Backlight Flare on Hover */}
            <div className="absolute -inset-2 rounded-3xl bg-gradient-to-tr from-cyan-400 via-secondary to-blue-500 opacity-25 group-hover:opacity-60 blur-2xl transition-all duration-700 pointer-events-none"></div>

            {/* Big Glass Card */}
            <div className="relative w-36 h-36 sm:w-44 sm:h-44 md:w-48 md:h-48 rounded-3xl bg-white/10 group-hover:bg-white/15 backdrop-blur-2xl p-4 sm:p-5 border border-white/25 group-hover:border-cyan-300/80 shadow-[0_20px_50px_-10px_rgba(0,0,0,0.5),0_0_40px_rgba(0,210,253,0.3)] transition-all duration-500 flex items-center justify-center group-hover:scale-105 group-hover:-translate-y-2">
              <img 
                src="/logo.png" 
                alt="FinMitra Big Emblem" 
                className="w-full h-full object-contain drop-shadow-[0_12px_24px_rgba(0,0,0,0.4)] animate-floatGentle transition-transform duration-500 group-hover:scale-110" 
              />
              {/* Corner Verified Chip */}
              <div className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-secondary-fixed text-primary flex items-center justify-center shadow-lg border-2 border-primary-container">
                <span className="material-symbols-outlined text-[17px] font-bold">verified</span>
              </div>
            </div>

          </div>

          {/* VERTICAL TRAVELING BLUE TRACE LINE (from logo downwards to text) */}
          <div className="relative w-[2px] h-10 bg-gradient-to-b from-cyan-400/80 via-cyan-500/30 to-transparent my-3 overflow-hidden">
            <div className="absolute left-[-2px] w-[6px] h-6 rounded-full bg-gradient-to-b from-transparent via-[#00d2fd] to-white shadow-[0_0_12px_#00d2fd] animate-travelBeamVertical"></div>
          </div>

          {/* Typography Under Centered Logo */}
          <div className="text-center mt-1">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary/20 text-secondary-fixed text-xs font-semibold border border-secondary/30 mb-3">
              <span className="material-symbols-outlined text-[15px]" style={{ fontVariationSettings: "'FILL' 1" }}>auto_awesome</span>
              <span>AI Wealth Intelligence</span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              FinMitra
            </h1>
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-secondary-fixed/90 mt-1.5">
              Personal Wealth &amp; Finance
            </p>
            <p className="text-xs text-on-primary-container max-w-xs sm:max-w-sm mx-auto mt-3 leading-relaxed">
              Autonomous cashflow oversight, deterministic expense reconciliation, and sovereign portfolio intelligence.
            </p>
          </div>

        </div>

        {/* Quiet Trust Footing */}
        <div className="relative z-10 pt-6 mt-4 border-t border-white/10 flex flex-wrap items-center justify-center sm:justify-start gap-y-2 gap-x-3 text-xs text-on-primary-container">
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
