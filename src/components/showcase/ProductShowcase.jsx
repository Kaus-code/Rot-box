import React from 'react';
import { ShoppingBag, ShieldAlert, Check, Sparkles, SlidersHorizontal } from 'lucide-react';
import { GLOVE_DATA } from '../../data/productData';
import { useCart } from '../../context/CartContext';
import { soundManager } from '../../utils/SoundController';

export const ProductShowcase = () => {
  const {
    activeColorway,
    setActiveColorway,
    activeSize,
    setActiveSize,
    addToCart
  } = useCart();

  return (
    <section id="catalog" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-hud-border/60">
      {/* Section Title */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
        <div>
          <div className="flex items-center space-x-2 text-[#E63946] font-mono text-xs font-bold tracking-widest uppercase mb-1">
            <SlidersHorizontal className="w-4 h-4" />
            <span>CUSTOMIZER & CATALOG GRID</span>
          </div>
          <h2 className="font-display font-black text-3xl sm:text-4xl text-slate-100 uppercase tracking-tight">
            EQUIPMENT COLORWAYS & SIZES
          </h2>
          <p className="text-xs text-slate-400 font-mono mt-1">
            Choose your combat finish and glove weight. All variants include 4-Layer Injection Foam and Lifetime Warranty.
          </p>
        </div>

        <div className="flex items-center space-x-2 font-mono text-xs text-slate-400">
          <span className="text-emerald-400 font-bold">● ALL VARIANTS IN STOCK</span>
        </div>
      </div>

      {/* Grid of Colorway Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {GLOVE_DATA.colorways.map((colorway) => {
          const isCurrentActive = activeColorway.id === colorway.id;
          return (
            <div
              key={colorway.id}
              className={`bg-hud-card border transition-all rounded-xl p-5 relative flex flex-col justify-between hud-bracket group ${
                isCurrentActive
                  ? 'border-[#E63946] shadow-hud-red bg-[#0F111A]'
                  : 'border-hud-border hover:border-slate-400'
              }`}
            >
              {/* Badge */}
              <div className="flex items-center justify-between mb-4">
                <span className="bg-[#E63946] text-white text-[9px] font-mono font-bold px-2 py-0.5 clip-badge uppercase">
                  {colorway.badge}
                </span>
                <span className="font-mono text-[10px] text-slate-400">
                  {colorway.code}
                </span>
              </div>

              {/* Glove Graphic Preview Block */}
              <div
                onClick={() => {
                  soundManager.playClick();
                  setActiveColorway(colorway);
                }}
                className="w-full h-44 rounded-lg flex flex-col items-center justify-center relative cursor-pointer group-hover:scale-105 transition-transform overflow-hidden my-2 border border-hud-border/40"
                style={{
                  background: `radial-gradient(circle, ${colorway.hex} 0%, #07080A 85%)`
                }}
              >
                {/* 3D Glove Icon graphic */}
                <div
                  className="w-20 h-20 rounded-full flex items-center justify-center font-display font-black text-3xl shadow-xl border-2 transition-transform"
                  style={{
                    backgroundColor: colorway.hex,
                    borderColor: colorway.accent,
                    color: colorway.accent
                  }}
                >
                  🥊
                </div>
                <div className="absolute bottom-2 font-mono text-[10px] text-slate-300 bg-black/60 px-2 py-0.5 rounded border border-white/10">
                  CLICK TO VIEW 3D
                </div>
              </div>

              {/* Details */}
              <div className="space-y-3 mt-2">
                <div>
                  <h3 className="font-display font-black text-lg text-slate-100 uppercase tracking-wider">
                    {colorway.name}
                  </h3>
                  <p className="font-mono text-xs text-slate-400">
                    Finish: Matte Hydrophobic Shell
                  </p>
                </div>

                <div className="flex items-center justify-between border-t border-hud-border/60 pt-3">
                  <div>
                    <span className="font-display font-black text-xl text-[#E63946]">£80</span>
                    <span className="text-[10px] font-mono text-slate-400 block">GBP</span>
                  </div>

                  <button
                    onClick={() => {
                      soundManager.playEquip();
                      setActiveColorway(colorway);
                      addToCart(colorway, activeSize);
                    }}
                    className={`px-4 py-2 text-xs font-display font-bold uppercase clip-tactical flex items-center space-x-1.5 transition-all ${
                      isCurrentActive
                        ? 'bg-[#E63946] text-white hover:bg-[#FF2A3B] shadow-hud-red'
                        : 'bg-hud-panel text-slate-200 border border-hud-border hover:border-[#E63946]'
                    }`}
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>EQUIP</span>
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
