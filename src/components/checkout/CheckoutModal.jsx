import React, { useState } from 'react';
import { X, ShieldCheck, CreditCard, Lock, ArrowRight, AlertCircle } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { soundManager } from '../../utils/SoundController';

export const CheckoutModal = () => {
  const {
    isCheckoutOpen,
    setIsCheckoutOpen,
    cartItems,
    grandTotal,
    subtotal,
    discountAmount,
    completeOrder
  } = useCart();

  const [step, setStep] = useState(1); // 1: Shipping, 2: Payment

  // Form inputs (start empty so users can enter real details)
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [postcode, setPostcode] = useState('');
  const [country, setCountry] = useState('United Kingdom');

  const [cardNumber, setCardNumber] = useState('');
  const [expDate, setExpDate] = useState('');
  const [cvv, setCvv] = useState('');

  const [errors, setErrors] = useState({});

  if (!isCheckoutOpen) return null;

  const validateStep1 = () => {
    const errs = {};
    if (!fullName.trim()) errs.fullName = 'Full name is required';
    if (!email.trim() || !email.includes('@')) errs.email = 'Valid email is required';
    if (!phone.trim()) errs.phone = 'Phone number is required';
    if (!address.trim()) errs.address = 'Street address is required';
    if (!city.trim()) errs.city = 'City is required';
    if (!postcode.trim()) errs.postcode = 'Postcode is required';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const validateStep2 = () => {
    const errs = {};
    if (!cardNumber.trim() || cardNumber.replace(/\s/g, '').length < 12) errs.cardNumber = 'Enter a valid card number';
    if (!expDate.trim()) errs.expDate = 'Expiry date required (MM/YY)';
    if (!cvv.trim() || cvv.length < 3) errs.cvv = 'Valid CVV required';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleNextStep = () => {
    if (validateStep1()) {
      soundManager.playClick();
      setErrors({});
      setStep(2);
    }
  };

  const handleSubmitOrder = (e) => {
    e.preventDefault();
    if (!validateStep2()) return;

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

        {/* Step Indicator Progress Bar */}
        <div className="grid grid-cols-2 text-xs font-mono text-center border-b border-hud-border bg-hud-card">
          <div
            className={`py-2.5 font-bold uppercase transition-colors flex items-center justify-center space-x-2 ${
              step === 1 ? 'bg-[#E63946] text-white' : 'text-slate-400'
            }`}
          >
            <span>1. DISPATCH ADDRESS</span>
          </div>
          <div
            className={`py-2.5 font-bold uppercase transition-colors flex items-center justify-center space-x-2 ${
              step === 2 ? 'bg-[#E63946] text-white' : 'text-slate-400'
            }`}
          >
            <span>2. PAYMENT AUTHORIZATION</span>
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
                <label className="block text-slate-400 mb-1">FULL NAME / RECIPIENT *</label>
                <input
                  type="text"
                  placeholder="e.g. Alexander Wright"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full bg-hud-card border border-hud-border text-slate-200 px-3 py-2 rounded focus:outline-none focus:border-[#E63946]"
                />
                {errors.fullName && <p className="text-[#E63946] text-[10px] mt-1">{errors.fullName}</p>}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 mb-1">EMAIL ADDRESS *</label>
                  <input
                    type="email"
                    placeholder="alex@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-hud-card border border-hud-border text-slate-200 px-3 py-2 rounded focus:outline-none focus:border-[#E63946]"
                  />
                  {errors.email && <p className="text-[#E63946] text-[10px] mt-1">{errors.email}</p>}
                </div>
                <div>
                  <label className="block text-slate-400 mb-1">PHONE NUMBER *</label>
                  <input
                    type="tel"
                    placeholder="+44 7700 900000"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-hud-card border border-hud-border text-slate-200 px-3 py-2 rounded focus:outline-none focus:border-[#E63946]"
                  />
                  {errors.phone && <p className="text-[#E63946] text-[10px] mt-1">{errors.phone}</p>}
                </div>
              </div>

              <div>
                <label className="block text-slate-400 mb-1">STREET ADDRESS *</label>
                <input
                  type="text"
                  placeholder="24 Tactical Way"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full bg-hud-card border border-hud-border text-slate-200 px-3 py-2 rounded focus:outline-none focus:border-[#E63946]"
                />
                {errors.address && <p className="text-[#E63946] text-[10px] mt-1">{errors.address}</p>}
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-slate-400 mb-1">CITY *</label>
                  <input
                    type="text"
                    placeholder="London"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full bg-hud-card border border-hud-border text-slate-200 px-3 py-2 rounded focus:outline-none focus:border-[#E63946]"
                  />
                  {errors.city && <p className="text-[#E63946] text-[10px] mt-1">{errors.city}</p>}
                </div>
                <div>
                  <label className="block text-slate-400 mb-1">POSTCODE *</label>
                  <input
                    type="text"
                    placeholder="EC1A 1BB"
                    value={postcode}
                    onChange={(e) => setPostcode(e.target.value)}
                    className="w-full bg-hud-card border border-hud-border text-slate-200 px-3 py-2 rounded focus:outline-none focus:border-[#E63946]"
                  />
                  {errors.postcode && <p className="text-[#E63946] text-[10px] mt-1">{errors.postcode}</p>}
                </div>
                <div>
                  <label className="block text-slate-400 mb-1">COUNTRY</label>
                  <input
                    type="text"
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

              {/* Order Summary Box */}
              <div className="bg-hud-card p-3.5 rounded border border-hud-border/80 flex items-center justify-between text-xs font-mono">
                <div>
                  <span className="text-slate-400">ITEMS ({cartItems.length}):</span>
                  <span className="text-slate-200 font-bold ml-2">£{subtotal.toFixed(2)}</span>
                </div>
                <div className="text-right">
                  <span className="text-slate-400">TOTAL:</span>
                  <span className="text-[#E63946] font-display font-black text-sm ml-2">
                    £{grandTotal.toFixed(2)} GBP
                  </span>
                </div>
              </div>

              <div>
                <label className="block text-slate-400 mb-1">CREDIT CARD NUMBER *</label>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="4532 0000 0000 0000"
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value)}
                    className="w-full bg-hud-card border border-hud-border text-slate-200 px-3 py-2 rounded focus:outline-none focus:border-[#E63946]"
                  />
                  <CreditCard className="w-4 h-4 text-slate-400 absolute right-3 top-2.5" />
                </div>
                {errors.cardNumber && <p className="text-[#E63946] text-[10px] mt-1">{errors.cardNumber}</p>}
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 mb-1">EXPIRY DATE (MM/YY) *</label>
                  <input
                    type="text"
                    placeholder="08/28"
                    value={expDate}
                    onChange={(e) => setExpDate(e.target.value)}
                    className="w-full bg-hud-card border border-hud-border text-slate-200 px-3 py-2 rounded focus:outline-none focus:border-[#E63946]"
                  />
                  {errors.expDate && <p className="text-[#E63946] text-[10px] mt-1">{errors.expDate}</p>}
                </div>
                <div>
                  <label className="block text-slate-400 mb-1">CVV CODE *</label>
                  <input
                    type="text"
                    placeholder="123"
                    value={cvv}
                    onChange={(e) => setCvv(e.target.value)}
                    className="w-full bg-hud-card border border-hud-border text-slate-200 px-3 py-2 rounded focus:outline-none focus:border-[#E63946]"
                  />
                  {errors.cvv && <p className="text-[#E63946] text-[10px] mt-1">{errors.cvv}</p>}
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
                className="px-4 py-2 bg-hud-card hover:bg-hud-panel border border-hud-border text-slate-300 font-display font-bold uppercase rounded text-xs"
              >
                BACK TO ADDRESS
              </button>
            ) : <div></div>}

            {step === 1 ? (
              <button
                type="button"
                onClick={handleNextStep}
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
