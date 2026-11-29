import React, { useCallback, useEffect, useId, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import AuthBackdrop from './AuthBackdrop';
import GoogleMaintenancePage from './GoogleMaintenancePage';
import { getAuthThemeTokens } from './authTheme';
import './AuthPage.css';

function isMaintenanceUrl() {
  return window.location.hash === '#maintenance' || window.location.pathname === '/maintenance';
}

function runViewTransition(updateDom, direction) {
  if (typeof document.startViewTransition !== 'function') {
    updateDom();
    return;
  }
  try {
    const vt = document.startViewTransition({
      update: () => flushSync(updateDom),
      types: [direction],
    });
    // Ignore expected AbortError if user triggers a rapid overlapping navigation
    vt?.ready?.catch(() => {});
    vt?.finished?.catch(() => {});
    vt?.updateCallbackDone?.catch(() => {});
  } catch {
    updateDom();
  }
}

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [localError, setLocalError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [showGoogleMaintenance, setShowGoogleMaintenance] = useState(isMaintenanceUrl);

  const headingRef = useRef(null);
  const isMaintenanceRef = useRef(showGoogleMaintenance);
  const nameId = useId();
  const emailId = useId();
  const passwordId = useId();
  const rememberId = useId();

  const { login, signup, loading, error, isConfigured } = useAuth();
  const { isDarkMode, toggleTheme } = useTheme();
  const t = getAuthThemeTokens(isDarkMode);

  useEffect(() => {
    isMaintenanceRef.current = showGoogleMaintenance;
    if (!showGoogleMaintenance) {
      document.title = isLogin ? 'Sign In | FinMitra' : 'Create Account | FinMitra';
    }
  }, [isLogin, showGoogleMaintenance]);

  useEffect(() => {
    const syncWithLocation = () => {
      const targetMaintenance = isMaintenanceUrl();
      if (targetMaintenance !== isMaintenanceRef.current) {
        isMaintenanceRef.current = targetMaintenance;
        const direction = targetMaintenance ? 'forward' : 'backward';
        runViewTransition(() => {
          setShowGoogleMaintenance(targetMaintenance);
        }, direction);
        if (!targetMaintenance) {
          requestAnimationFrame(() => headingRef.current?.focus());
        }
      }
    };

    window.addEventListener('popstate', syncWithLocation);
    window.addEventListener('hashchange', syncWithLocation);
    return () => {
      window.removeEventListener('popstate', syncWithLocation);
      window.removeEventListener('hashchange', syncWithLocation);
    };
  }, []);

  const navigateToMaintenance = useCallback(() => {
    if (!isMaintenanceUrl()) {
      window.history.pushState({ authView: 'maintenance' }, '', '#maintenance');
    }
    if (!isMaintenanceRef.current) {
      isMaintenanceRef.current = true;
      runViewTransition(() => {
        setShowGoogleMaintenance(true);
      }, 'forward');
    }
  }, []);

  const navigateBackToAuth = useCallback((nextIsLogin = true) => {
    if (window.location.hash === '#maintenance') {
      if (window.history.state?.authView === 'maintenance') {
        window.history.back();
      } else {
        window.history.replaceState({}, '', `${window.location.pathname}${window.location.search}`);
      }
    } else if (window.location.pathname === '/maintenance') {
      window.history.pushState({}, '', '/');
    }

    isMaintenanceRef.current = false;
    runViewTransition(() => {
      setIsLogin(nextIsLogin);
      setLocalError('');
      setSuccessMessage('');
      setShowGoogleMaintenance(false);
    }, 'backward');

    requestAnimationFrame(() => {
      headingRef.current?.focus();
    });
  }, []);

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

  if (showGoogleMaintenance) {
    return (
      <GoogleMaintenancePage
        isDarkMode={isDarkMode}
        onToggleTheme={toggleTheme}
        onBackToLogin={() => navigateBackToAuth(true)}
        onUseEmailSignup={() => navigateBackToAuth(false)}
      />
    );
  }

  const onInputFocus = (e) => {
    e.currentTarget.parentElement.style.borderBottomColor = t.inputBorderFocus;
  };

  const onInputBlur = (e) => {
    e.currentTarget.parentElement.style.borderBottomColor = t.inputBorderRest;
  };

  const handleModeSwitch = (loginMode) => {
    setIsLogin(loginMode);
    setLocalError('');
    setSuccessMessage('');
  };

  return (
    <AuthBackdrop tokens={t} onToggleTheme={toggleTheme} loading={loading} maxWidth="420px">
      {/* ── Logo + Title ── */}
      <div className="flex flex-col items-center mb-6">
        <div
          className="w-[88px] h-[88px] rounded-[9999px] flex items-center justify-center mb-4 relative"
          style={{ background: t.logoBg, border: `1.5px solid ${t.logoBorder}`, boxShadow: t.logoGlow }}
        >
          <div
            className="absolute inset-[-6px] rounded-[9999px] pointer-events-none"
            style={{ border: `1px solid ${t.accentRgba}0.14)` }}
            aria-hidden="true"
          />
          <img
            src="/logo.png"
            alt="FinMitra emblem"
            className="w-12 h-12 object-contain rounded-xl"
            style={{ filter: t.logoFilter }}
          />
        </div>
        <h1
          ref={headingRef}
          tabIndex={-1}
          className="text-xl font-bold tracking-tight text-center outline-none"
          style={{ color: t.textPrimary }}
        >
          {isLogin ? 'Welcome back' : 'Create your account'}
        </h1>
        <p className="text-xs text-center mt-1" style={{ color: t.textSecondary }}>
          {isLogin
            ? 'Sign in to your FinMitra dashboard'
            : 'Start your wealth intelligence journey'}
        </p>
      </div>

      {/* ── Mode Toggle ── */}
      <div
        className="flex p-1 rounded-xl mb-6"
        style={{
          background: t.surfaceSubtleBg,
          border: `1px solid ${t.surfaceSubtleBorder}`,
        }}
      >
        {[
          { label: 'Sign In', val: true },
          { label: 'Sign Up', val: false },
        ].map(({ label, val }) => (
          <button
            key={label}
            type="button"
            onClick={() => handleModeSwitch(val)}
            className="auth-focusable flex-1 py-2 text-center rounded-lg text-xs font-semibold transition-all"
            style={
              isLogin === val
                ? {
                    background: t.toggleActiveBg,
                    color: t.accent,
                    boxShadow: '0 1px 6px rgba(0,0,0,0.2)',
                    border: `1px solid ${t.toggleActiveBorder}`,
                  }
                : { color: t.textMuted, border: '1px solid transparent' }
            }
          >
            {label}
          </button>
        ))}
      </div>

      {/* ── Alerts ── */}
      {!isConfigured && (
        <div
          role="alert"
          className="mb-4 p-3 rounded-xl text-xs leading-relaxed"
          style={{ background: t.errBg, border: `1px solid ${t.errBorder}`, color: t.errText }}
        >
          <strong>Environment variables missing:</strong> VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY not set.
        </div>
      )}
      {(localError || error) && (
        <div
          role="alert"
          className="mb-4 p-3 rounded-xl text-xs flex items-center gap-2"
          style={{ background: t.errBg, border: `1px solid ${t.errBorder}`, color: t.errText }}
        >
          <span aria-hidden="true" className="material-symbols-outlined text-[17px]">error</span>
          <span>{localError || error}</span>
        </div>
      )}
      {successMessage && (
        <div
          role="status"
          aria-live="polite"
          className="mb-4 p-3 rounded-xl text-xs flex items-center gap-2"
          style={{ background: `${t.accentRgba}0.08)`, border: `1px solid ${t.accentRgba}0.24)`, color: t.accent }}
        >
          <span aria-hidden="true" className="material-symbols-outlined text-[17px]">check_circle</span>
          <span>{successMessage}</span>
        </div>
      )}

      {/* ── Form ── */}
      <form className="space-y-5" onSubmit={handleSubmit}>
        {!isLogin && (
          <div>
            <label
              htmlFor={nameId}
              className="block text-[11px] font-semibold uppercase tracking-widest mb-2"
              style={{ color: t.textMuted }}
            >
              Full Name
            </label>
            <div
              className="flex items-center gap-3 pb-1.5 transition-colors duration-200"
              style={{ borderBottom: `1px solid ${t.inputBorderRest}` }}
            >
              <span aria-hidden="true" className="material-symbols-outlined text-[17px] shrink-0" style={{ color: t.iconColor }}>
                person
              </span>
              <input
                id={nameId}
                type="text"
                autoComplete="name"
                required
                placeholder="e.g. Rahul Sharma"
                value={name}
                onChange={(e) => setName(e.target.value)}
                onFocus={onInputFocus}
                onBlur={onInputBlur}
                className={`auth-focusable flex-1 bg-transparent outline-none text-sm rounded ${t.inputClass}`}
                style={{ color: t.inputText, caretColor: t.accentCaret }}
              />
            </div>
          </div>
        )}

        <div>
          <label
            htmlFor={emailId}
            className="block text-[11px] font-semibold uppercase tracking-widest mb-2"
            style={{ color: t.textMuted }}
          >
            Email ID
          </label>
          <div
            className="flex items-center gap-3 pb-1.5 transition-colors duration-200"
            style={{ borderBottom: `1px solid ${t.inputBorderRest}` }}
          >
            <span aria-hidden="true" className="material-symbols-outlined text-[17px] shrink-0" style={{ color: t.iconColor }}>
              mail
            </span>
            <input
              id={emailId}
              type="email"
              autoComplete="email"
              required
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onFocus={onInputFocus}
              onBlur={onInputBlur}
              className={`auth-focusable flex-1 bg-transparent outline-none text-sm rounded ${t.inputClass}`}
              style={{ color: t.inputText, caretColor: t.accentCaret }}
            />
          </div>
        </div>

        <div>
          <label
            htmlFor={passwordId}
            className="block text-[11px] font-semibold uppercase tracking-widest mb-2"
            style={{ color: t.textMuted }}
          >
            Password
          </label>
          <div
            className="flex items-center gap-3 pb-1.5 transition-colors duration-200"
            style={{ borderBottom: `1px solid ${t.inputBorderRest}` }}
          >
            <span aria-hidden="true" className="material-symbols-outlined text-[17px] shrink-0" style={{ color: t.iconColor }}>
              lock
            </span>
            <input
              id={passwordId}
              type={showPassword ? 'text' : 'password'}
              autoComplete={isLogin ? 'current-password' : 'new-password'}
              required
              placeholder="••••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onFocus={onInputFocus}
              onBlur={onInputBlur}
              className={`auth-focusable flex-1 bg-transparent outline-none text-sm rounded ${t.inputClass}`}
              style={{ color: t.inputText, caretColor: t.accentCaret }}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="auth-focusable shrink-0 rounded min-w-[28px] min-h-[28px] flex items-center justify-center transition-opacity hover:opacity-75"
              style={{ color: t.iconColor }}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              <span aria-hidden="true" className="material-symbols-outlined text-[17px]">
                {showPassword ? 'visibility' : 'visibility_off'}
              </span>
            </button>
          </div>
        </div>

        {/* Remember + Forgot */}
        <div className="flex items-center justify-between pt-0.5">
          <div className="flex items-center gap-2">
            <input
              id={rememberId}
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="auth-focusable h-4 w-4 rounded cursor-pointer"
              style={{ accentColor: t.accentCaret }}
            />
            <label htmlFor={rememberId} className="text-[11px] cursor-pointer select-none" style={{ color: t.textMuted }}>
              Remember me
            </label>
          </div>
          {isLogin && (
            <button
              type="button"
              onClick={() => {
                setLocalError('');
                setSuccessMessage('Password recovery link sent to your registered email if an account exists.');
              }}
              className="auth-focusable text-[11px] italic rounded px-1.5 py-1 transition-opacity hover:opacity-80"
              style={{ color: t.accent }}
            >
              Forgot Password?
            </button>
          )}
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={loading}
          className="auth-glass-btn auth-focusable w-full h-11 rounded-xl text-sm font-bold tracking-widest uppercase transition-transform active:scale-[0.98] disabled:opacity-50 flex items-center justify-center gap-2 mt-1"
          style={{
            background: loading ? (t.dark ? 'rgba(0,71,135,0.5)' : 'rgba(0,103,126,0.4)') : t.btnBg,
            color: t.btnColor,
            boxShadow: loading ? 'none' : t.btnShadow,
          }}
        >
          {loading ? (
            <>
              <span aria-hidden="true" className="material-symbols-outlined animate-spin text-[18px]">
                progress_activity
              </span>
              <span>Authenticating…</span>
            </>
          ) : (
            <span>{isLogin ? 'SIGN IN' : 'CREATE ACCOUNT'}</span>
          )}
        </button>

        {loading && (
          <p className="text-[11px] text-center animate-pulse flex items-center justify-center gap-1.5" style={{ color: t.accent }}>
            <span aria-hidden="true" className="material-symbols-outlined text-[14px]">cloud_sync</span>
            <span>Waking up secure server (~20s on first visit)…</span>
          </p>
        )}
      </form>

      {/* ── Divider ── */}
      <div className="relative my-6 flex items-center gap-3">
        <div className="flex-1 h-px" style={{ background: t.divBg }} />
        <span className="text-[11px] shrink-0" style={{ color: t.textMuted }}>
          or continue with
        </span>
        <div className="flex-1 h-px" style={{ background: t.divBg }} />
      </div>

      {/* ── Google SSO (Redirects to Under Maintenance page) ── */}
      <button
        type="button"
        onClick={navigateToMaintenance}
        className="auth-glass-btn auth-focusable w-full h-11 rounded-xl text-sm font-medium transition-transform active:scale-[0.98] flex items-center justify-center gap-3 hover:brightness-105"
        style={{
          background: t.googleBg,
          border: `1px solid ${t.googleBorder}`,
          color: t.googleText,
          backdropFilter: 'blur(8px)',
        }}
      >
        <svg aria-hidden="true" className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
          <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
          <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
          <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
          <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
        </svg>
        <span>Continue with Google</span>
      </button>

      {/* ── Switch link ── */}
      <div className="mt-6 text-center">
        <p className="text-[12px]" style={{ color: t.textMuted }}>
          {isLogin ? "Don't have an account?" : 'Already have an account?'}
          <button
            type="button"
            onClick={() => handleModeSwitch(!isLogin)}
            className="auth-focusable ml-1 font-semibold rounded px-1.5 py-1 transition-opacity hover:opacity-80"
            style={{ color: t.accent }}
          >
            {isLogin ? 'Create account' : 'Sign in'}
          </button>
        </p>
      </div>
    </AuthBackdrop>
  );
}
