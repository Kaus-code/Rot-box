import React from 'react';
import { CartProvider } from './context/CartContext';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { HUDGridBackground } from './components/ui/HUDGridBackground';
import { WeaponInspectHero } from './components/hero/WeaponInspectHero';
import { SpecSheetModal } from './components/hero/SpecSheetModal';
import { ProductShowcase } from './components/showcase/ProductShowcase';
import { FeatureComparison } from './components/showcase/FeatureComparison';
import { CombatLogs } from './components/showcase/CombatLogs';
import { CartDrawer } from './components/checkout/CartDrawer';
import { CheckoutModal } from './components/checkout/CheckoutModal';
import { OrderConfirmation } from './components/checkout/OrderConfirmation';

export default function App() {
  return (
    <CartProvider>
      <div className="min-h-screen bg-[#07080A] text-slate-100 font-sans relative selection:bg-[#E63946] selection:text-white overflow-x-hidden">
        {/* Tactical HUD Ambient Background Grid */}
        <HUDGridBackground />

        {/* Tactical Navigation Header */}
        <Navbar />

        {/* Main Content Sections */}
        <main className="relative z-10 space-y-12">
          {/* Section 1: Hero / Weapon Inspect Mode */}
          <WeaponInspectHero />

          {/* Section 2: Catalog & Customizer Grid */}
          <ProductShowcase />

          {/* Section 3: Technical Comparison Table */}
          <FeatureComparison />

          {/* Section 4: Operator Field Feedback (Combat Logs) */}
          <CombatLogs />
        </main>

        {/* Tactical Footer */}
        <Footer />

        {/* Interactive Modals & Drawers */}
        <SpecSheetModal />
        <CartDrawer />
        <CheckoutModal />
        <OrderConfirmation />
      </div>
    </CartProvider>
  );
}
