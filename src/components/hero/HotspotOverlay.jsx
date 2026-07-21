import React from 'react';
import { Crosshair, ShieldCheck, X, ChevronRight, Cpu } from 'lucide-react';
import { GLOVE_DATA } from '../../data/productData';
import { soundManager } from '../../utils/SoundController';

export const HotspotOverlay = ({ activeHotspot, setActiveHotspot }) => {
  return (
    <div className="space-y-4">
      {/* Hotspot Selector Pills */}
      <div className="flex flex-wrap gap-2">
        <span className="font-mono text-xs text-slate-400 self-center uppercase mr-1">
          INSPECT ZONES:
        </span>
        {GLOVE_DATA.hotspots.map((hs) => {
          const isActive = activeHotspot?.id === hs.id;
          return (
            <button
              key={hs.id}
              onClick={() => {
                soundManager.playInspect();
                setActiveHotspot(isActive ? null : hs);
              }}
              className={`px-3 py-1.5 font-display text-xs font-bold tracking-wider uppercase transition-all rounded clip-badge flex items-center space-x-1.5 border ${
                isActive
                  ? 'bg-[#E63946] text-white border-red-500 shadow-hud-red'
                  : 'bg-hud-card text-slate-300 border-hud-border hover:border-[#E63946]/60 hover:text-white'
              }`}
            >
              <Crosshair className={`w-3 h-3 ${isActive ? 'animate-spin' : ''}`} />
              <span>{hs.tag}</span>
            </button>
          );
        })}
      </div>

      {/* Active Hotspot Expanded Telemetry Card */}
      {activeHotspot ? (
        <div className="bg-hud-card/90 border border-[#E63946] p-5 rounded-lg shadow-hud-red relative hud-bracket animate-fadeIn">
          <div className="flex items-start justify-between">
            <div className="flex items-center space-x-2 text-[#E63946]">
              <Cpu className="w-5 h-5 animate-pulse" />
              <span className="font-mono text-xs font-bold tracking-widest uppercase">
                SPECIFICATION TELEMETRY // [{activeHotspot.tag}]
              </span>
            </div>
            <button
              onClick={() => {
                soundManager.playClick();
                setActiveHotspot(null);
              }}
              className="text-slate-400 hover:text-white p-1"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <h3 className="font-display font-black text-lg text-slate-100 uppercase tracking-wide mt-2">
            {activeHotspot.title}
          </h3>

          <p className="text-xs text-slate-300 mt-1 leading-relaxed">
            {activeHotspot.summary}
          </p>

          <div className="mt-3 space-y-1.5 border-t border-hud-border/60 pt-3">
            {activeHotspot.bullets.map((bullet, idx) => (
              <div key={idx} className="flex items-start space-x-2 text-xs text-slate-200">
                <ChevronRight className="w-3.5 h-3.5 text-[#E63946] shrink-0 mt-0.5" />
                <span>{bullet}</span>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="bg-hud-card/50 border border-hud-border/60 p-4 rounded-lg text-center font-mono text-xs text-slate-400 flex items-center justify-center space-x-2">
          <ShieldCheck className="w-4 h-4 text-[#E63946]" />
          <span>CLICK ANY 3D HOTSPOT OR ZONE PILL ABOVE TO AUDIT KEY SPECIFICATIONS</span>
        </div>
      )}
    </div>
  );
};
