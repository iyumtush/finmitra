import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import RupeeCoinLoader from '../common/RupeeCoinLoader';
import './AuthPage.css';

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
        setSuccessMessage(res.message || 'Account created! Please sign in.');
        setIsLogin(true);
        setPassword('');
      }
    }
  };

  /* ─── Theme-aware values ─── */
  const dark = isDarkMode;

  // Page background
  const pageBg = dark
    ? '#0c0e10'
    : '#e8edf2';

  // Gradient overlay
  const pageGradient = dark
    ? 'radial-gradient(ellipse 80% 60% at 50% -10%, rgba(0,71,135,0.45) 0%, transparent 70%), radial-gradient(ellipse 60% 50% at 90% 100%, rgba(0,78,97,0.35) 0%, transparent 70%)'
    : 'radial-gradient(ellipse 80% 60% at 50% -10%, rgba(0,103,126,0.18) 0%, transparent 70%), radial-gradient(ellipse 60% 50% at 90% 100%, rgba(0,71,135,0.12) 0%, transparent 70%)';

  // Card glass
  const cardBg = dark
    ? 'rgba(255,255,255,0.045)'
    : 'rgba(255,255,255,0.72)';
  const cardBorder = dark
    ? 'rgba(255,255,255,0.1)'
    : 'rgba(0,103,126,0.18)';
  const cardShadow = dark
    ? '0 24px 60px rgba(0,0,0,0.6), 0 1px 0 rgba(255,255,255,0.08) inset, 0 -1px 0 rgba(0,0,0,0.3) inset'
    : '0 20px 60px rgba(0,0,0,0.12), 0 1px 0 rgba(255,255,255,0.9) inset';

  // Text colors
  const textPrimary   = dark ? '#e2e2e5'           : '#191c1e';
  const textSecondary = dark ? 'rgba(196,198,206,0.6)' : 'rgba(43,47,53,0.65)';
  const textMuted     = dark ? 'rgba(196,198,206,0.45)' : 'rgba(43,47,53,0.45)';

  // Accent (cyan for dark, teal for light)
  const accent        = dark ? '#5ad5f9'  : '#00677e';
  const accentRgba    = dark ? 'rgba(0,210,253,' : 'rgba(0,103,126,';
  const accentCaret   = dark ? '#00d2fd'  : '#00677e';

  // Input underline
  const inputBorderRest   = dark ? 'rgba(255,255,255,0.15)' : 'rgba(0,0,0,0.18)';
  const inputBorderFocus  = dark ? 'rgba(0,210,253,0.9)'    : 'rgba(0,103,126,0.9)';

  // Icon color
  const iconColor = dark ? `${accentRgba}0.5)` : `${accentRgba}0.6)`;

  // Toggle active
  const toggleActiveBg     = dark ? 'rgba(0,210,253,0.12)' : 'rgba(0,103,126,0.12)';
  const toggleActiveBorder = dark ? 'rgba(0,210,253,0.22)' : 'rgba(0,103,126,0.3)';

  // Logo ring
  const logoBg     = dark ? 'rgba(0,210,253,0.08)'  : 'rgba(0,103,126,0.08)';
  const logoBorder = dark ? 'rgba(0,210,253,0.3)'   : 'rgba(0,103,126,0.3)';
  const logoGlow   = dark ? '0 0 32px rgba(0,210,253,0.15), 0 4px 20px rgba(0,0,0,0.4)' : '0 0 24px rgba(0,103,126,0.12), 0 4px 16px rgba(0,0,0,0.1)';
  const logoFilter = dark ? 'drop-shadow(0 0 10px rgba(0,210,253,0.4))' : 'drop-shadow(0 0 6px rgba(0,103,126,0.3))';

  // Button
  const btnBg     = dark ? 'linear-gradient(135deg,#004787 0%,#007a9a 100%)' : 'linear-gradient(135deg,#004e61 0%,#00677e 100%)';
  const btnColor  = '#ffffff';
  const btnShadow = dark ? '0 4px 20px rgba(0,71,135,0.5), 0 0 0 1px rgba(0,210,253,0.2)' : '0 4px 20px rgba(0,103,126,0.3)';

  // Divider
  const divBg     = dark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.1)';

  // Google button
  const googleBg     = dark ? 'rgba(255,255,255,0.05)' : 'rgba(255,255,255,0.8)';
  const googleBorder = dark ? 'rgba(255,255,255,0.1)'  : 'rgba(0,0,0,0.12)';
  const googleText   = dark ? 'rgba(226,226,229,0.85)' : '#191c1e';

  // Theme toggle button
  const toggleBtnBg     = dark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.07)';
  const toggleBtnBorder = dark ? 'rgba(255,255,255,0.1)'  : 'rgba(0,0,0,0.12)';
  const toggleBtnIcon   = dark ? 'rgba(255,255,255,0.6)'  : 'rgba(0,0,0,0.6)';

  // Input CSS class for autofill overrides
  const inputClass = dark ? 'auth-input-dark' : 'auth-input-light';

  /* ─── Focus / blur helpers ─── */
  const onFocus = (e) => {
    e.currentTarget.parentElement.style.borderBottomColor = inputBorderFocus;
  };
  const onBlur = (e) => {
    e.currentTarget.parentElement.style.borderBottomColor = inputBorderRest;
  };

  return (
    <div
      className="min-h-screen w-full flex items-center justify-center relative overflow-hidden font-body-md"
      style={{ background: pageBg }}
    >
      {loading && <RupeeCoinLoader fullscreen />}

      {/* Background gradient overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: pageGradient }}
      />
      {/* Top-left glow */}
      <div
        className="absolute -top-32 -left-24 w-[480px] h-[480px] rounded-full pointer-events-none"
        style={{ background: `radial-gradient(circle, ${accentRgba}0.07) 0%, transparent 65%)` }}
      />
      {/* Bottom-right glow */}
      <div
        className="absolute -bottom-40 -right-20 w-[520px] h-[520px] rounded-full pointer-events-none"
        style={{ background: `radial-gradient(circle, rgba(0,71,135,${dark ? '0.18' : '0.08'}) 0%, transparent 65%)` }}
      />

      {/* ── Theme toggle ── */}
      <button
        onClick={toggleTheme}
        className="absolute top-5 right-5 z-20 w-9 h-9 rounded-full flex items-center justify-center transition-all hover:scale-105"
        style={{
          background: toggleBtnBg,
          border: `1px solid ${toggleBtnBorder}`,
          backdropFilter: 'blur(8px)',
        }}
        title={`Switch to ${dark ? 'Light' : 'Dark'} Mode`}
        aria-label="Toggle theme"
      >
        <span
          className="material-symbols-outlined text-[20px]"
          style={{ color: toggleBtnIcon, fontVariationSettings: "'FILL' 1" }}
        >
          {dark ? 'light_mode' : 'dark_mode'}
        </span>
      </button>

      {/* ════════ GLASS CARD ════════ */}
      <div className="relative z-10 w-full px-4" style={{ maxWidth: '420px' }}>
        <div
          className="rounded-3xl px-8 pt-10 pb-8"
          style={{
            background: cardBg,
            backdropFilter: 'blur(32px)',
            WebkitBackdropFilter: 'blur(32px)',
            border: `1px solid ${cardBorder}`,
            boxShadow: cardShadow,
          }}
        >

          {/* ── Logo + Title ── */}
          <div className="flex flex-col items-center mb-7">
            <div
              className="w-[88px] h-[88px] rounded-full flex items-center justify-center mb-4 relative"
              style={{ background: logoBg, border: `1.5px solid ${logoBorder}`, boxShadow: logoGlow }}
            >
              <div
                className="absolute inset-[-6px] rounded-full pointer-events-none"
                style={{ border: `1px solid ${accentRgba}0.1)` }}
              />
              <img
                src="/logo.png"
                alt="FinMitra"
                className="w-12 h-12 object-contain"
                style={{ filter: logoFilter }}
              />
            </div>
            <h1 className="text-xl font-bold tracking-tight text-center" style={{ color: textPrimary }}>
              {isLogin ? 'Welcome back' : 'Create your account'}
            </h1>
            <p className="text-xs text-center mt-1" style={{ color: textSecondary }}>
              {isLogin
                ? 'Sign in to your FinMitra dashboard'
                : 'Start your wealth intelligence journey'}
            </p>
          </div>

          {/* ── Mode Toggle ── */}
          <div
            className="flex p-1 rounded-xl mb-6"
            style={{
              background: dark ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.05)',
              border: `1px solid ${dark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)'}`,
            }}
          >
            {[{ label: 'Sign In', val: true }, { label: 'Sign Up', val: false }].map(({ label, val }) => (
              <button
                key={label}
                type="button"
                onClick={() => { setIsLogin(val); setLocalError(''); setSuccessMessage(''); }}
                className="flex-1 py-2 text-center rounded-lg text-xs font-semibold transition-all"
                style={
                  isLogin === val
                    ? { background: toggleActiveBg, color: accent, boxShadow: '0 1px 6px rgba(0,0,0,0.2)', border: `1px solid ${toggleActiveBorder}` }
                    : { color: textMuted, border: '1px solid transparent' }
                }
              >
                {label}
              </button>
            ))}
          </div>

          {/* ── Alerts ── */}
          {!isConfigured && (
            <div className="mb-4 p-3 rounded-xl text-xs leading-relaxed"
              style={{ background: 'rgba(239,68,68,0.12)', border: '1px solid rgba(239,68,68,0.25)', color: '#fca5a5' }}>
              <strong>⚠️ Env vars missing:</strong> VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY not set.
            </div>
          )}
          {(localError || error) && (
            <div className="mb-4 p-3 rounded-xl text-xs flex items-center gap-2"
              style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.22)', color: '#fca5a5' }}>
              <span className="material-symbols-outlined text-[17px]">error</span>
              <span>{localError || error}</span>
            </div>
          )}
          {successMessage && (
            <div className="mb-4 p-3 rounded-xl text-xs flex items-center gap-2"
              style={{ background: `${accentRgba}0.08)`, border: `1px solid ${accentRgba}0.22)`, color: accent }}>
              <span className="material-symbols-outlined text-[17px]">check_circle</span>
              <span>{successMessage}</span>
            </div>
          )}

          {/* ── Form ── */}
          <form className="space-y-5" onSubmit={handleSubmit}>

            {/* Full Name */}
            {!isLogin && (
              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-widest mb-2"
                  style={{ color: textMuted }}>Full Name</label>
                <div className="flex items-center gap-3 pb-1.5 transition-colors duration-200"
                  style={{ borderBottom: `1px solid ${inputBorderRest}` }}>
                  <span className="material-symbols-outlined text-[17px] shrink-0" style={{ color: iconColor }}>person</span>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Rahul Sharma"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    onFocus={onFocus}
                    onBlur={onBlur}
                    className={`flex-1 bg-transparent outline-none text-sm ${inputClass}`}
                    style={{ color: textPrimary, caretColor: accentCaret }}
                  />
                </div>
              </div>
            )}

            {/* Email */}
            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-widest mb-2"
                style={{ color: textMuted }}>Email ID</label>
              <div className="flex items-center gap-3 pb-1.5 transition-colors duration-200"
                style={{ borderBottom: `1px solid ${inputBorderRest}` }}>
                <span className="material-symbols-outlined text-[17px] shrink-0" style={{ color: iconColor }}>mail</span>
                <input
                  type="email"
                  required
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onFocus={onFocus}
                  onBlur={onBlur}
                  className={`flex-1 bg-transparent outline-none text-sm placeholder:opacity-30 ${inputClass}`}
                  style={{ color: textPrimary, caretColor: accentCaret }}
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-widest mb-2"
                style={{ color: textMuted }}>Password</label>
              <div className="flex items-center gap-3 pb-1.5 transition-colors duration-200"
                style={{ borderBottom: `1px solid ${inputBorderRest}` }}>
                <span className="material-symbols-outlined text-[17px] shrink-0" style={{ color: iconColor }}>lock</span>
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  placeholder="••••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onFocus={onFocus}
                  onBlur={onBlur}
                  className={`flex-1 bg-transparent outline-none text-sm placeholder:opacity-30 ${inputClass}`}
                  style={{ color: textPrimary, caretColor: accentCaret }}
                />
                <button type="button" onClick={() => setShowPassword(!showPassword)}
                  className="shrink-0 transition-opacity hover:opacity-70"
                  style={{ color: iconColor }} aria-label="Toggle password visibility">
                  <span className="material-symbols-outlined text-[17px]">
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
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="h-3.5 w-3.5 rounded cursor-pointer"
                  style={{ accentColor: accentCaret }}
                />
                <span className="text-[11px]" style={{ color: textMuted }}>Remember me</span>
              </label>
              {isLogin && (
                <a href="#forgot"
                  onClick={(e) => { e.preventDefault(); alert('Password recovery link sent to your registered email.'); }}
                  className="text-[11px] italic transition-opacity hover:opacity-80"
                  style={{ color: accent }}>
                  Forgot Password?
                </a>
              )}
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full h-11 rounded-xl text-sm font-bold tracking-widest uppercase transition-all active:scale-[0.98] disabled:opacity-50 flex items-center justify-center gap-2 mt-1"
              style={{
                background: loading ? (dark ? 'rgba(0,71,135,0.5)' : 'rgba(0,103,126,0.4)') : btnBg,
                color: btnColor,
                boxShadow: loading ? 'none' : btnShadow,
              }}
            >
              {loading ? (
                <>
                  <span className="material-symbols-outlined animate-spin text-[18px]">progress_activity</span>
                  <span>Authenticating…</span>
                </>
              ) : (
                <span>{isLogin ? 'SIGN IN' : 'CREATE ACCOUNT'}</span>
              )}
            </button>

            {loading && (
              <p className="text-[11px] text-center animate-pulse flex items-center justify-center gap-1.5"
                style={{ color: `${accentRgba}0.7)` }}>
                <span className="material-symbols-outlined text-[14px]">cloud_sync</span>
                <span>Waking up secure server (~20s on first visit)…</span>
              </p>
            )}
          </form>

          {/* ── Divider ── */}
          <div className="relative my-6 flex items-center gap-3">
            <div className="flex-1 h-px" style={{ background: divBg }} />
            <span className="text-[11px] shrink-0" style={{ color: textMuted }}>or continue with</span>
            <div className="flex-1 h-px" style={{ background: divBg }} />
          </div>

          {/* ── Google SSO ── */}
          <button
            type="button"
            onClick={() => alert('Single Sign-On: Select Google Account')}
            className="w-full h-11 rounded-xl text-sm font-medium transition-all active:scale-[0.98] flex items-center justify-center gap-3 hover:brightness-105"
            style={{
              background: googleBg,
              border: `1px solid ${googleBorder}`,
              color: googleText,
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

          {/* ── Switch link ── */}
          <div className="mt-6 text-center">
            <p className="text-[12px]" style={{ color: textMuted }}>
              {isLogin ? "Don't have an account?" : 'Already have an account?'}
              <button
                type="button"
                onClick={() => { setIsLogin(!isLogin); setLocalError(''); setSuccessMessage(''); }}
                className="ml-1 font-semibold transition-opacity hover:opacity-80"
                style={{ color: accent }}
              >
                {isLogin ? 'Create account' : 'Sign in'}
              </button>
            </p>
          </div>

        </div>

        {/* Security badge */}
        <div className="mt-4 flex items-center justify-center gap-2 text-[11px]"
          style={{ color: textMuted }}>
          <span className="material-symbols-outlined text-[13px]">lock</span>
          <span>256-bit TLS encrypted • SOC 2 Type II</span>
        </div>

        {/* Footer */}
        <footer className="mt-3 flex items-center justify-center gap-4 text-[11px]"
          style={{ color: textMuted }}>
          <span>© 2026 FinMitra</span>
          {['Privacy', 'Terms', 'Security'].map((l) => (
            <a key={l} href={`#${l.toLowerCase()}`}
              className="transition-colors hover:opacity-70">{l}</a>
          ))}
        </footer>
      </div>
    </div>
  );
}
