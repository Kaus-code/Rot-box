import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Truck, RotateCcw, Lock, Send, Award, CheckCircle2 } from 'lucide-react';
import { soundManager } from '../../utils/SoundController';

export const Footer = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      soundManager.playSuccess();
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer className="bg-[#050608] border-t border-hud-border relative overflow-hidden text-slate-400 font-sans">
      {/* Top Guarantee Trust Bar */}
      <div className="border-b border-hud-border/60 bg-[#0A0C11] py-8 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="flex items-start space-x-3 p-4 bg-hud-card border border-hud-border/40 hud-bracket">
            <Truck className="w-8 h-8 text-[#E63946] shrink-0 mt-1" />
            <div>
              <h4 className="font-display font-bold text-slate-200 text-sm tracking-wider uppercase">FAST UK DISPATCH</h4>
              <p className="text-xs text-slate-400 mt-1">Orders placed before 2 PM GMT dispatch same day via Royal Mail Tracked 24.</p>
            </div>
          </div>

          <div className="flex items-start space-x-3 p-4 bg-hud-card border border-hud-border/40 hud-bracket">
            <Award className="w-8 h-8 text-[#E63946] shrink-0 mt-1" />
            <div>
              <h4 className="font-display font-bold text-slate-200 text-sm tracking-wider uppercase">LIFETIME STITCH WARRANTY</h4>
              <p className="text-xs text-slate-400 mt-1">Quad-bonded stitching guaranteed against seam tears for life.</p>
            </div>
          </div>

          <div className="flex items-start space-x-3 p-4 bg-hud-card border border-hud-border/40 hud-bracket">
            <RotateCcw className="w-8 h-8 text-[#E63946] shrink-0 mt-1" />
            <div>
              <h4 className="font-display font-bold text-slate-200 text-sm tracking-wider uppercase">30-DAY COMBAT TRIAL</h4>
              <p className="text-xs text-slate-400 mt-1">Test on bag or mitts for 30 days. Not satisfied? Hassle-free return.</p>
            </div>
          </div>

          <div className="flex items-start space-x-3 p-4 bg-hud-card border border-hud-border/40 hud-bracket">
            <Lock className="w-8 h-8 text-[#E63946] shrink-0 mt-1" />
            <div>
              <h4 className="font-display font-bold text-slate-200 text-sm tracking-wider uppercase">256-BIT ENCRYPTED</h4>
              <p className="text-xs text-slate-400 mt-1">Bank-level SSL security for card, Apple Pay, Google Pay & Klarna.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links & Newsletter */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="md:col-span-2 space-y-4">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-[#E63946] flex items-center justify-center font-display font-black text-white text-sm clip-tactical">
              RTW
            </div>
            <span className="font-display font-extrabold text-xl tracking-wider text-slate-100">
              ROTTWEILER BOXING
            </span>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed max-w-md">
            Rottweiler Boxing produces high-performance, combat-engineered equipment built for fighters who demand tactical durability, anatomical protection, and uncompromised strike power.
          </p>
          <div className="pt-2">
            <p className="font-mono text-xs text-slate-300 uppercase mb-2">JOIN OPERATOR BRIEFINGS (10% OFF FIRST ORDER)</p>
            {subscribed ? (
              <div className="flex items-center space-x-2 text-emerald-400 bg-emerald-950/40 border border-emerald-500/50 p-3 rounded text-xs font-mono">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>DISPATCH FREQUENCY CONFIRMED. USE CODE "WARZONE10" AT CHECKOUT!</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex max-w-md">
                <input
                  type="email"
                  required
                  placeholder="ENTER OPERATOR EMAIL..."
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-hud-card border border-hud-border text-slate-200 text-xs px-3 py-2.5 focus:outline-none focus:border-[#E63946] w-full font-mono"
                />
                <button
                  type="submit"
                  className="bg-[#E63946] hover:bg-[#FF2A3B] text-white px-4 py-2.5 text-xs font-display font-bold uppercase tracking-wider flex items-center space-x-1.5 shrink-0 transition-colors"
                >
                  <span>JOIN</span>
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            )}
          </div>
        </div>

        <div>
          <h5 className="font-display font-bold text-slate-200 text-sm tracking-wider uppercase mb-4 text-[#E63946]">
            TACTICAL WEAPONRY
          </h5>
          <ul className="space-y-2 text-xs font-mono">
            <li><Link to="/" className="hover:text-[#E63946] transition-colors">Home & 3D Inspect</Link></li>
            <li><Link to="/shop" className="hover:text-[#E63946] transition-colors">Shop All Equipment</Link></li>
            <li><Link to="/about" className="hover:text-[#E63946] transition-colors">About Rottweiler</Link></li>
            <li><Link to="/reviews" className="hover:text-[#E63946] transition-colors">Fighter Reviews</Link></li>
            <li><Link to="/contact" className="hover:text-[#E63946] transition-colors">Contact Support</Link></li>
          </ul>
        </div>

        <div>
          <h5 className="font-display font-bold text-slate-200 text-sm tracking-wider uppercase mb-4 text-[#E63946]">
            COMMAND & SUPPORT
          </h5>
          <ul className="space-y-2 text-xs font-mono">
            <li><span className="text-slate-500">HQ: London, United Kingdom</span></li>
            <li><span className="text-slate-400">Dispatch: Royal Mail 24 Tracked</span></li>
            <li><Link to="/contact" className="hover:text-[#E63946] transition-colors">Warranty & FAQ</Link></li>
            <li><Link to="/contact" className="hover:text-[#E63946] transition-colors">Returns & Exchanges</Link></li>
          </ul>
        </div>
      </div>

      {/* Bottom Telemetry Bar */}
      <div className="border-t border-hud-border/40 py-4 px-4 bg-[#030405] text-[11px] font-mono text-slate-500">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <div>
            © 2026 ROTTWEILER BOXING LTD. ALL RIGHTS RESERVED // ALL TACTICAL SPECIFICATIONS AUDITED.
          </div>
          <div className="flex space-x-4">
            <Link to="/contact" className="hover:text-slate-300">PRIVACY PROTOCOL</Link>
            <span>•</span>
            <Link to="/contact" className="hover:text-slate-300">TERMS OF ENGAGEMENT</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
