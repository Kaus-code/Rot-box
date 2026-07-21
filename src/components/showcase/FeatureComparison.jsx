import React from 'react';
import { Shield, CheckCircle2, XCircle, Award } from 'lucide-react';
import { GLOVE_DATA } from '../../data/productData';

export const FeatureComparison = () => {
  return (
    <section id="specs-comparison" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-hud-border/60">
      <div className="text-center max-w-3xl mx-auto mb-12">
        <div className="inline-flex items-center space-x-2 text-[#E63946] font-mono text-xs font-bold tracking-widest uppercase bg-[#E63946]/10 px-3 py-1 rounded border border-[#E63946]/30 mb-2">
          <Award className="w-4 h-4" />
          <span>TECHNICAL AUDIT</span>
        </div>
        <h2 className="font-display font-black text-3xl sm:text-4xl text-slate-100 uppercase tracking-tight">
          ROTTWEILER APEX-V1 VS STANDARD GLOVES
        </h2>
        <p className="text-xs text-slate-400 font-mono mt-2">
          Engineered to outperform low-grade commercial gloves across kinetic absorption, wrist splinting, and material longevity.
        </p>
      </div>

      {/* Comparison Matrix Table */}
      <div className="bg-hud-card border border-hud-border rounded-xl shadow-2xl overflow-hidden hud-bracket">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#121520] border-b border-hud-border text-xs font-display uppercase tracking-wider">
                <th className="py-4 px-6 text-slate-300 w-1/3">FEATURE METRIC</th>
                <th className="py-4 px-6 text-[#E63946] w-1/3 bg-[#E63946]/10 border-x border-[#E63946]/40 font-black">
                  <div className="flex items-center space-x-2">
                    <Shield className="w-4 h-4" />
                    <span>ROTTWEILER APEX-V1</span>
                  </div>
                </th>
                <th className="py-4 px-6 text-slate-400 w-1/3">STANDARD TRAINING GLOVE</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-hud-border/50 text-xs font-sans text-slate-300">
              {GLOVE_DATA.comparisonTable.map((row, idx) => (
                <tr
                  key={idx}
                  className={idx % 2 === 0 ? 'bg-hud-card' : 'bg-hud-panel/50'}
                >
                  <td className="py-4 px-6 font-mono font-bold text-slate-200">
                    {row.feature}
                  </td>
                  <td className="py-4 px-6 bg-[#E63946]/5 border-x border-[#E63946]/30 font-semibold text-slate-100">
                    <div className="flex items-start space-x-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{row.rottweiler}</span>
                    </div>
                  </td>
                  <td className="py-4 px-6 text-slate-400">
                    <div className="flex items-start space-x-2">
                      <XCircle className="w-4 h-4 text-rose-500/70 shrink-0 mt-0.5" />
                      <span>{row.standard}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};
