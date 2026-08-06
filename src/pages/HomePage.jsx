import React from 'react';
import { WeaponInspectHero } from '../components/hero/WeaponInspectHero';
import { Link } from 'react-router-dom';
import { ShieldCheck, Zap, Award, Truck, ArrowRight, Star, Users, Package } from 'lucide-react';
import { GLOVE_DATA } from '../data/productData';

const HomePage = () => {
  return (
    <div className="space-y-0">
      {/* Hero Section with 3D Glove */}
      <WeaponInspectHero />

      {/* Why Rottweiler - Value Propositions */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <div className="inline-flex items-center space-x-2 text-[#E63946] font-mono text-xs font-bold tracking-widest uppercase bg-[#E63946]/10 px-3 py-1 rounded border border-[#E63946]/30 mb-3">
            <ShieldCheck className="w-4 h-4" />
            <span>WHY FIGHTERS CHOOSE ROTTWEILER</span>
          </div>
          <h2 className="font-display font-black text-3xl sm:text-4xl text-slate-100 uppercase tracking-tight">
            ENGINEERED FOR COMBAT EXCELLENCE
          </h2>
          <p className="text-sm text-slate-400 font-mono mt-2 max-w-2xl mx-auto">
            Every Rottweiler glove is precision-engineered with military-grade materials, 
            anatomical protection systems, and pro-tested durability standards.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              icon: ShieldCheck,
              title: "95% Impact Absorption",
              desc: "Quad-Core Injection Foam dissipates 95% of kinetic strike energy, protecting your knuckles through thousands of rounds.",
              accent: "#E63946"
            },
            {
              icon: Zap,
              title: "360° Wrist Lock",
              desc: "Dual-vent industrial velcro wrapping system eliminates wrist twisting and hyper-extension during heavy bag work.",
              accent: "#06B6D4"
            },
            {
              icon: Award,
              title: "Lifetime Warranty",
              desc: "Quad-bonded heavy duty nylon stitching guaranteed for life. We stand behind every seam and rivet.",
              accent: "#10B981"
            },
            {
              icon: Truck,
              title: "Same-Day UK Dispatch",
              desc: "Orders placed before 2 PM GMT ship same day via Royal Mail Tracked 24. Free express shipping on all orders.",
              accent: "#F59E0B"
            }
          ].map((item, idx) => (
            <div
              key={idx}
              className="bg-hud-card border border-hud-border/80 p-6 rounded-xl space-y-3 hud-bracket group hover:border-slate-500 transition-all duration-300"
            >
              <div
                className="w-12 h-12 rounded-lg flex items-center justify-center"
                style={{ backgroundColor: `${item.accent}15`, border: `1px solid ${item.accent}30` }}
              >
                <item.icon className="w-6 h-6" style={{ color: item.accent }} />
              </div>
              <h3 className="font-display font-bold text-slate-100 text-sm uppercase tracking-wider">
                {item.title}
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 border-t border-b border-hud-border/40 bg-[#0A0C11]">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { value: "10,000+", label: "GLOVES SOLD", icon: Package },
            { value: "4.9 ★", label: "AVERAGE RATING", icon: Star },
            { value: "500+", label: "ACTIVE FIGHTERS", icon: Users },
            { value: "24HR", label: "UK DISPATCH", icon: Truck }
          ].map((stat, idx) => (
            <div key={idx} className="text-center space-y-2">
              <stat.icon className="w-6 h-6 text-[#E63946] mx-auto" />
              <div className="font-display font-black text-3xl sm:text-4xl text-slate-100">
                {stat.value}
              </div>
              <div className="font-mono text-xs text-slate-400 tracking-widest uppercase">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center">
        <h2 className="font-display font-black text-3xl sm:text-4xl text-slate-100 uppercase tracking-tight mb-4">
          READY TO STEP INTO THE RING?
        </h2>
        <p className="text-sm text-slate-400 font-mono max-w-xl mx-auto mb-8">
          Explore our full range of combat-engineered boxing gloves. Choose your colorway, select your weight class, and equip for battle.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to="/shop"
            className="px-8 py-4 bg-[#E63946] hover:bg-[#FF2A3B] text-white font-display font-black text-sm tracking-wider uppercase clip-tactical shadow-hud-red flex items-center space-x-2 transition-all transform hover:-translate-y-0.5"
          >
            <span>BROWSE FULL CATALOG</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            to="/reviews"
            className="px-8 py-4 bg-hud-card hover:bg-hud-panel text-slate-200 font-display font-bold text-sm tracking-wider uppercase border border-hud-border hover:border-[#E63946] flex items-center space-x-2 transition-colors rounded"
          >
            <Star className="w-4 h-4 text-[#E63946]" />
            <span>READ FIGHTER REVIEWS</span>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
