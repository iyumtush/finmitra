import React from 'react';

export default function RupeeCoinLoader({ fullscreen = false }) {
  const content = (
    <div className="relative flex items-center justify-center select-none">
      {/* Outer Rotating Glowing Cyan Ring */}
      <div className="absolute w-20 h-20 rounded-full border-2 border-transparent border-t-cyan-400 border-r-cyan-400/60 animate-spin"></div>
      
      {/* Inner Counter-Rotating Subtle Ring */}
      <div 
        className="absolute w-16 h-16 rounded-full border border-transparent border-b-cyan-300/50 border-l-cyan-300/50 animate-spin"
        style={{ animationDirection: 'reverse', animationDuration: '1.4s' }}
      ></div>

      {/* Soft Ambient Glow Halo */}
      <div className="absolute w-14 h-14 rounded-full bg-cyan-400/25 blur-md animate-pulse"></div>

      {/* Small FinMitra Logo with Gentle Float Animation */}
      <div className="relative w-12 h-12 rounded-xl bg-white/10 backdrop-blur-md p-2 flex items-center justify-center shadow-lg border border-white/20 animate-floatGentle">
        <img 
          src="/logo.png" 
          alt="Loading..." 
          className="w-full h-full object-contain drop-shadow" 
        />
      </div>
    </div>
  );

  if (fullscreen) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm pointer-events-auto">
        {content}
      </div>
    );
  }

  return content;
}
