import React, { useState } from 'react';
import { GLOVE_DATA } from '../../data/productData';
import { soundManager } from '../../utils/SoundController';

export const GloveCanvas3D = ({ colorway, activeHotspot, setActiveHotspot }) => {
  const [isIframeLoaded, setIsIframeLoaded] = useState(false);

  return (
    <div className="w-full h-[480px] sm:h-[580px] relative rounded-xl border border-hud-border/80 bg-gradient-to-b from-[#0A0C12] via-[#0E111A] to-[#07080A] shadow-2xl overflow-hidden hud-bracket">
      {/* Tactical Grid & Ambient Overlay */}
      <div className="absolute inset-0 hud-grid-pattern opacity-20 pointer-events-none z-10"></div>

      {/* Top Telemetry Overlay */}
      <div className="absolute top-4 left-4 z-20 font-mono text-[11px] space-y-1 bg-black/75 p-2.5 rounded border border-hud-border/80 backdrop-blur-md">
        <div className="text-[#E63946] font-bold flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-[#E63946] animate-pulse"></span>
          <span>SKETCHFAB 3D MODEL ACTIVE</span>
        </div>
        <div className="text-slate-300">MODEL: REAL PRO BOXING GLOVE</div>
        <div className="text-slate-400">AUTHOR: INCG5764 // 360° VIEW</div>
      </div>

      {/* Equipped Colorway Tag (Top Right) */}
      <div className="absolute top-4 right-4 z-20 font-mono text-[11px] bg-black/75 px-3 py-1.5 rounded border border-hud-border/80 backdrop-blur-md flex items-center space-x-2">
        <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: colorway.accent }}></span>
        <span className="text-slate-200 font-bold uppercase">{colorway.name} ({colorway.code})</span>
      </div>

      {/* Loading Spinner Indicator */}
      {!isIframeLoaded && (
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-[#0C0E15] space-y-3 font-mono">
          <div className="w-12 h-12 rounded-full border-2 border-[#E63946] border-t-transparent animate-spin"></div>
          <span className="text-xs text-slate-300 tracking-wider">LOADING HIGH-RES 3D MODEL...</span>
        </div>
      )}

      {/* Embedded Sketchfab 3D Model Viewer */}
      <iframe
        title="Boxing Glove 3D Model"
        className="w-full h-full border-0 relative z-0"
        src="https://sketchfab.com/models/5b464201104949e09f77f2d1cf8b60c3/embed?autostart=1&internal=1&tracking=0&ui_ar=0&ui_infos=0&ui_snapshots=0&ui_stop=0&ui_watermark=0&ui_watermark_link=0&ui_theme=dark"
        allow="autoplay; fullscreen; xr-spatial-tracking"
        onLoad={() => setIsIframeLoaded(true)}
      ></iframe>

      {/* Bottom Hint Bar */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 font-mono text-[10px] text-slate-300 bg-black/80 px-3 py-1.5 rounded-full border border-hud-border/80 pointer-events-none tracking-widest uppercase shadow-lg">
        Click & Drag to rotate 360° | Scroll to zoom in/out
      </div>
    </div>
  );
};
