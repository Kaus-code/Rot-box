import React, { useState } from 'react';
import { X, ShieldCheck, CreditCard, Lock, Truck, CheckCircle2, ArrowRight } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { soundManager } from '../../utils/SoundController';

export const CheckoutModal = () => {
  const {
    isCheckoutOpen,
    setIsCheckoutOpen,
    cartItems,
    grandTotal,
    shippingFee,
    subtotal,
    discountAmount,
    completeOrder
  } = useCart();

  const [step, setStep] = useState(1); // 1: Shipping, 2: Payment

  // Form inputs
  const [fullName, setFullName] = useState('Alexander Wright');
  const [email, setEmail] = useState('alexander.wright@combat.uk');
  const [phone, setPhone] = useState('+44 7700 900077');
  const [address, setAddress] = useState('24 Tactical Way, Boxing District');
  const [city, setCity] = useState('London');
  const [postcode, setPostcode] = useState('EC1A 1BB');
  const [country, setCountry] = useState('United Kingdom');

  const [cardNumber, setCardNumber] = useState('4532 •••• •••• 8942');
  const [expDate, setExpDate] = useState('08/28');
  const [cvv, setCvv] = useState('392');

  if (!isCheckoutOpen) return null;

  const handleSubmitOrder = (e) => {
    e.preventDefault();
    const customerDetails = {
      fullName,
      email,
      phone,
      address,
      city,
      postcode,
      country
    };
    completeOrder(customerDetails);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fadeIn">
      <div className="bg-[#0C0E15] border-2 border-[#E63946] w-full max-w-2xl rounded-xl shadow-hud-red overflow-hidden relative hud-bracket max-h-[95vh] flex flex-col">
        {/* Modal Header */}
        <div className="bg-[#121520] p-4 border-b border-hud-border flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Lock className="w-5 h-5 text-[#E63946]" />
            <div>
              <h2 className="font-display font-black text-lg text-slate-100 uppercase tracking-wider">
                SECURE CHECKOUT DISPATCH
              </h2>
              <p className="font-mono text-xs text-slate-400">
                256-BIT ENCRYPTED PROTOCOL // STEP {step} OF 2
              </p>
            </div>
          </div>
          <button
            onClick={() => {
              soundManager.playClick();
              setIsCheckoutOpen(false);
            }}
            className="text-slate-400 hover:text-white p-1 rounded border border-hud-border bg-hud-card"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Step Indicator */}
        <div className="grid grid-cols-2 text-xs font-mono text-center border-b border-hud-border bg-hud-card">
          <div
            className={`py-2.5 font-bold uppercase transition-colors ${
              step === 1 ? 'bg-[#E63946] text-white' : 'text-slate-400'
            }`}
          >
            1. DISPATCH ADDRESS
          </div>
          <div
            className={`py-2.5 font-bold uppercase transition-colors ${
              step === 2 ? 'bg-[#E63946] text-white' : 'text-slate-400'
            }`}
          >
            2. PAYMENT AUTHORIZATION
          </div>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmitOrder} className="p-6 overflow-y-auto space-y-6 flex-1 text-xs font-mono">
          {step === 1 && (
            <div className="space-y-4">
              <h3 className="font-display font-bold text-sm text-[#E63946] uppercase tracking-wider">
                OPERATOR DISPATCH TELEMETRY
              </h3>

              <div>
                <label className="block text-slate-400 mb-1">FULL NAME / RECIPIENT</label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full bg-hud-card border border-hud-border text-slate-200 px-3 py-2 rounded focus:outline-none focus:border-[#E63946]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 mb-1">EMAIL ADDRESS (FOR RECEIPT)</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-hud-card border border-hud-border text-slate-200 px-3 py-2 rounded focus:outline-none focus:border-[#E63946]"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 mb-1">PHONE NUMBER (DISPATCH ALERTS)</label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-hud-card border border-hud-border text-slate-200 px-3 py-2 rounded focus:outline-none focus:border-[#E63946]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-400 mb-1">STREET ADDRESS</label>
                <input
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full bg-hud-card border border-hud-border text-slate-200 px-3 py-2 rounded focus:outline-none focus:border-[#E63946]"
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-slate-400 mb-1">CITY</label>
                  <input
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full bg-hud-card border border-hud-border text-slate-200 px-3 py-2 rounded focus:outline-none focus:border-[#E63946]"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 mb-1">POSTCODE</label>
                  <input
                    type="text"
                    required
                    value={postcode}
                    onChange={(e) => setPostcode(e.target.value)}
                    className="w-full bg-hud-card border border-hud-border text-slate-200 px-3 py-2 rounded focus:outline-none focus:border-[#E63946]"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 mb-1">COUNTRY</label>
                  <input
                    type="text"
                    required
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    className="w-full bg-hud-card border border-hud-border text-slate-200 px-3 py-2 rounded focus:outline-none focus:border-[#E63946]"
                  />
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <h3 className="font-display font-bold text-sm text-[#E63946] uppercase tracking-wider">
                PAYMENT AUTHORIZATION
              </h3>

              {/* Order Summary Mini Box */}
              <div className="bg-hud-card p-3 rounded border border-hud-border/80 flex items-center justify-between text-xs font-mono">
                <div>
                  <span className="text-slate-400">ITEMS ({cartItems.length}):</span>
                  <span className="text-slate-200 font-bold ml-2">£{subtotal.toFixed(2)}</span>
                </div>
                <div className="text-right">
                  <span className="text-slate-400">TOTAL TO CHARGE:</span>
                  <span className="text-[#E63946] font-display font-black text-sm ml-2">
                    £{grandTotal.toFixed(2)} GBP
                  </span>
                </div>
              </div>

              <div>
                <label className="block text-slate-400 mb-1">CREDIT CARD NUMBER</label>
                <div className="relative">
                  <input
                    type="text"
                    required
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value)}
                    className="w-full bg-hud-card border border-hud-border text-slate-200 px-3 py-2 rounded focus:outline-none focus:border-[#E63946]"
                  />
                  <CreditCard className="w-4 h-4 text-slate-400 absolute right-3 top-2.5" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 mb-1">EXPIRY DATE (MM/YY)</label>
                  <input
                    type="text"
                    required
                    value={expDate}
                    onChange={(e) => setExpDate(e.target.value)}
                    className="w-full bg-hud-card border border-hud-border text-slate-200 px-3 py-2 rounded focus:outline-none focus:border-[#E63946]"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 mb-1">CVV / CVC CODE</label>
                  <input
                    type="text"
                    required
                    value={cvv}
                    onChange={(e) => setCvv(e.target.value)}
                    className="w-full bg-hud-card border border-hud-border text-slate-200 px-3 py-2 rounded focus:outline-none focus:border-[#E63946]"
                  />
                </div>
              </div>

              <div className="bg-[#0A0C11] p-3 rounded border border-hud-border/60 text-[11px] text-slate-400 flex items-center space-x-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>256-BIT SSL ENCRYPTED PAYMENT // LIFETIME WARRANTY REGISTRATION INCLUDED</span>
              </div>
            </div>
          )}

          {/* Form Actions */}
          <div className="pt-4 border-t border-hud-border flex items-center justify-between">
            {step === 2 ? (
              <button
                type="button"
                onClick={() => setStep(1)}
                className="px-4 py-2 bg-hud-card hover:bg-hud-panel border border-hud-border text-slate-300 font-display font-bold uppercase rounded"
              >
                BACK TO ADDRESS
              </button>
            ) : <div></div>}

            {step === 1 ? (
              <button
                type="button"
                onClick={() => {
                  soundManager.playClick();
                  setStep(2);
                }}
                className="px-6 py-3 bg-[#E63946] hover:bg-[#FF2A3B] text-white font-display font-bold text-xs tracking-wider uppercase clip-tactical flex items-center space-x-2 shadow-hud-red"
              >
                <span>CONTINUE TO PAYMENT</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="submit"
                className="px-8 py-3.5 bg-[#E63946] hover:bg-[#FF2A3B] text-white font-display font-black text-sm tracking-wider uppercase clip-tactical shadow-hud-red"
              >
                AUTHORIZE PAYMENT & DISPATCH (£{grandTotal.toFixed(2)})
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};
