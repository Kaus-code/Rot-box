import React from 'react';
import { ShieldAlert, Lock, Award, Zap } from 'lucide-react';
import { GLOVE_DATA } from '../../data/productData';

const iconMap = {
  ShieldAlert: ShieldAlert,
  Lock: Lock,
  Award: Award,
  Zap: Zap
};

export const TacticalStatBars = () => {
  return (
    <div className="bg-hud-card/80 border border-hud-border/80 p-5 rounded-xl shadow-hud-card space-y-4 hud-bracket">
      <div className="flex items-center justify-between border-b border-hud-border/60 pb-3">
        <div className="flex items-center space-x-2">
          <span className="w-2 h-2 rounded-full bg-[#E63946] animate-ping"></span>
          <h3 className="font-display font-black text-sm tracking-widest text-slate-100 uppercase">
            WEAPON METRICS // HUD STATS
          </h3>
        </div>
        <span className="font-mono text-[11px] text-[#E63946] font-bold">
          COMBAT AUDITED
        </span>
      </div>

      <div className="space-y-4">
        {GLOVE_DATA.stats.map((stat, idx) => {
          const IconComponent = iconMap[stat.icon] || ShieldAlert;
          return (
            <div key={idx} className="space-y-1.5 group">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="flex items-center space-x-2 text-slate-200 group-hover:text-[#E63946] transition-colors">
                  <IconComponent className="w-3.5 h-3.5 text-[#E63946]" />
                  <span className="font-bold tracking-wider">{stat.label}</span>
                </span>
                <span className="font-display font-extrabold text-sm text-[#E63946] text-glow-red">
                  {stat.score}<span className="text-slate-500 font-mono text-xs">/100</span>
                </span>
              </div>

              {/* Progress Bar Container */}
              <div className="h-3 bg-[#0A0C11] border border-hud-border rounded-xs p-0.5 relative overflow-hidden flex items-center">
                {/* Tactical grid background segments */}
                <div className="absolute inset-0 flex justify-between px-1 pointer-events-none opacity-20">
                  <div className="w-px h-full bg-slate-400"></div>
                  <div className="w-px h-full bg-slate-400"></div>
                  <div className="w-px h-full bg-slate-400"></div>
                </div>

                {/* Animated Fill */}
                <div
                  className="h-full bg-gradient-to-r from-[#991B1B] via-[#E63946] to-[#FF2A3B] rounded-xs shadow-hud-red transition-all duration-1000 ease-out"
                  style={{ width: `${stat.score}%` }}
                ></div>
              </div>
              <p className="text-[10px] font-mono text-slate-400 text-right">
                {stat.detail}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};
