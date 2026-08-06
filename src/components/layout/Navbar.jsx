import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ShoppingBag, Volume2, VolumeX, Shield, Activity, Target, SlidersHorizontal, MessageSquare, Info, Mail, Menu, X } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { soundManager } from '../../utils/SoundController';

export const Navbar = () => {
  const { cartItems, setIsCartOpen, isSoundMuted, toggleSound } = useCart();
  const totalItemCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { path: '/', label: 'HOME', icon: Target },
    { path: '/shop', label: 'SHOP GEAR', icon: SlidersHorizontal },
    { path: '/about', label: 'ABOUT US', icon: Info },
    { path: '/reviews', label: 'REVIEWS', icon: MessageSquare },
    { path: '/contact', label: 'CONTACT', icon: Mail }
  ];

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
              <span>HUD TELEMETRY: v2.5.0</span>
            </span>
            <span className="text-slate-500">|</span>
            <span className="text-slate-400">PING: 14ms (UK-CENTRAL)</span>
          </div>

          <div className="flex items-center space-x-4 text-slate-300">
            <span className="text-[#E63946] font-semibold flex items-center gap-1">
              <Shield className="w-3 h-3" /> FREE UK EXPRESS DISPATCH ON ALL ORDERS
            </span>
          </div>
        </div>
      </div>

      {/* Main Tactical Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between">
        {/* Brand Logo */}
        <Link to="/" className="flex items-center space-x-3 group">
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
        </Link>

        {/* Center Nav Links */}
        <nav className="hidden lg:flex items-center space-x-8 font-display font-semibold text-xs tracking-wider uppercase text-slate-300">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              onClick={() => soundManager.playClick()}
              className={({ isActive }) =>
                `flex items-center space-x-1.5 transition-colors ${
                  isActive ? 'text-[#E63946] font-extrabold' : 'hover:text-[#E63946]'
                }`
              }
            >
              <link.icon className="w-3.5 h-3.5" />
              <span>{link.label}</span>
            </NavLink>
          ))}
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
            className="relative flex items-center space-x-2.5 bg-[#E63946] hover:bg-[#FF2A3B] text-white px-4 py-2.5 clip-tactical font-display font-bold text-xs tracking-wider uppercase transition-all shadow-hud-red hover:shadow-red-500/50"
          >
            <ShoppingBag className="w-4 h-4" />
            <span className="hidden sm:inline">GEAR LOCKER</span>
            <span className="bg-black/40 text-white font-mono text-xs px-2 py-0.5 rounded border border-white/20">
              {totalItemCount}
            </span>
          </button>

          {/* Mobile Hamburger Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded bg-hud-card border border-hud-border text-slate-300 hover:text-white"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0C0E15] border-b border-hud-border px-4 py-4 space-y-3 font-display font-semibold text-sm uppercase">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              onClick={() => {
                soundManager.playClick();
                setMobileMenuOpen(false);
              }}
              className={({ isActive }) =>
                `flex items-center space-x-3 p-2.5 rounded border ${
                  isActive
                    ? 'bg-[#E63946]/10 border-[#E63946] text-[#E63946]'
                    : 'bg-hud-card border-hud-border text-slate-300'
                }`
              }
            >
              <link.icon className="w-4 h-4 text-[#E63946]" />
              <span>{link.label}</span>
            </NavLink>
          ))}
        </div>
      )}
    </header>
  );
};
