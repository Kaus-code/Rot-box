import React from 'react';
import { Eye, ShoppingBag, ShieldCheck, Zap, Award } from 'lucide-react';
import { GloveCanvas3D } from './GloveCanvas3D';
import { TacticalStatBars } from './TacticalStatBars';
import { HotspotOverlay } from './HotspotOverlay';
import { GLOVE_DATA } from '../../data/productData';
import { useCart } from '../../context/CartContext';
import { soundManager } from '../../utils/SoundController';

export const WeaponInspectHero = () => {
  const {
    activeColorway,
    setActiveColorway,
    activeSize,
    setActiveSize,
    activeHotspot,
    setActiveHotspot,
    setIsSpecModalOpen,
    addToCart
  } = useCart();

  return (
    <section id="weapon-inspect" className="relative pt-6 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Top Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 border-b border-hud-border/80 pb-6 gap-4">
        <div>
          <div className="flex items-center space-x-2 text-[#E63946] font-mono text-xs font-bold tracking-widest uppercase mb-1">
            <span className="w-2.5 h-2.5 bg-[#E63946] animate-pulse rounded-full"></span>
            <span>LOADOUT // WEAPON INSPECT MODE</span>
          </div>
          <h1 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-slate-100 uppercase tracking-tight">
            {GLOVE_DATA.name}
          </h1>
          <p className="font-mono text-sm text-slate-400 mt-1 flex items-center space-x-3">
            <span>{GLOVE_DATA.subtitle}</span>
            <span>•</span>
            <span className="text-emerald-400 font-semibold">SKU: {GLOVE_DATA.sku}</span>
          </p>
        </div>

        {/* Rating & Dispatch Quick Tag */}
        <div className="flex items-center space-x-4 bg-hud-card p-3 rounded-lg border border-hud-border/80 shrink-0">
          <div className="text-right font-mono">
            <div className="flex items-center space-x-1 justify-end text-amber-400 font-bold text-sm">
              <span>★ {GLOVE_DATA.rating} / 5.0</span>
            </div>
            <span className="text-[10px] text-slate-400 uppercase">
              {GLOVE_DATA.reviewCount} VERIFIED COMBAT LOGS
            </span>
          </div>
          <div className="h-8 w-px bg-hud-border"></div>
          <div className="font-display font-black text-2xl text-[#E63946]">
            £80
            <span className="text-slate-400 font-mono text-xs font-normal block">FREE UK SHIPPING</span>
          </div>
        </div>
      </div>

      {/* Main Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: 3D Interactive Glove Canvas & Hotspots (8 cols) */}
        <div className="lg:col-span-8 space-y-6">
          <GloveCanvas3D
            colorway={activeColorway}
            activeHotspot={activeHotspot}
            setActiveHotspot={setActiveHotspot}
          />

          {/* Interactive Hotspot Pills & Detailed Overlay */}
          <HotspotOverlay
            activeHotspot={activeHotspot}
            setActiveHotspot={setActiveHotspot}
          />

          {/* Colorway Quick Selector under canvas */}
          <div className="bg-hud-card p-4 rounded-xl border border-hud-border/80 flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="font-mono text-xs text-slate-400 uppercase block mb-1">
                EQUIPPED COLORWAY:
              </span>
              <span className="font-display font-bold text-slate-100 text-sm uppercase">
                {activeColorway.name} ({activeColorway.code})
              </span>
            </div>

            <div className="flex items-center space-x-3">
              {GLOVE_DATA.colorways.map((cw) => {
                const isSelected = activeColorway.id === cw.id;
                return (
                  <button
                    key={cw.id}
                    onClick={() => {
                      soundManager.playClick();
                      setActiveColorway(cw);
                    }}
                    title={cw.name}
                    className={`w-9 h-9 rounded-md flex items-center justify-center border-2 transition-all ${
                      isSelected
                        ? 'border-[#E63946] scale-110 shadow-hud-red'
                        : 'border-hud-border hover:border-slate-400'
                    }`}
                    style={{ backgroundColor: cw.hex }}
                  >
                    {isSelected && (
                      <span className="w-2 h-2 rounded-full bg-[#E63946]"></span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Column: Stat Bars & High-Converting CTAs (4 cols) */}
        <div className="lg:col-span-4 space-y-6">
          {/* Tactical Stat Bars */}
          <TacticalStatBars />

          {/* Size Configurator */}
          <div className="bg-hud-card/80 border border-hud-border/80 p-5 rounded-xl space-y-3">
            <div className="flex items-center justify-between font-mono text-xs text-slate-300">
              <span className="font-bold uppercase text-slate-200">SELECT WEIGHT / SIZE:</span>
              <span className="text-[#E63946] font-semibold">{activeSize.oz}</span>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {GLOVE_DATA.sizes.map((sz) => {
                const isSelected = activeSize.id === sz.id;
                return (
                  <button
                    key={sz.id}
                    onClick={() => {
                      soundManager.playClick();
                      setActiveSize(sz);
                    }}
                    className={`p-2.5 rounded border text-center transition-all ${
                      isSelected
                        ? 'bg-[#E63946] text-white border-red-500 shadow-hud-red font-bold'
                        : 'bg-hud-panel text-slate-300 border-hud-border hover:border-slate-400'
                    }`}
                  >
                    <div className="font-display text-sm font-bold">{sz.oz}</div>
                    <div className="text-[9px] font-mono opacity-80 mt-0.5 truncate">{sz.target}</div>
                  </button>
                );
              })}
            </div>
            <p className="text-[11px] font-mono text-slate-400">
              {activeSize.desc}
            </p>
          </div>

          {/* High-Converting CTA Buttons */}
          <div className="space-y-3 pt-2">
            <button
              onClick={() => {
                soundManager.playEquip();
                addToCart();
              }}
              className="w-full py-4 bg-[#E63946] hover:bg-[#FF2A3B] text-white font-display font-black text-base tracking-wider uppercase clip-tactical shadow-hud-red hover:shadow-red-500/50 flex items-center justify-center space-x-3 transition-all transform hover:-translate-y-0.5"
            >
              <ShoppingBag className="w-5 h-5" />
              <span>EQUIP / ORDER NOW (£80)</span>
            </button>

            <button
              onClick={() => {
                soundManager.playInspect();
                setIsSpecModalOpen(true);
              }}
              className="w-full py-3.5 bg-hud-card hover:bg-hud-panel text-slate-200 font-display font-bold text-xs tracking-wider uppercase border border-hud-border hover:border-[#E63946] flex items-center justify-center space-x-2 transition-colors rounded"
            >
              <Eye className="w-4 h-4 text-[#E63946]" />
              <span>INSPECT SPEC SHEET TELEMETRY</span>
            </button>
          </div>

          {/* Trust Guarantees */}
          <div className="bg-[#0A0C11] p-3.5 rounded border border-hud-border/60 text-xs font-mono space-y-2 text-slate-400">
            <div className="flex items-center space-x-2 text-slate-300">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>LIFETIME STITCHING WARRANTY INCLUDED</span>
            </div>
            <div className="flex items-center space-x-2 text-slate-300">
              <Zap className="w-4 h-4 text-[#E63946] shrink-0" />
              <span>SAME DAY UK DISPATCH (BEFORE 2 PM GMT)</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
