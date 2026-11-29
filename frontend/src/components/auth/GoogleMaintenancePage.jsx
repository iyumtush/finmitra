import React, { useEffect, useId, useRef, useState } from 'react';
import AuthBackdrop from './AuthBackdrop';
import { getAuthThemeTokens } from './authTheme';

/**
 * Generates an SVG gear path centered at (cx, cy) with configurable teeth.
 */
function buildGearPath(cx, cy, outerR, innerR, teeth) {
  const step = (Math.PI * 2) / teeth;
  const parts = [];
  for (let i = 0; i < teeth; i += 1) {
    const a0 = i * step;
    const a1 = a0 + step * 0.22;
    const a2 = a0 + step * 0.45;
    const a3 = a0 + step * 0.72;
    const p0x = cx + innerR * Math.cos(a0);
    const p0y = cy + innerR * Math.sin(a0);
    const p1x = cx + outerR * Math.cos(a1);
    const p1y = cy + outerR * Math.sin(a1);
    const p2x = cx + outerR * Math.cos(a2);
    const p2y = cy + outerR * Math.sin(a2);
    const p3x = cx + innerR * Math.cos(a3);
    const p3y = cy + innerR * Math.sin(a3);
    parts.push(`${i === 0 ? 'M' : 'L'}${p0x.toFixed(1)},${p0y.toFixed(1)}`);
    parts.push(`L${p1x.toFixed(1)},${p1y.toFixed(1)}`);
    parts.push(`L${p2x.toFixed(1)},${p2y.toFixed(1)}`);
    parts.push(`L${p3x.toFixed(1)},${p3y.toFixed(1)}`);
  }
  parts.push('Z');
  return parts.join(' ');
}

const BIG_GEAR_PATH = buildGearPath(158, 74, 24, 18.5, 10);
const SMALL_GEAR_PATH = buildGearPath(192, 95, 16, 12, 8);

/**
 * Dedicated liquid glass "Under Maintenance" screen displayed when a user
 * selects Google Single Sign-On from the authentication page.
 */
export default function GoogleMaintenancePage({
  isDarkMode,
  onToggleTheme,
  onBackToLogin,
  onUseEmailSignup,
}) {
  const [isPaused, setIsPaused] = useState(false);
  const headingRef = useRef(null);
  const clipId = useId();
  const titleId = useId();
  const t = getAuthThemeTokens(isDarkMode);

  useEffect(() => {
    document.title = 'Google Sign-In Under Maintenance | FinMitra';
    headingRef.current?.focus();
  }, []);

  const stageBg = t.dark
    ? 'linear-gradient(145deg, rgba(0,71,135,0.22) 0%, rgba(12,14,16,0.55) 100%)'
    : 'linear-gradient(145deg, rgba(0,103,126,0.12) 0%, rgba(255,255,255,0.65) 100%)';

  const nodeFill = t.dark ? 'rgba(255,255,255,0.08)' : 'rgba(255,255,255,0.92)';
  const nodeStroke = t.dark ? 'rgba(90,213,249,0.35)' : 'rgba(0,103,126,0.32)';
  const trackStroke = t.dark ? 'rgba(90,213,249,0.3)' : 'rgba(0,103,126,0.35)';
  const gearPrimary = t.dark ? '#5ad5f9' : '#00677e';
  const gearAmber = t.dark ? '#fbbf24' : '#d97706';

  return (
    <AuthBackdrop tokens={t} onToggleTheme={onToggleTheme} maxWidth="460px">
      {/* Status Pill */}
      <div className="flex justify-center mb-5">
        <span
          className="auth-status-pill inline-flex items-center gap-2 px-3.5 py-1.5 rounded-[9999px] text-[11px] font-semibold tracking-wide"
          style={{
            background: t.warnBg,
            border: `1px solid ${t.warnBorder}`,
            color: t.warnText,
          }}
        >
          <span aria-hidden="true" className="material-symbols-outlined text-[15px]">
            construction
          </span>
          <span>Google SSO • Under Maintenance</span>
        </span>
      </div>

      {/* Animated SVG Maintenance Illustration Stage */}
      <div
        className={`maint-scene relative rounded-2xl mb-6 overflow-hidden ${isPaused ? 'is-paused' : ''}`}
        style={{
          background: stageBg,
          border: `1px solid ${t.surfaceSubtleBorder}`,
        }}
      >
        <button
          type="button"
          onClick={() => setIsPaused((prev) => !prev)}
          className="auth-focusable absolute top-2.5 right-2.5 z-10 min-w-[30px] min-h-[30px] px-2 rounded-lg flex items-center gap-1 text-[11px] font-medium transition-opacity hover:opacity-85"
          style={{
            background: t.toggleBtnBg,
            border: `1px solid ${t.toggleBtnBorder}`,
            color: t.textSecondary,
          }}
          aria-label={isPaused ? 'Play maintenance animation' : 'Pause maintenance animation'}
        >
          <span aria-hidden="true" className="material-symbols-outlined text-[15px]">
            {isPaused ? 'play_arrow' : 'pause'}
          </span>
        </button>

        <svg
          role="img"
          aria-labelledby={titleId}
          viewBox="0 0 340 162"
          className="w-full h-[162px] block select-none"
        >
          <title id={titleId}>
            Animated illustration showing Google Single Sign-On connection paused for scheduled maintenance upgrades with rotating engineering gears
          </title>

          <defs>
            <clipPath id={clipId}>
              <circle cx="284" cy="81" r="19" />
            </clipPath>
          </defs>

          {/* Soft center glow behind gears */}
          <circle
            cx="172"
            cy="81"
            r="44"
            fill={t.dark ? 'rgba(0,210,253,0.08)' : 'rgba(0,103,126,0.08)'}
          />
          <circle
            className="maint-pulse-halo"
            cx="172"
            cy="81"
            r="38"
            fill="none"
            stroke={t.dark ? 'rgba(90,213,249,0.28)' : 'rgba(0,103,126,0.25)'}
            strokeWidth="1.5"
          />

          {/* Dashed OAuth bridge tracks */}
          <line
            x1="84"
            y1="81"
            x2="132"
            y2="81"
            stroke={trackStroke}
            strokeWidth="2"
            strokeDasharray="5 5"
            strokeLinecap="round"
          />
          <line
            x1="212"
            y1="81"
            x2="256"
            y2="81"
            stroke={trackStroke}
            strokeWidth="2"
            strokeDasharray="5 5"
            strokeLinecap="round"
          />

          {/* Traveling status packets along left and right tracks */}
          <circle className="maint-signal-right" cx="84" cy="81" r="3.5" fill={gearPrimary} />
          <circle className="maint-signal-left" cx="256" cy="81" r="3.5" fill={gearAmber} />

          {/* Google "G" Node (Left) */}
          <g>
            <circle cx="56" cy="81" r="26" fill={nodeFill} stroke={nodeStroke} strokeWidth="1.5" />
            <g transform="translate(44, 69)">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
              />
            </g>
          </g>

          {/* Meshing Engineering Gears (Center) */}
          <g className="maint-gear-cw">
            <path
              d={BIG_GEAR_PATH}
              fill={t.dark ? 'rgba(90,213,249,0.16)' : 'rgba(0,103,126,0.14)'}
              stroke={gearPrimary}
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            <circle cx="158" cy="74" r="7.5" fill={nodeFill} stroke={gearPrimary} strokeWidth="1.5" />
          </g>

          <g className="maint-gear-ccw">
            <path
              d={SMALL_GEAR_PATH}
              fill={t.dark ? 'rgba(251,191,36,0.16)' : 'rgba(217,119,6,0.16)'}
              stroke={gearAmber}
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <circle cx="192" cy="95" r="4.8" fill={nodeFill} stroke={gearAmber} strokeWidth="1.4" />
          </g>

          {/* Floating Calibration Wrench Badge */}
          <g className="maint-float">
            <circle
              cx="176"
              cy="60"
              r="14"
              fill={t.dark ? '#111922' : '#ffffff'}
              stroke={gearAmber}
              strokeWidth="1.5"
            />
            <path
              className="maint-wrench"
              d="M180.8 55.2a3.7 3.7 0 0 0-4.9-.3l2.1 2.1-1.5 1.5-2.1-2.1a3.7 3.7 0 0 0 .3 4.9 3.7 3.7 0 0 0 4.4.6l3.1 3.1a1 1 0 0 0 1.4-1.4l-3.1-3.1a3.7 3.7 0 0 0 .3-5.3Z"
              fill={gearAmber}
            />
          </g>

          {/* FinMitra Emblem Node (Right) */}
          <g>
            <circle cx="284" cy="81" r="26" fill={nodeFill} stroke={nodeStroke} strokeWidth="1.5" />
            <image
              href="/logo.png"
              x="265"
              y="62"
              width="38"
              height="38"
              preserveAspectRatio="xMidYMid meet"
              clipPath={`url(#${clipId})`}
            />
          </g>

          {/* Caption bar inside stage */}
          <text
            x="170"
            y="142"
            textAnchor="middle"
            fill={t.textMuted}
            fontSize="10"
            fontWeight="600"
            letterSpacing="1.2"
          >
            OAUTH 2.0 BRIDGE UPGRADE IN PROGRESS
          </text>
        </svg>
      </div>

      {/* Main Heading & Explanation */}
      <div className="text-center mb-6">
        <h1
          ref={headingRef}
          tabIndex={-1}
          className="text-xl sm:text-2xl font-bold tracking-tight outline-none"
          style={{ color: t.textPrimary }}
        >
          Google Login Under Maintenance
        </h1>
        <p className="mt-2.5 text-xs sm:text-sm leading-relaxed" style={{ color: t.textSecondary }}>
          We’re upgrading our Google Single Sign-On integration for enhanced OAuth security.
          Please sign in using your registered email and password in the meantime.
        </p>
      </div>

      {/* Operational Status Rows (Icon + Text, never color alone) */}
      <div
        className="rounded-2xl p-3.5 mb-6 space-y-2.5 text-xs"
        style={{
          background: t.surfaceSubtleBg,
          border: `1px solid ${t.surfaceSubtleBorder}`,
        }}
      >
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 font-medium" style={{ color: t.textPrimary }}>
            <span aria-hidden="true" className="material-symbols-outlined text-[17px]" style={{ color: t.okText }}>
              check_circle
            </span>
            <span>Email &amp; Password Login</span>
          </div>
          <span
            className="auth-status-pill px-2.5 py-0.5 rounded-[9999px] text-[11px] font-semibold"
            style={{ background: t.okBg, border: `1px solid ${t.okBorder}`, color: t.okText }}
          >
            Operational
          </span>
        </div>

        <div className="h-px" style={{ background: t.divBg }} />

        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 font-medium" style={{ color: t.textPrimary }}>
            <span aria-hidden="true" className="material-symbols-outlined text-[17px]" style={{ color: t.warnText }}>
              engineering
            </span>
            <span>Google Single Sign-On</span>
          </div>
          <span
            className="auth-status-pill px-2.5 py-0.5 rounded-[9999px] text-[11px] font-semibold"
            style={{ background: t.warnBg, border: `1px solid ${t.warnBorder}`, color: t.warnText }}
          >
            Maintenance
          </span>
        </div>
      </div>

      {/* Navigation Actions */}
      <div className="space-y-3">
        <button
          type="button"
          onClick={onBackToLogin}
          className="auth-glass-btn auth-focusable w-full h-11 rounded-xl text-sm font-bold tracking-wider uppercase transition-transform active:scale-[0.98] flex items-center justify-center gap-2"
          style={{
            background: t.btnBg,
            color: t.btnColor,
            boxShadow: t.btnShadow,
          }}
        >
          <span aria-hidden="true" className="material-symbols-outlined text-[18px]">
            arrow_back
          </span>
          <span>Back to Email Login</span>
        </button>

        <div className="text-center pt-1">
          <button
            type="button"
            onClick={onUseEmailSignup}
            className="auth-focusable text-xs font-semibold rounded px-2 py-1 transition-opacity hover:opacity-80"
            style={{ color: t.accent }}
          >
            New to FinMitra? Create an account with Email
          </button>
        </div>
      </div>
    </AuthBackdrop>
  );
}
