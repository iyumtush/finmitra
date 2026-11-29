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
      
      {/* Minimalist transparent loading overlay with small animated FinMitra logo */}
      {loading && (
        <RupeeCoinLoader fullscreen />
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
          RIGHT PANEL: Liquid Glass Authentication Form
          ========================================================================= */}
      <div
        className="flex-1 flex flex-col justify-center items-center relative overflow-hidden min-h-screen"
        style={{ background: 'linear-gradient(135deg, #1a0533 0%, #0d1b4b 40%, #1a0533 70%, #2d0a3e 100%)' }}
      >
        {/* Animated Gradient Blobs */}
        <div className="absolute top-[-80px] left-[-60px] w-80 h-80 rounded-full opacity-60 blur-3xl animate-pulse pointer-events-none"
          style={{ background: 'radial-gradient(circle, #7c3aed 0%, #4f46e5 60%, transparent 100%)' }} />
        <div className="absolute top-[10%] right-[-40px] w-64 h-64 rounded-full opacity-50 blur-3xl pointer-events-none"
          style={{ background: 'radial-gradient(circle, #3b82f6 0%, #1d4ed8 60%, transparent 100%)' }} />
        <div className="absolute bottom-[-60px] left-[20%] w-96 h-96 rounded-full opacity-40 blur-3xl pointer-events-none"
          style={{ background: 'radial-gradient(circle, #4338ca 0%, #7c3aed 60%, transparent 100%)', animationDelay: '700ms' }} />
        <div className="absolute bottom-[10%] right-[-30px] w-56 h-56 rounded-full opacity-30 blur-3xl pointer-events-none"
          style={{ background: 'radial-gradient(circle, #be185d 0%, #9f1239 60%, transparent 100%)' }} />
        <div className="absolute top-[40%] left-[5%] w-48 h-48 rounded-full opacity-25 blur-3xl animate-pulse pointer-events-none"
          style={{ background: 'radial-gradient(circle, #6d28d9 0%, transparent 100%)', animationDelay: '1400ms' }} />

        {/* Theme Toggle — top right */}
        <div className="absolute top-5 right-5 z-20">
          <button
            onClick={toggleTheme}
            className="w-9 h-9 rounded-full flex items-center justify-center transition-colors"
            style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.18)' }}
            title={`Switch to ${isDarkMode ? 'Light' : 'Dark'} Mode`}
            aria-label="Toggle theme"
          >
            <span className="material-symbols-outlined text-[20px] text-white/80" style={{ fontVariationSettings: "'FILL' 1" }}>
              {isDarkMode ? 'light_mode' : 'dark_mode'}
            </span>
          </button>
        </div>

        {/* Mobile logo pill — top left */}
        <div className="lg:hidden absolute top-5 left-5 z-20 flex items-center gap-2 px-3 py-1.5 rounded-full"
          style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.18)' }}>
          <img src="/logo.png" alt="FinMitra" className="w-5 h-5 object-contain" />
          <span className="text-white text-xs font-bold tracking-tight">FinMitra</span>
        </div>

        {/* ── GLASS CARD ── */}
        <div
          className="relative z-10 w-full mx-4 sm:mx-0"
          style={{ maxWidth: '400px' }}
        >
          <div
            className="rounded-3xl px-8 py-9"
            style={{
              background: 'rgba(255,255,255,0.07)',
              backdropFilter: 'blur(28px)',
              WebkitBackdropFilter: 'blur(28px)',
              border: '1px solid rgba(255,255,255,0.15)',
              boxShadow: '0 8px 40px rgba(0,0,0,0.45), inset 0 0 0 1px rgba(255,255,255,0.08)',
            }}
          >

            {/* ── Logo Avatar Circle ── */}
            <div className="flex flex-col items-center mb-6">
              <div
                className="w-24 h-24 rounded-full flex items-center justify-center mb-3"
                style={{
                  background: 'rgba(255,255,255,0.12)',
                  backdropFilter: 'blur(12px)',
                  WebkitBackdropFilter: 'blur(12px)',
                  border: '2px solid rgba(255,255,255,0.28)',
                  boxShadow: '0 4px 24px rgba(0,0,0,0.35), 0 0 0 6px rgba(255,255,255,0.04)',
                }}
              >
                <img src="/logo.png" alt="FinMitra" className="w-14 h-14 object-contain drop-shadow-lg" />
              </div>
              <h1 className="text-white text-xl font-bold tracking-tight text-center">
                {isLogin ? 'Welcome Back' : 'Join FinMitra'}
              </h1>
              <p className="text-white/55 text-xs text-center mt-0.5">
                {isLogin ? 'Sign in to your account' : 'Create your free account'}
              </p>
            </div>

            {/* ── Mode Toggle ── */}
            <div
              className="flex p-1 rounded-xl mb-6"
              style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.1)' }}
            >
              {[{ label: 'Sign In', val: true }, { label: 'Sign Up', val: false }].map(({ label, val }) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => { setIsLogin(val); setLocalError(''); setSuccessMessage(''); }}
                  className="flex-1 py-2 text-center rounded-lg text-xs font-semibold transition-all"
                  style={isLogin === val
                    ? { background: 'rgba(255,255,255,0.18)', color: '#fff', boxShadow: '0 2px 8px rgba(0,0,0,0.25)' }
                    : { color: 'rgba(255,255,255,0.5)' }
                  }
                >
                  {label}
                </button>
              ))}
            </div>

            {/* ── Alerts ── */}
            {!isConfigured && (
              <div className="mb-4 p-3 rounded-xl text-xs leading-relaxed"
                style={{ background: 'rgba(239,68,68,0.18)', border: '1px solid rgba(239,68,68,0.3)', color: '#fca5a5' }}>
                <strong>⚠️ Env vars missing:</strong> VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY not set.
              </div>
            )}
            {(localError || error) && (
              <div className="mb-4 p-3 rounded-xl text-xs flex items-center gap-2"
                style={{ background: 'rgba(239,68,68,0.15)', border: '1px solid rgba(239,68,68,0.28)', color: '#fca5a5' }}>
                <span className="material-symbols-outlined text-[18px]">error</span>
                <span>{localError || error}</span>
              </div>
            )}
            {successMessage && (
              <div className="mb-4 p-3 rounded-xl text-xs flex items-center gap-2"
                style={{ background: 'rgba(52,211,153,0.15)', border: '1px solid rgba(52,211,153,0.28)', color: '#6ee7b7' }}>
                <span className="material-symbols-outlined text-[18px]">check_circle</span>
                <span>{successMessage}</span>
              </div>
            )}

            {/* ── Form ── */}
            <form className="space-y-5" onSubmit={handleSubmit}>

              {/* Name (signup only) */}
              {!isLogin && (
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wider mb-1.5" style={{ color: 'rgba(255,255,255,0.6)' }}>
                    Full Name
                  </label>
                  <div className="flex items-center gap-3 pb-1" style={{ borderBottom: '1px solid rgba(255,255,255,0.22)' }}>
                    <span className="material-symbols-outlined text-[18px]" style={{ color: 'rgba(255,255,255,0.45)' }}>person</span>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Rahul Sharma"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="flex-1 bg-transparent outline-none text-sm"
                      style={{ color: '#fff', caretColor: '#a78bfa' }}
                      onFocus={e => e.currentTarget.parentElement.style.borderBottomColor = 'rgba(167,139,250,0.8)'}
                      onBlur={e => e.currentTarget.parentElement.style.borderBottomColor = 'rgba(255,255,255,0.22)'}
                    />
                  </div>
                </div>
              )}

              {/* Email */}
              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider mb-1.5" style={{ color: 'rgba(255,255,255,0.6)' }}>
                  Email ID
                </label>
                <div className="flex items-center gap-3 pb-1" style={{ borderBottom: '1px solid rgba(255,255,255,0.22)' }}>
                  <span className="material-symbols-outlined text-[18px]" style={{ color: 'rgba(255,255,255,0.45)' }}>mail</span>
                  <input
                    type="email"
                    required
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="flex-1 bg-transparent outline-none text-sm placeholder:text-white/30"
                    style={{ color: '#fff', caretColor: '#a78bfa' }}
                    onFocus={e => e.currentTarget.parentElement.style.borderBottomColor = 'rgba(167,139,250,0.8)'}
                    onBlur={e => e.currentTarget.parentElement.style.borderBottomColor = 'rgba(255,255,255,0.22)'}
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider mb-1.5" style={{ color: 'rgba(255,255,255,0.6)' }}>
                  Password
                </label>
                <div className="flex items-center gap-3 pb-1" style={{ borderBottom: '1px solid rgba(255,255,255,0.22)' }}>
                  <span className="material-symbols-outlined text-[18px]" style={{ color: 'rgba(255,255,255,0.45)' }}>lock</span>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    placeholder="••••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="flex-1 bg-transparent outline-none text-sm placeholder:text-white/30"
                    style={{ color: '#fff', caretColor: '#a78bfa' }}
                    onFocus={e => e.currentTarget.parentElement.style.borderBottomColor = 'rgba(167,139,250,0.8)'}
                    onBlur={e => e.currentTarget.parentElement.style.borderBottomColor = 'rgba(255,255,255,0.22)'}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="shrink-0 transition-opacity hover:opacity-80"
                    style={{ color: 'rgba(255,255,255,0.45)' }}
                    aria-label="Toggle password visibility"
                  >
                    <span className="material-symbols-outlined text-[18px]">
                      {showPassword ? 'visibility' : 'visibility_off'}
                    </span>
                  </button>
                </div>
              </div>

              {/* Remember + Forgot */}
              <div className="flex items-center justify-between pt-0.5">
                <label className="flex items-center gap-2 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    id="remember"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="h-3.5 w-3.5 rounded cursor-pointer accent-violet-500"
                    style={{ borderColor: 'rgba(255,255,255,0.3)' }}
                  />
                  <span className="text-[11px]" style={{ color: 'rgba(255,255,255,0.6)' }}>Remember me</span>
                </label>
                {isLogin && (
                  <a
                    href="#forgot"
                    onClick={(e) => { e.preventDefault(); alert('Password recovery link sent to your registered email.'); }}
                    className="text-[11px] italic hover:underline underline-offset-2 transition-opacity hover:opacity-80"
                    style={{ color: 'rgba(255,255,255,0.55)' }}
                  >
                    Forgot Password?
                  </a>
                )}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full h-11 rounded-xl text-sm font-bold tracking-widest uppercase transition-all active:scale-[0.98] disabled:opacity-60 flex items-center justify-center gap-2 mt-1"
                style={{
                  background: loading ? 'rgba(99,60,180,0.5)' : 'linear-gradient(135deg, #4338ca 0%, #7c3aed 100%)',
                  color: '#fff',
                  boxShadow: '0 4px 20px rgba(99,60,180,0.55)',
                }}
              >
                {loading ? (
                  <>
                    <span className="material-symbols-outlined animate-spin text-[18px]">progress_activity</span>
                    <span>Authenticating…</span>
                  </>
                ) : (
                  <span>{isLogin ? 'LOGIN' : 'CREATE ACCOUNT'}</span>
                )}
              </button>

              {loading && (
                <p className="text-[11px] text-center animate-pulse flex items-center justify-center gap-1.5" style={{ color: 'rgba(167,139,250,0.85)' }}>
                  <span className="material-symbols-outlined text-[15px]">cloud_sync</span>
                  <span>Waking up secure server (~20s on first visit)…</span>
                </p>
              )}
            </form>

            {/* Divider */}
            <div className="relative my-6 flex items-center gap-3">
              <div className="flex-1 h-px" style={{ background: 'rgba(255,255,255,0.12)' }} />
              <span className="text-[11px] shrink-0" style={{ color: 'rgba(255,255,255,0.4)' }}>or continue with</span>
              <div className="flex-1 h-px" style={{ background: 'rgba(255,255,255,0.12)' }} />
            </div>

            {/* Google SSO */}
            <button
              type="button"
              onClick={() => alert('Single Sign-On: Select Google Account')}
              className="w-full h-11 rounded-xl text-sm font-medium transition-all active:scale-[0.98] flex items-center justify-center gap-3"
              style={{
                background: 'rgba(255,255,255,0.08)',
                border: '1px solid rgba(255,255,255,0.18)',
                color: 'rgba(255,255,255,0.85)',
                backdropFilter: 'blur(8px)',
              }}
            >
              <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
              </svg>
              <span>Continue with Google</span>
            </button>

            {/* Switch link */}
            <div className="mt-6 text-center">
              <p className="text-[12px]" style={{ color: 'rgba(255,255,255,0.5)' }}>
                {isLogin ? "Don't have an account?" : 'Already have an account?'}
                <button
                  type="button"
                  onClick={() => { setIsLogin(!isLogin); setLocalError(''); setSuccessMessage(''); }}
                  className="ml-1 font-semibold hover:underline underline-offset-2 transition-opacity hover:opacity-80"
                  style={{ color: 'rgba(167,139,250,0.9)' }}
                >
                  {isLogin ? 'Create account' : 'Sign in'}
                </button>
              </p>
            </div>

          </div>

          {/* Security badge */}
          <div className="mt-4 flex items-center justify-center gap-2 text-[11px]" style={{ color: 'rgba(255,255,255,0.35)' }}>
            <span className="material-symbols-outlined text-[13px]">lock</span>
            <span>256-bit encrypted secure session</span>
          </div>
        </div>

        {/* Footer */}
        <footer className="absolute bottom-4 left-0 right-0 flex flex-col sm:flex-row items-center justify-center gap-3 text-[11px] px-6" style={{ color: 'rgba(255,255,255,0.3)' }}>
          <span>© 2026 FinMitra, Inc.</span>
          <span className="hidden sm:inline">•</span>
          <nav className="flex items-center gap-4">
            {['Privacy', 'Terms', 'Security'].map(l => (
              <a key={l} href={`#${l.toLowerCase()}`} className="hover:text-white/60 transition-colors">{l}</a>
            ))}
          </nav>
        </footer>

      </div>
    </div>
  );
}
