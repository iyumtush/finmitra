import React from 'react';
import RupeeCoinLoader from '../common/RupeeCoinLoader';

/**
 * Shared full-screen liquid glass viewport wrapper with theme toggle,
 * semantic main landmark, ambient FinMitra navy/cyan glows, and footer.
 */
export default function AuthBackdrop({
  tokens,
  onToggleTheme,
  loading = false,
  maxWidth = '420px',
  children,
}) {
  return (
    <div
      className={`min-h-screen w-full flex flex-col items-center justify-center relative overflow-hidden font-body-md py-6 ${tokens.themeRootClass}`}
      style={{ background: tokens.pageBg }}
    >
      {loading && <RupeeCoinLoader fullscreen />}

      {/* Ambient radial gradient backdrop */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: tokens.pageGradient }}
        aria-hidden="true"
      />
      <div
        className="absolute -top-32 -left-24 w-[480px] h-[480px] rounded-[9999px] pointer-events-none"
        style={{ background: `radial-gradient(circle, ${tokens.accentRgba}0.08) 0%, transparent 65%)` }}
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-40 -right-20 w-[520px] h-[520px] rounded-[9999px] pointer-events-none"
        style={{ background: `radial-gradient(circle, rgba(0,71,135,${tokens.dark ? '0.18' : '0.09'}) 0%, transparent 65%)` }}
        aria-hidden="true"
      />

      {/* Theme switcher */}
      <button
        type="button"
        onClick={onToggleTheme}
        className="auth-focusable absolute top-5 right-5 z-20 min-w-[36px] min-h-[36px] rounded-[9999px] flex items-center justify-center transition-transform hover:scale-105"
        style={{
          background: tokens.toggleBtnBg,
          border: `1px solid ${tokens.toggleBtnBorder}`,
          backdropFilter: 'blur(8px)',
        }}
        aria-label={tokens.dark ? 'Switch to light theme' : 'Switch to dark theme'}
      >
        <span
          aria-hidden="true"
          className="material-symbols-outlined text-[20px]"
          style={{ color: tokens.toggleBtnIcon, fontVariationSettings: "'FILL' 1" }}
        >
          {tokens.dark ? 'light_mode' : 'dark_mode'}
        </span>
      </button>

      {/* Main content landmark */}
      <main className="relative z-10 w-full px-4" style={{ maxWidth }}>
        <div
          className="auth-glass-card rounded-3xl px-7 sm:px-8 pt-9 pb-8"
          style={{
            background: tokens.cardBg,
            backdropFilter: 'blur(32px)',
            WebkitBackdropFilter: 'blur(32px)',
            border: `1px solid ${tokens.cardBorder}`,
            boxShadow: tokens.cardShadow,
          }}
        >
          {children}
        </div>
      </main>

      {/* Security & legal footer */}
      <footer className="relative z-10 mt-5 flex flex-col items-center gap-2.5 text-[11px]" style={{ color: tokens.textMuted }}>
        <div className="flex items-center justify-center gap-2">
          <span aria-hidden="true" className="material-symbols-outlined text-[13px]">lock</span>
          <span>256-bit TLS encrypted • SOC 2 Type II</span>
        </div>
        <div className="flex items-center justify-center gap-4">
          <span>© 2026 FinMitra</span>
          {['Privacy', 'Terms', 'Security'].map((label) => (
            <a
              key={label}
              href={`#${label.toLowerCase()}`}
              className="auth-focusable rounded px-1 py-0.5 transition-opacity hover:opacity-75"
            >
              {label}
            </a>
          ))}
        </div>
      </footer>
    </div>
  );
}
