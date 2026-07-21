import React from 'react';
import { X, ShieldCheck, FileText, CheckCircle2 } from 'lucide-react';
import { GLOVE_DATA } from '../../data/productData';
import { useCart } from '../../context/CartContext';
import { soundManager } from '../../utils/SoundController';

export const SpecSheetModal = () => {
  const { isSpecModalOpen, setIsSpecModalOpen, addToCart } = useCart();

  if (!isSpecModalOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="bg-[#0D0F17] border-2 border-[#E63946] w-full max-w-3xl rounded-xl shadow-hud-red overflow-hidden relative hud-bracket max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="bg-[#141722] border-b border-hud-border p-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <FileText className="w-5 h-5 text-[#E63946]" />
            <div>
              <h2 className="font-display font-black text-lg text-slate-100 uppercase tracking-wider">
                AUDITED WEAPON SPEC SHEET // {GLOVE_DATA.name}
              </h2>
              <p className="font-mono text-xs text-slate-400">
                SERIAL TELEMETRY: {GLOVE_DATA.sku}
              </p>
            </div>
          </div>
          <button
            onClick={() => {
              soundManager.playClick();
              setIsSpecModalOpen(false);
            }}
            className="text-slate-400 hover:text-white p-2 rounded bg-hud-card border border-hud-border"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Spec Sheet Content */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 text-slate-300 font-sans text-xs">
          {/* Key Specs Grid */}
          <div>
            <h3 className="font-display font-bold text-sm text-[#E63946] tracking-wider uppercase mb-3 border-b border-hud-border pb-1">
              MATERIAL & ARCHITECTURE MATRIX
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 font-mono">
              <div className="bg-hud-card p-3 rounded border border-hud-border/60">
                <span className="text-slate-500 block text-[10px]">IMPACT ABSORPTION LAYER</span>
                <span className="text-slate-200 font-bold">4-Layer Quad-Core Injected EVA & Gel Matrix</span>
              </div>
              <div className="bg-hud-card p-3 rounded border border-hud-border/60">
                <span className="text-slate-500 block text-[10px]">OUTER SHELL COMPOSITE</span>
                <span className="text-slate-200 font-bold">1.2mm Carbon-Matrix Synthetic Leather</span>
              </div>
              <div className="bg-hud-card p-3 rounded border border-hud-border/60">
                <span className="text-slate-500 block text-[10px]">WRIST LOCK MECHANISM</span>
                <span className="text-slate-200 font-bold">360° Dual Hook-and-Loop Industrial Velcro</span>
              </div>
              <div className="bg-hud-card p-3 rounded border border-hud-border/60">
                <span className="text-slate-500 block text-[10px]">INTERNAL CLIMATE LINING</span>
                <span className="text-slate-200 font-bold">AeroMesh™ Silver-Ion Wicking Fabric</span>
              </div>
            </div>
          </div>

          {/* Hotspots Breakdown */}
          <div>
            <h3 className="font-display font-bold text-sm text-[#E63946] tracking-wider uppercase mb-3 border-b border-hud-border pb-1">
              TACTICAL ZONE DETAILS
            </h3>
            <div className="space-y-3">
              {GLOVE_DATA.hotspots.map((hs) => (
                <div key={hs.id} className="bg-hud-card p-3.5 rounded border border-hud-border/60">
                  <div className="flex items-center space-x-2 text-[#E63946] font-display font-bold text-xs uppercase">
                    <ShieldCheck className="w-4 h-4" />
                    <span>{hs.title}</span>
                  </div>
                  <p className="text-slate-300 mt-1 leading-relaxed">{hs.summary}</p>
                  <ul className="mt-2 space-y-1 text-slate-400">
                    {hs.bullets.map((b, i) => (
                      <li key={i} className="flex items-center space-x-2">
                        <CheckCircle2 className="w-3 h-3 text-emerald-400 shrink-0" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="bg-[#141722] border-t border-hud-border p-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="font-mono text-xs text-slate-400">
            PRICE: <span className="text-white font-bold text-sm">£80 GBP</span> (INC. FREE UK SHIPPING)
          </div>
          <div className="flex items-center space-x-3 w-full sm:w-auto">
            <button
              onClick={() => setIsSpecModalOpen(false)}
              className="px-4 py-2 bg-hud-card hover:bg-hud-panel border border-hud-border text-slate-300 text-xs font-display uppercase font-bold rounded"
            >
              CLOSE AUDIT
            </button>
            <button
              onClick={() => {
                setIsSpecModalOpen(false);
                addToCart();
              }}
              className="flex-1 sm:flex-none px-6 py-2.5 bg-[#E63946] hover:bg-[#FF2A3B] text-white font-display font-bold text-xs tracking-wider uppercase clip-tactical shadow-hud-red"
            >
              EQUIP NOW (£80)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
