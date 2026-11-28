import React, { useState, useEffect } from 'react';

const CALIBRATION_STEPS = [
  'Reconciling monthly cashflow baseline...',
  'Stress-testing 35% safe-servicing debt ratio...',
  'Configuring risk-adjusted investment persona...',
  'Calibrating personalized AI financial advisor...',
  'Finalizing sovereign encrypted dashboard...'
];

export default function RupeeCoinLoader({
  title = "Calibrating Your Financial Profile...",
  subtitle = "Synthesizing your financial inputs into actionable intelligence.",
  fullscreen = false
}) {
  const [stepIdx, setStepIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setStepIdx((prev) => (prev + 1) % CALIBRATION_STEPS.length);
    }, 1800);
    return () => clearInterval(timer);
  }, []);

  const content = (
    <div className="flex flex-col items-center justify-center text-center p-8 max-w-md mx-auto select-none">
      
      {/* 3D Flipping Rupee Coin Scene */}
      <div className="coin-3d-scene my-4">
        <div className="coin-3d">
          
          {/* Front Side: Indian Rupee (₹) Symbol */}
          <div className="coin-face coin-front">
            <div className="w-[74px] h-[74px] rounded-full border-2 border-dashed border-[#b45309]/50 flex flex-col items-center justify-center relative shadow-inner">
              <span className="text-[9px] font-black tracking-widest text-[#78350f] uppercase absolute top-1.5 opacity-90">
                FINMITRA
              </span>
              <span className="text-4xl font-black text-[#78350f] drop-shadow-[0_1px_1px_rgba(254,240,138,0.9)] my-auto font-sans leading-none pt-1">
                ₹
              </span>
              <span className="text-[7.5px] font-bold tracking-wider text-[#78350f] uppercase absolute bottom-1.5 opacity-80">
                SOVEREIGN
              </span>
            </div>
          </div>

          {/* Back Side: FinMitra Official Brand Logo */}
          <div className="coin-face coin-back">
            <div className="w-[74px] h-[74px] rounded-full border-2 border-dashed border-[#b45309]/50 flex flex-col items-center justify-center relative p-2 shadow-inner bg-gradient-to-tr from-[#b45309]/20 to-[#fde68a]/30">
              <img 
                src="/logo.png" 
                alt="FinMitra Coin Emblem" 
                className="w-10 h-10 object-contain drop-shadow-md"
              />
              <span className="text-[7.5px] font-extrabold tracking-widest text-[#78350f] uppercase mt-1">
                AI WEALTH
              </span>
            </div>
          </div>

        </div>

        {/* Dynamic Ground Shadow */}
        <div className="coin-shadow"></div>
      </div>

      {/* Loading Title & Message */}
      <div className="mt-5 space-y-2">
        <h3 className="text-xl font-bold tracking-tight text-on-surface">
          {title}
        </h3>
        <p className="text-xs text-on-surface-variant max-w-xs mx-auto">
          {subtitle}
        </p>
      </div>

      {/* Dynamic Progress Telemetry */}
      <div className="mt-6 w-full bg-surface-container-low rounded-xl p-3 border border-outline-variant/60">
        <div className="flex items-center justify-between text-xs text-on-surface-variant mb-2">
          <span className="flex items-center gap-1.5 font-medium text-secondary">
            <span className="w-2 h-2 rounded-full bg-secondary animate-ping"></span>
            Live Calibration
          </span>
          <span className="text-[11px] font-semibold text-outline">
            Phase {stepIdx + 1} of {CALIBRATION_STEPS.length}
          </span>
        </div>

        {/* Dynamic Text with key transition */}
        <p key={stepIdx} className="text-xs font-semibold text-on-surface animate-fadeIn text-left truncate">
          &bull; {CALIBRATION_STEPS[stepIdx]}
        </p>

        {/* Progress Bar Track */}
        <div className="w-full h-1.5 bg-surface-container-highest rounded-full mt-2.5 overflow-hidden">
          <div 
            className="h-full bg-secondary transition-all duration-500 rounded-full"
            style={{ width: `${((stepIdx + 1) / CALIBRATION_STEPS.length) * 100}%` }}
          ></div>
        </div>
      </div>

      {/* Security Stamp */}
      <div className="mt-4 flex items-center justify-center gap-1.5 text-[11px] text-outline">
        <span className="material-symbols-outlined text-[13px] text-secondary">
          verified_user
        </span>
        <span>Deterministic 256-Bit Encrypted Modeling</span>
      </div>

    </div>
  );

  if (fullscreen) {
    return (
      <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-md flex items-center justify-center p-4 animate-fadeIn">
        <div className="bg-surface-container-lowest rounded-2xl border border-outline-variant shadow-2xl overflow-hidden w-full max-w-md">
          {content}
        </div>
      </div>
    );
  }

  return content;
}
