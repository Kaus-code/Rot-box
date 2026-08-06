import React from 'react';
import { ProductShowcase } from '../components/showcase/ProductShowcase';
import { FeatureComparison } from '../components/showcase/FeatureComparison';
import { Link } from 'react-router-dom';
import { ShoppingBag, ArrowRight, Star, ShieldCheck, Zap, Truck } from 'lucide-react';

const ShopPage = () => {
  return (
    <div className="space-y-0">
      {/* Page Header */}
      <section className="pt-8 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="flex items-center space-x-2 text-[#E63946] font-mono text-xs font-bold tracking-widest uppercase mb-2">
          <ShoppingBag className="w-4 h-4" />
          <span>EQUIPMENT ARMORY</span>
        </div>
        <h1 className="font-display font-black text-4xl sm:text-5xl text-slate-100 uppercase tracking-tight">
          SHOP COMBAT GEAR
        </h1>
        <p className="text-sm text-slate-400 font-mono mt-2 max-w-2xl">
          Browse our full range of combat-engineered boxing equipment. Select your colorway, weight class, and equip for maximum performance.
        </p>

        {/* Trust strip */}
        <div className="flex flex-wrap items-center gap-6 mt-6 text-xs font-mono text-slate-400">
          <span className="flex items-center space-x-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>LIFETIME WARRANTY</span>
          </span>
          <span className="flex items-center space-x-1.5">
            <Truck className="w-4 h-4 text-[#E63946]" />
            <span>FREE UK SHIPPING</span>
          </span>
          <span className="flex items-center space-x-1.5">
            <Zap className="w-4 h-4 text-amber-400" />
            <span>SAME-DAY DISPATCH</span>
          </span>
          <span className="flex items-center space-x-1.5">
            <Star className="w-4 h-4 text-amber-400" />
            <span>4.9 ★ RATED</span>
          </span>
        </div>
      </section>

      {/* Product Showcase (Colorways Grid) */}
      <ProductShowcase />

      {/* Feature Comparison Table */}
      <FeatureComparison />

      {/* Bottom CTA */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center border-t border-hud-border/40">
        <h2 className="font-display font-black text-2xl sm:text-3xl text-slate-100 uppercase tracking-tight mb-3">
          STILL HAVE QUESTIONS?
        </h2>
        <p className="text-xs text-slate-400 font-mono max-w-md mx-auto mb-6">
          Read what professional fighters and coaches have to say, or get in touch with our team.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to="/reviews"
            className="px-6 py-3 bg-hud-card hover:bg-hud-panel text-slate-200 font-display font-bold text-xs tracking-wider uppercase border border-hud-border hover:border-[#E63946] flex items-center space-x-2 transition-colors rounded"
          >
            <Star className="w-4 h-4 text-[#E63946]" />
            <span>READ REVIEWS</span>
          </Link>
          <Link
            to="/contact"
            className="px-6 py-3 bg-hud-card hover:bg-hud-panel text-slate-200 font-display font-bold text-xs tracking-wider uppercase border border-hud-border hover:border-[#E63946] flex items-center space-x-2 transition-colors rounded"
          >
            <span>CONTACT US</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default ShopPage;
