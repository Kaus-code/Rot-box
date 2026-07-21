import React from 'react';

export const HUDGridBackground = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Background HUD Grid */}
      <div className="absolute inset-0 hud-grid-pattern opacity-40"></div>

      {/* Top Left HUD Bracket */}
      <div className="absolute top-4 left-4 w-12 h-12 border-t-2 border-l-2 border-[#E63946]/40 opacity-70 hidden sm:block"></div>
      {/* Top Right HUD Bracket */}
      <div className="absolute top-4 right-4 w-12 h-12 border-t-2 border-r-2 border-[#E63946]/40 opacity-70 hidden sm:block"></div>
      {/* Bottom Left HUD Bracket */}
      <div className="absolute bottom-4 left-4 w-12 h-12 border-b-2 border-l-2 border-[#E63946]/40 opacity-70 hidden sm:block"></div>
      {/* Bottom Right HUD Bracket */}
      <div className="absolute bottom-4 right-4 w-12 h-12 border-b-2 border-r-2 border-[#E63946]/40 opacity-70 hidden sm:block"></div>

      {/* Ambient Crimson Laser Vignette */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#E63946]/10 blur-[120px] rounded-full"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#E63946]/5 blur-[140px] rounded-full"></div>

      {/* Scanline subtle overlay */}
      <div className="absolute inset-0 scanline-overlay opacity-20"></div>
    </div>
  );
};
