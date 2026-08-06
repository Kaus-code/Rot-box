import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { HUDGridBackground } from './components/ui/HUDGridBackground';
import { CartDrawer } from './components/checkout/CartDrawer';
import { CheckoutModal } from './components/checkout/CheckoutModal';
import { OrderConfirmation } from './components/checkout/OrderConfirmation';
import { SpecSheetModal } from './components/hero/SpecSheetModal';

import HomePage from './pages/HomePage';
import ShopPage from './pages/ShopPage';
import AboutPage from './pages/AboutPage';
import ReviewsPage from './pages/ReviewsPage';
import ContactPage from './pages/ContactPage';

// Scroll to top on route change
function ScrollToTop() {
  const { pathname } = useLocation();
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <CartProvider>
      <div className="min-h-screen bg-[#07080A] text-slate-100 font-sans relative selection:bg-[#E63946] selection:text-white overflow-x-hidden">
        <HUDGridBackground />
        <ScrollToTop />
        <Navbar />

        <main className="relative z-10">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/shop" element={<ShopPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/reviews" element={<ReviewsPage />} />
            <Route path="/contact" element={<ContactPage />} />
          </Routes>
        </main>

        <Footer />

        {/* Global Modals & Drawers */}
        <SpecSheetModal />
        <CartDrawer />
        <CheckoutModal />
        <OrderConfirmation />
      </div>
    </CartProvider>
  );
}
