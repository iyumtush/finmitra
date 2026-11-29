/**
 * Theme-aware liquid glass design tokens shared by auth & maintenance views.
 * Keeps dark/light mode styling and AA contrast ratios consistent across screens.
 */
export function getAuthThemeTokens(isDarkMode) {
  const dark = Boolean(isDarkMode);
  const accentRgba = dark ? 'rgba(0,210,253,' : 'rgba(0,103,126,';

  return {
    dark,
    themeRootClass: dark ? 'auth-theme-dark' : 'auth-theme-light',
    inputClass: dark ? 'auth-input-dark' : 'auth-input-light',
    pageBg: dark ? '#0c0e10' : '#e8edf2',
    pageGradient: dark
      ? 'radial-gradient(ellipse 80% 60% at 50% -10%, rgba(0,71,135,0.45) 0%, transparent 70%), radial-gradient(ellipse 60% 50% at 90% 100%, rgba(0,78,97,0.35) 0%, transparent 70%)'
      : 'radial-gradient(ellipse 80% 60% at 50% -10%, rgba(0,103,126,0.18) 0%, transparent 70%), radial-gradient(ellipse 60% 50% at 90% 100%, rgba(0,71,135,0.12) 0%, transparent 70%)',
    cardBg: dark ? 'rgba(255,255,255,0.045)' : 'rgba(255,255,255,0.78)',
    cardBorder: dark ? 'rgba(255,255,255,0.1)' : 'rgba(0,103,126,0.2)',
    cardShadow: dark
      ? '0 24px 60px rgba(0,0,0,0.6), 0 1px 0 rgba(255,255,255,0.08) inset, 0 -1px 0 rgba(0,0,0,0.3) inset'
      : '0 20px 60px rgba(0,0,0,0.12), 0 1px 0 rgba(255,255,255,0.9) inset',
    surfaceSubtleBg: dark ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.04)',
    surfaceSubtleBorder: dark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.09)',
    textPrimary: dark ? '#e2e2e5' : '#111416',
    inputText: dark ? '#ffffff' : '#000000',
    textSecondary: dark ? 'rgba(226,226,229,0.78)' : 'rgba(25,28,30,0.78)',
    textMuted: dark ? 'rgba(196,198,206,0.74)' : 'rgba(25,28,30,0.68)',
    accent: dark ? '#5ad5f9' : '#00677e',
    accentRgba,
    accentCaret: dark ? '#00d2fd' : '#00677e',
    inputBorderRest: dark ? 'rgba(255,255,255,0.38)' : 'rgba(0,0,0,0.42)',
    inputBorderFocus: dark ? 'rgba(0,210,253,0.95)' : 'rgba(0,103,126,0.95)',
    iconColor: dark ? 'rgba(90,213,249,0.85)' : 'rgba(0,103,126,0.85)',
    toggleActiveBg: dark ? 'rgba(0,210,253,0.14)' : 'rgba(0,103,126,0.12)',
    toggleActiveBorder: dark ? 'rgba(0,210,253,0.34)' : 'rgba(0,103,126,0.38)',
    logoBg: dark ? 'rgba(0,210,253,0.08)' : 'rgba(0,103,126,0.08)',
    logoBorder: dark ? 'rgba(0,210,253,0.38)' : 'rgba(0,103,126,0.38)',
    logoGlow: dark
      ? '0 0 32px rgba(0,210,253,0.15), 0 4px 20px rgba(0,0,0,0.4)'
      : '0 0 24px rgba(0,103,126,0.12), 0 4px 16px rgba(0,0,0,0.1)',
    logoFilter: dark
      ? 'drop-shadow(0 0 10px rgba(0,210,253,0.4))'
      : 'drop-shadow(0 0 6px rgba(0,103,126,0.3))',
    btnBg: dark
      ? 'linear-gradient(135deg,#004787 0%,#007a9a 100%)'
      : 'linear-gradient(135deg,#004e61 0%,#00677e 100%)',
    btnColor: '#ffffff',
    btnShadow: dark
      ? '0 4px 20px rgba(0,71,135,0.5), 0 0 0 1px rgba(0,210,253,0.22)'
      : '0 4px 20px rgba(0,103,126,0.3)',
    divBg: dark ? 'rgba(255,255,255,0.14)' : 'rgba(0,0,0,0.16)',
    googleBg: dark ? 'rgba(255,255,255,0.06)' : 'rgba(255,255,255,0.85)',
    googleBorder: dark ? 'rgba(255,255,255,0.32)' : 'rgba(0,0,0,0.35)',
    googleText: dark ? 'rgba(255,255,255,0.92)' : '#111416',
    toggleBtnBg: dark ? 'rgba(255,255,255,0.07)' : 'rgba(0,0,0,0.06)',
    toggleBtnBorder: dark ? 'rgba(255,255,255,0.14)' : 'rgba(0,0,0,0.14)',
    toggleBtnIcon: dark ? 'rgba(255,255,255,0.8)' : 'rgba(17,20,22,0.8)',
    warnBg: dark ? 'rgba(245,158,11,0.12)' : 'rgba(217,119,6,0.1)',
    warnBorder: dark ? 'rgba(245,158,11,0.3)' : 'rgba(180,83,9,0.28)',
    warnText: dark ? '#fcd34d' : '#92400e',
    okBg: dark ? 'rgba(16,185,129,0.12)' : 'rgba(5,150,105,0.1)',
    okBorder: dark ? 'rgba(16,185,129,0.3)' : 'rgba(5,150,105,0.28)',
    okText: dark ? '#6ee7b7' : '#065f46',
    errBg: dark ? 'rgba(239,68,68,0.12)' : 'rgba(220,38,38,0.09)',
    errBorder: dark ? 'rgba(239,68,68,0.28)' : 'rgba(185,28,28,0.26)',
    errText: dark ? '#fca5a5' : '#991b1b',
  };
}
