import React from 'react';
import { Link } from 'react-router-dom';
import { X, ShoppingBag, Trash2, Plus, Minus, ShieldCheck, ArrowRight, Tag, Truck } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { soundManager } from '../../utils/SoundController';

export const CartDrawer = () => {
  const {
    cartItems,
    isCartOpen,
    setIsCartOpen,
    setIsCheckoutOpen,
    updateQuantity,
    removeFromCart,
    clearCart,
    promoCode,
    setPromoCode,
    applyPromo,
    appliedDiscount,
    discountError,
    subtotal,
    discountAmount,
    shippingFee,
    grandTotal
  } = useCart();

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/80 backdrop-blur-sm animate-fadeIn">
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#0C0E15] border-l-2 border-[#E63946] shadow-2xl flex flex-col justify-between hud-bracket">
          {/* Header */}
          <div className="p-4 bg-[#121520] border-b border-hud-border flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <ShoppingBag className="w-5 h-5 text-[#E63946]" />
              <h2 className="font-display font-black text-lg text-slate-100 uppercase tracking-wider">
                TACTICAL GEAR LOCKER
              </h2>
            </div>
            <div className="flex items-center space-x-2">
              {cartItems.length > 0 && (
                <button
                  onClick={clearCart}
                  className="text-xs font-mono text-slate-500 hover:text-[#E63946] px-2 py-1"
                >
                  CLEAR ALL
                </button>
              )}
              <button
                onClick={() => {
                  soundManager.playClick();
                  setIsCartOpen(false);
                }}
                className="text-slate-400 hover:text-white p-1 rounded border border-hud-border bg-hud-card"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {cartItems.length === 0 ? (
              <div className="text-center py-16 space-y-4 font-mono">
                <div className="w-16 h-16 rounded-full bg-hud-card border border-hud-border flex items-center justify-center mx-auto text-slate-600">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-slate-300 uppercase text-base">
                    GEAR LOCKER IS EMPTY
                  </h3>
                  <p className="text-xs text-slate-500 max-w-xs mx-auto mt-1">
                    Equip your preferred finish and weight class from our catalog.
                  </p>
                </div>
                <Link
                  to="/shop"
                  onClick={() => setIsCartOpen(false)}
                  className="inline-flex items-center space-x-2 px-5 py-2.5 bg-[#E63946] hover:bg-[#FF2A3B] text-white font-display font-bold text-xs uppercase clip-tactical shadow-hud-red transition-all"
                >
                  <span>BROWSE SHOP</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            ) : (
              cartItems.map((item) => (
                <div
                  key={item.id}
                  className="bg-hud-card border border-hud-border/80 p-4 rounded-xl space-y-3 relative group hud-bracket"
                >
                  <div className="flex items-start space-x-3">
                    {/* Item Visual Colorway Swatch Dot */}
                    <div
                      className="w-12 h-12 rounded-lg flex items-center justify-center font-display font-black text-xl shrink-0 border border-hud-border shadow-inner"
                      style={{
                        background: `radial-gradient(circle, ${item.colorway.hex} 0%, #07080A 90%)`,
                        borderColor: item.colorway.accent
                      }}
                    >
                      <span className="w-4 h-4 rounded-full border border-white/40 shadow-sm" style={{ backgroundColor: item.colorway.hex }}></span>
                    </div>

                    <div className="flex-1">
                      <div className="flex items-start justify-between">
                        <div>
                          <h4 className="font-display font-bold text-slate-100 text-sm uppercase">
                            {item.name}
                          </h4>
                          <div className="font-mono text-[10px] text-slate-400 mt-0.5">
                            Color: <span className="text-slate-200 font-bold">{item.colorway.name}</span> | Size: <span className="text-[#E63946] font-bold">{item.size.oz}</span>
                          </div>
                        </div>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-slate-500 hover:text-[#E63946] p-1 transition-colors"
                          title="Remove Item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="flex items-center justify-between mt-3 font-mono">
                        <div className="flex items-center space-x-2 bg-hud-panel border border-hud-border rounded px-2.5 py-1">
                          <button
                            onClick={() => updateQuantity(item.id, -1)}
                            className="text-slate-400 hover:text-white transition-colors"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-xs font-bold text-slate-200 w-5 text-center">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.id, 1)}
                            className="text-slate-400 hover:text-white transition-colors"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <span className="font-display font-black text-slate-100 text-sm">
                          £{item.price * item.quantity}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Cart Footer & Tactical Checkout */}
          {cartItems.length > 0 && (
            <div className="p-5 bg-[#121520] border-t border-hud-border space-y-4 font-mono text-xs">
              {/* Promo Code Entry */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-slate-400 text-[11px]">PROMO CODE</label>
                  <span className="text-[10px] text-slate-500">TRY "WARZONE10"</span>
                </div>
                <div className="flex space-x-2">
                  <input
                    type="text"
                    placeholder="ENTER CODE..."
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    className="bg-hud-card border border-hud-border text-slate-200 text-xs px-3 py-2 rounded focus:outline-none focus:border-[#E63946] flex-1 uppercase"
                  />
                  <button
                    onClick={() => applyPromo(promoCode)}
                    className="bg-hud-panel hover:bg-hud-card text-slate-200 px-3 py-2 rounded border border-hud-border font-bold uppercase transition-colors"
                  >
                    APPLY
                  </button>
                </div>
                {appliedDiscount > 0 && (
                  <p className="text-[10px] text-emerald-400 mt-1 font-bold">
                    ✓ CODE APPLIED: {(appliedDiscount * 100)}% OPERATOR DISCOUNT
                  </p>
                )}
                {discountError && (
                  <p className="text-[10px] text-[#E63946] mt-1 font-bold">
                    {discountError}
                  </p>
                )}
              </div>

              {/* Price Calculation */}
              <div className="space-y-1.5 border-t border-hud-border/60 pt-3">
                <div className="flex justify-between text-slate-400">
                  <span>SUBTOTAL</span>
                  <span>£{subtotal.toFixed(2)}</span>
                </div>

                {appliedDiscount > 0 && (
                  <div className="flex justify-between text-emerald-400">
                    <span>DISCOUNT ({(appliedDiscount * 100)}%)</span>
                    <span>-£{discountAmount.toFixed(2)}</span>
                  </div>
                )}

                <div className="flex justify-between text-slate-400">
                  <span className="flex items-center space-x-1">
                    <Truck className="w-3 h-3 text-[#E63946]" />
                    <span>UK EXPRESS SHIPPING</span>
                  </span>
                  <span className="text-emerald-400 font-bold">FREE</span>
                </div>

                <div className="flex justify-between text-slate-100 font-display font-black text-lg border-t border-hud-border pt-2">
                  <span>TOTAL DISPATCH</span>
                  <span className="text-[#E63946]">£{grandTotal.toFixed(2)} GBP</span>
                </div>
              </div>

              {/* Checkout CTA */}
              <button
                onClick={() => {
                  soundManager.playEquip();
                  setIsCartOpen(false);
                  setIsCheckoutOpen(true);
                }}
                className="w-full py-3.5 bg-[#E63946] hover:bg-[#FF2A3B] text-white font-display font-black text-sm tracking-wider uppercase clip-tactical shadow-hud-red flex items-center justify-center space-x-2 transition-all"
              >
                <span>PROCEED TO CHECKOUT</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
