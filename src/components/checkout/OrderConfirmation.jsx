import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { CheckCircle2, Package, Truck, Download, ArrowRight, ShieldCheck } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { soundManager } from '../../utils/SoundController';

export const OrderConfirmation = () => {
  const { lastOrder } = useCart();

  useEffect(() => {
    if (lastOrder) {
      // Trigger festive tactical crimson confetti burst!
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#E63946', '#FF2A3B', '#10B981', '#FFFFFF']
      });
    }
  }, [lastOrder]);

  if (!lastOrder) return null;

  const handleDownloadInvoice = () => {
    soundManager.playClick();
    const invoiceText = `
==================================================
ROTTWEILER BOXING // DISPATCH INVOICE RECEIPT
==================================================
ORDER ID: ${lastOrder.orderId}
DATE: ${new Date(lastOrder.date).toLocaleString()}
STATUS: DISPATCH PREPARATION IN PROGRESS

RECIPIENT DETAILS:
Name: ${lastOrder.customerDetails.fullName}
Email: ${lastOrder.customerDetails.email}
Address: ${lastOrder.customerDetails.address}, ${lastOrder.customerDetails.city}, ${lastOrder.customerDetails.postcode}, ${lastOrder.customerDetails.country}

ORDER ITEMS:
${lastOrder.items.map(item => `- ${item.name} (${item.colorway.name}, ${item.size.oz}) x ${item.quantity} = £${item.price * item.quantity}`).join('\n')}

SUMMARY:
Subtotal: £${lastOrder.subtotal.toFixed(2)}
Discount: -£${lastOrder.discountAmount.toFixed(2)}
UK Shipping: £${lastOrder.shippingFee.toFixed(2)}
TOTAL PAID: £${lastOrder.grandTotal.toFixed(2)} GBP

WARRANTY: Lifetime Stitching & Hardware Guarantee Registered.
==================================================
`;
    const blob = new Blob([invoiceText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ROTTWEILER_INVOICE_${lastOrder.orderId}.txt`;
    a.click();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-fadeIn">
      <div className="bg-[#0C0E15] border-2 border-emerald-500 w-full max-w-2xl rounded-xl shadow-hud-green overflow-hidden relative hud-bracket max-h-[95vh] flex flex-col">
        {/* Header */}
        <div className="bg-[#101F17] p-5 border-b border-emerald-500/40 text-center space-y-2">
          <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto animate-bounce" />
          <h2 className="font-display font-black text-2xl text-slate-100 uppercase tracking-wide">
            MISSION SUCCESS // ORDER CONFIRMED
          </h2>
          <p className="font-mono text-xs text-emerald-400 font-bold">
            TRACKING ID: #{lastOrder.orderId}
          </p>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 text-xs font-mono text-slate-300">
          {/* Dispatch Status */}
          <div className="bg-hud-card p-4 rounded border border-hud-border space-y-3">
            <div className="flex items-center justify-between text-slate-200 font-bold">
              <span className="flex items-center space-x-2">
                <Truck className="w-4 h-4 text-[#E63946]" />
                <span>DISPATCH STATUS: IN PREPARATION</span>
              </span>
              <span className="text-emerald-400">EST. DELIVERY: 24 HOURS</span>
            </div>
            <p className="text-slate-400 text-[11px]">
              Your order telemetry has been transmitted to our UK Central Logistics Hub. Tracking updates will be dispatched to <strong className="text-slate-200">{lastOrder.customerDetails.email}</strong>.
            </p>
          </div>

          {/* Purchased Items */}
          <div>
            <h4 className="font-display font-bold text-slate-100 uppercase mb-2">
              EQUIPPED COMBAT GEAR
            </h4>
            <div className="space-y-2">
              {lastOrder.items.map((item) => (
                <div
                  key={item.id}
                  className="bg-hud-card p-3 rounded border border-hud-border flex items-center justify-between"
                >
                  <div className="flex items-center space-x-3">
                    <div
                      className="w-10 h-10 rounded flex items-center justify-center font-display text-lg"
                      style={{ backgroundColor: item.colorway.hex }}
                    >
                      🥊
                    </div>
                    <div>
                      <div className="font-display font-bold text-slate-100 text-xs">
                        {item.name}
                      </div>
                      <div className="text-[10px] text-slate-400">
                        {item.colorway.name} | {item.size.oz} | Qty: {item.quantity}
                      </div>
                    </div>
                  </div>
                  <span className="font-display font-bold text-slate-200">
                    £{item.price * item.quantity}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Payment Summary */}
          <div className="bg-hud-card p-4 rounded border border-hud-border space-y-1.5 text-[11px]">
            <div className="flex justify-between text-slate-400">
              <span>SUBTOTAL</span>
              <span>£{lastOrder.subtotal.toFixed(2)}</span>
            </div>
            {lastOrder.discountAmount > 0 && (
              <div className="flex justify-between text-emerald-400">
                <span>OPERATOR DISCOUNT</span>
                <span>-£{lastOrder.discountAmount.toFixed(2)}</span>
              </div>
            )}
            <div className="flex justify-between text-slate-400">
              <span>SHIPPING</span>
              <span>{lastOrder.shippingFee === 0 ? 'FREE UK EXPRESS' : `£${lastOrder.shippingFee.toFixed(2)}`}</span>
            </div>
            <div className="flex justify-between text-slate-100 font-display font-black text-sm border-t border-hud-border pt-2">
              <span>TOTAL CHARGED</span>
              <span className="text-emerald-400">£{lastOrder.grandTotal.toFixed(2)} GBP</span>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="bg-[#121520] p-4 border-t border-hud-border flex flex-col sm:flex-row items-center justify-between gap-3">
          <button
            onClick={handleDownloadInvoice}
            className="w-full sm:w-auto px-4 py-2.5 bg-hud-card hover:bg-hud-panel border border-hud-border text-slate-200 text-xs font-mono uppercase font-bold rounded flex items-center justify-center space-x-1.5"
          >
            <Download className="w-4 h-4 text-[#E63946]" />
            <span>DOWNLOAD TELEMETRY INVOICE</span>
          </button>

          <button
            onClick={() => window.location.reload()}
            className="w-full sm:w-auto px-6 py-2.5 bg-[#E63946] hover:bg-[#FF2A3B] text-white font-display font-bold text-xs uppercase clip-tactical shadow-hud-red flex items-center justify-center space-x-1.5"
          >
            <span>RETURN TO WEAPONRY STORE</span>
          </button>
        </div>
      </div>
    </div>
  );
};
