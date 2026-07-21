import React from 'react';
import { ShoppingBag, Volume2, VolumeX, Shield, Activity, Target } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { soundManager } from '../../utils/SoundController';

export const Navbar = () => {
  const { cartItems, setIsCartOpen, isSoundMuted, toggleSound } = useCart();
  const totalItemCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <header className="sticky top-0 z-40 bg-[#07080A]/90 backdrop-blur-md border-b border-hud-border/80">
      {/* Top Telemetry Bar */}
      <div className="bg-[#0C0E14] border-b border-hud-border/40 text-[11px] font-mono text-slate-400 py-1 px-4 hidden md:block">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-6">
            <span className="flex items-center space-x-2 text-emerald-400">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span>OPERATOR STORE ONLINE</span>
            </span>
            <span className="text-slate-500">|</span>
            <span className="flex items-center space-x-1.5 text-slate-300">
              <Activity className="w-3 h-3 text-[#E63946]" />
              <span>HUD TELEMETRY: v2.4.0</span>
            </span>
            <span className="text-slate-500">|</span>
            <span className="text-slate-400">PING: 14ms (UK-CENTRAL)</span>
          </div>

          <div className="flex items-center space-x-4 text-slate-300">
            <span className="text-[#E63946] font-semibold flex items-center gap-1">
              <Shield className="w-3 h-3" /> FREE UK EXPRESS DISPATCH ON ORDERS £80+
            </span>
          </div>
        </div>
      </div>

      {/* Main Tactical Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between">
        {/* Brand Logo */}
        <a href="#" className="flex items-center space-x-3 group">
          <div className="relative w-10 h-10 bg-gradient-to-br from-[#E63946] to-[#991B1B] p-0.5 clip-tactical shadow-hud-red transition-transform group-hover:scale-105">
            <div className="w-full h-full bg-[#0E1017] flex items-center justify-center font-display font-black text-xl text-[#E63946] tracking-tighter">
              RTW
            </div>
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="font-display font-extrabold text-xl tracking-wider text-slate-100 group-hover:text-[#E63946] transition-colors">
                ROTTWEILER
              </span>
              <span className="bg-[#E63946] text-white text-[10px] font-mono px-1.5 py-0.5 rounded font-bold uppercase tracking-widest clip-badge">
                PRO
              </span>
            </div>
            <p className="text-[10px] font-mono tracking-widest text-slate-400 uppercase -mt-0.5">
              TACTICAL COMBAT GEAR
            </p>
          </div>
        </a>

        {/* Center Nav Links */}
        <nav className="hidden lg:flex items-center space-x-8 font-display font-semibold text-sm tracking-wider uppercase text-slate-300">
          <a
            href="#weapon-inspect"
            onClick={() => soundManager.playClick()}
            className="hover:text-[#E63946] transition-colors flex items-center space-x-1.5 text-[#E63946]"
          >
            <Target className="w-4 h-4" />
            <span>WEAPON INSPECT</span>
          </a>
          <a
            href="#catalog"
            onClick={() => soundManager.playClick()}
            className="hover:text-[#E63946] transition-colors"
          >
            CATALOG & COLORS
          </a>
          <a
            href="#specs-comparison"
            onClick={() => soundManager.playClick()}
            className="hover:text-[#E63946] transition-colors"
          >
            TECH SPECS
          </a>
          <a
            href="#combat-logs"
            onClick={() => soundManager.playClick()}
            className="hover:text-[#E63946] transition-colors"
          >
            COMBAT LOGS
          </a>
        </nav>

        {/* Right Actions */}
        <div className="flex items-center space-x-3 sm:space-x-4">
          {/* Audio Synthesizer Toggle */}
          <button
            onClick={toggleSound}
            title={isSoundMuted ? "Enable Tactical SFX" : "Mute SFX"}
            className={`p-2.5 rounded-sm border transition-all ${
              isSoundMuted
                ? 'bg-hud-card border-hud-border text-slate-500 hover:text-slate-300'
                : 'bg-hud-panel border-[#E63946]/50 text-[#E63946] shadow-hud-red'
            }`}
          >
            {isSoundMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 animate-pulse" />}
          </button>

          {/* Tactical Cart Trigger */}
          <button
            onClick={() => {
              soundManager.playClick();
              setIsCartOpen(true);
            }}
            className="relative flex items-center space-x-2.5 bg-[#E63946] hover:bg-[#FF2A3B] text-white px-4 py-2.5 clip-tactical font-display font-bold text-sm tracking-wider uppercase transition-all shadow-hud-red hover:shadow-red-500/50"
          >
            <ShoppingBag className="w-4 h-4" />
            <span className="hidden sm:inline">GEAR LOCKER</span>
            <span className="bg-black/40 text-white font-mono text-xs px-2 py-0.5 rounded border border-white/20">
              {totalItemCount}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
};
