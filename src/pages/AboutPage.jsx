import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, Target, Heart, Zap, Award, Users, ArrowRight, CheckCircle2, MapPin, Globe } from 'lucide-react';

const AboutPage = () => {
  return (
    <div className="space-y-0">
      {/* Page Header */}
      <section className="pt-8 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="flex items-center space-x-2 text-[#E63946] font-mono text-xs font-bold tracking-widest uppercase mb-2">
          <Shield className="w-4 h-4" />
          <span>ABOUT ROTTWEILER BOXING</span>
        </div>
        <h1 className="font-display font-black text-4xl sm:text-5xl text-slate-100 uppercase tracking-tight">
          OUR STORY
        </h1>
        <p className="text-sm text-slate-400 font-mono mt-2 max-w-2xl">
          Born in the gyms of London. Built for fighters who refuse to compromise.
        </p>
      </section>

      {/* Brand Story */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-hud-border/40">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center space-x-2 text-[#E63946] font-mono text-xs font-bold tracking-widest uppercase bg-[#E63946]/10 px-3 py-1 rounded border border-[#E63946]/30">
              <Target className="w-4 h-4" />
              <span>THE ORIGIN</span>
            </div>
            <h2 className="font-display font-black text-3xl sm:text-4xl text-slate-100 uppercase tracking-tight">
              COMBAT-TESTED SINCE DAY ONE
            </h2>
            <div className="space-y-4 text-sm text-slate-300 leading-relaxed">
              <p>
                Rottweiler Boxing was founded with a singular mission: to create boxing equipment 
                that professional fighters can trust with their careers. Too many brands cut corners 
                on materials, padding density, and wrist protection — we decided to do the opposite.
              </p>
              <p>
                Our founder, a former competitive boxer and combat sports coach with over 18 years 
                of ring experience, grew frustrated with the gap between premium pricing and 
                standard-grade equipment. Gloves that cracked after three months. Wrist straps 
                that loosened mid-round. Padding that compressed and lost its absorption.
              </p>
              <p>
                Rottweiler was born to solve these problems. Every product we make is tested 
                through thousands of rounds on heavy bags, sparring sessions, and professional 
                training camps before it reaches our shelves. We don't release products — we 
                deploy equipment.
              </p>
            </div>
          </div>

          {/* Brand visual */}
          <div className="bg-hud-card border border-hud-border/80 rounded-xl p-8 space-y-6 hud-bracket">
            <div className="flex items-center space-x-3 border-b border-hud-border/60 pb-4">
              <div className="w-14 h-14 bg-gradient-to-br from-[#E63946] to-[#991B1B] clip-tactical flex items-center justify-center">
                <span className="font-display font-black text-white text-xl">RTW</span>
              </div>
              <div>
                <div className="font-display font-black text-lg text-slate-100 uppercase tracking-wider">
                  ROTTWEILER BOXING
                </div>
                <div className="font-mono text-xs text-slate-400">EST. 2024 // LONDON, UK</div>
              </div>
            </div>

            <div className="space-y-4">
              {[
                { icon: MapPin, label: "HEADQUARTERS", value: "London, United Kingdom" },
                { icon: Globe, label: "SHIPPING", value: "UK-Wide Express Delivery" },
                { icon: Users, label: "ACTIVE OPERATORS", value: "500+ Professional Fighters" },
                { icon: Award, label: "WARRANTY", value: "Lifetime Stitching Guarantee" }
              ].map((item, idx) => (
                <div key={idx} className="flex items-center space-x-3">
                  <item.icon className="w-5 h-5 text-[#E63946] shrink-0" />
                  <div>
                    <span className="font-mono text-[10px] text-slate-500 block">{item.label}</span>
                    <span className="text-xs text-slate-200 font-bold">{item.value}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-hud-border/40">
        <div className="text-center mb-12">
          <h2 className="font-display font-black text-3xl sm:text-4xl text-slate-100 uppercase tracking-tight">
            OUR CORE VALUES
          </h2>
          <p className="text-sm text-slate-400 font-mono mt-2 max-w-xl mx-auto">
            The principles that drive every decision we make — from material sourcing to final stitching.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              icon: Shield,
              title: "UNCOMPROMISED PROTECTION",
              desc: "We use 4-layer quad-core injection foam — the same impact technology used in professional fight gear costing 3x our price. Your hands and wrists deserve the best defence available.",
              points: ["Quad-Core EVA & Gel Matrix", "360° wrist lock system", "Anatomical thumb guard"]
            },
            {
              icon: Heart,
              title: "BUILT WITH INTEGRITY",
              desc: "No shortcuts. No cheap materials dressed up in marketing. Every Rottweiler glove uses 1.2mm carbon-matrix synthetic leather with quad-bonded stitching rated for a lifetime.",
              points: ["Military-grade materials", "Hand-inspected quality control", "Lifetime warranty on all seams"]
            },
            {
              icon: Zap,
              title: "FIGHTER-FIRST DESIGN",
              desc: "Every design decision starts with a simple question: does this make the fighter perform better? From airflow ventilation to weight distribution, function always leads form.",
              points: ["AeroMesh™ palm ventilation", "Anti-bacterial silver-ion lining", "Optimised weight balance"]
            }
          ].map((value, idx) => (
            <div
              key={idx}
              className="bg-hud-card border border-hud-border/80 p-6 rounded-xl space-y-4 hud-bracket"
            >
              <div className="w-12 h-12 rounded-lg bg-[#E63946]/10 border border-[#E63946]/30 flex items-center justify-center">
                <value.icon className="w-6 h-6 text-[#E63946]" />
              </div>
              <h3 className="font-display font-bold text-slate-100 text-sm uppercase tracking-wider">
                {value.title}
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                {value.desc}
              </p>
              <div className="space-y-2 border-t border-hud-border/60 pt-3">
                {value.points.map((point, i) => (
                  <div key={i} className="flex items-center space-x-2 text-xs text-slate-300">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center border-t border-hud-border/40">
        <h2 className="font-display font-black text-2xl sm:text-3xl text-slate-100 uppercase tracking-tight mb-3">
          EXPERIENCE THE DIFFERENCE
        </h2>
        <p className="text-xs text-slate-400 font-mono max-w-md mx-auto mb-6">
          See why hundreds of professional fighters trust Rottweiler for their training and competition gear.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to="/shop"
            className="px-8 py-4 bg-[#E63946] hover:bg-[#FF2A3B] text-white font-display font-black text-sm tracking-wider uppercase clip-tactical shadow-hud-red flex items-center space-x-2 transition-all"
          >
            <span>SHOP NOW</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            to="/contact"
            className="px-8 py-4 bg-hud-card hover:bg-hud-panel text-slate-200 font-display font-bold text-sm tracking-wider uppercase border border-hud-border hover:border-[#E63946] flex items-center space-x-2 transition-colors rounded"
          >
            <span>CONTACT OUR TEAM</span>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
