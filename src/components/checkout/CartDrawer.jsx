import React from 'react';
import { X, ShoppingBag, Trash2, Plus, Minus, ShieldCheck, ArrowRight, Tag } from 'lucide-react';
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

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {cartItems.length === 0 ? (
              <div className="text-center py-16 space-y-3 font-mono">
                <ShoppingBag className="w-12 h-12 text-slate-600 mx-auto" />
                <h3 className="font-display font-bold text-slate-300 uppercase">
                  GEAR LOCKER IS EMPTY
                </h3>
                <p className="text-xs text-slate-500">
                  Inspect the APEX-V1 glove and equip your preferred colorway.
                </p>
              </div>
            ) : (
              cartItems.map((item) => (
                <div
                  key={item.id}
                  className="bg-hud-card border border-hud-border/80 p-3.5 rounded-lg space-y-3 relative group"
                >
                  <div className="flex items-start space-x-3">
                    {/* Item Visual Colorway Circle */}
                    <div
                      className="w-14 h-14 rounded-lg flex items-center justify-center font-display font-black text-xl shrink-0 border border-hud-border"
                      style={{ backgroundColor: item.colorway.hex }}
                    >
                      🥊
                    </div>

                    <div className="flex-1">
                      <div className="flex items-start justify-between">
                        <div>
                          <h4 className="font-display font-bold text-slate-100 text-sm uppercase">
                            {item.name}
                          </h4>
                          <div className="font-mono text-[10px] text-slate-400">
                            Color: <span className="text-slate-200">{item.colorway.name}</span> | Size: <span className="text-slate-200">{item.size.oz}</span>
                          </div>
                        </div>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-slate-500 hover:text-[#E63946] p-1"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="flex items-center justify-between mt-3 font-mono">
                        <div className="flex items-center space-x-2 bg-hud-panel border border-hud-border rounded px-2 py-0.5">
                          <button
                            onClick={() => updateQuantity(item.id, -1)}
                            className="text-slate-400 hover:text-white"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-xs font-bold text-slate-200 w-4 text-center">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.id, 1)}
                            className="text-slate-400 hover:text-white"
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
                <label className="block text-slate-400 mb-1 text-[11px]">
                  TACTICAL PROMO CODE (TRY "WARZONE10")
                </label>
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
                    className="bg-hud-panel hover:bg-hud-card text-slate-200 px-3 py-2 rounded border border-hud-border font-bold uppercase"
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
                  <span>UK EXPRESS SHIPPING</span>
                  <span>{shippingFee === 0 ? 'FREE' : `£${shippingFee.toFixed(2)}`}</span>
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
