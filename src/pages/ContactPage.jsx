import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, MessageSquare, CheckCircle2, ShieldCheck, Clock, HelpCircle } from 'lucide-react';
import { soundManager } from '../utils/SoundController';

const ContactPage = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name && email && message) {
      soundManager.playSuccess();
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setName('');
        setEmail('');
        setSubject('');
        setMessage('');
      }, 3000);
    }
  };

  const faqs = [
    {
      q: "How fast do you dispatch orders?",
      a: "All UK orders placed before 2:00 PM GMT dispatch the same day via Royal Mail Tracked 24. Standard delivery arrives within 1-2 business days."
    },
    {
      q: "What size / oz glove should I pick?",
      a: "12 oz is ideal for speed work and mitts. 14 oz is best for all-round bag and technical training. 16 oz is recommended for full-contact heavy sparring."
    },
    {
      q: "What is covered under the Lifetime Warranty?",
      a: "Our Lifetime Warranty covers all stitching seams, hardware rivets, and structural integrity against tears under normal combat training conditions."
    },
    {
      q: "What is your return policy?",
      a: "We offer a 30-Day Combat Trial. If you are not completely satisfied with the gloves after testing them, return them in original condition for a full refund."
    }
  ];

  return (
    <div className="space-y-0">
      {/* Page Header */}
      <section className="pt-8 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="flex items-center space-x-2 text-[#E63946] font-mono text-xs font-bold tracking-widest uppercase mb-2">
          <Mail className="w-4 h-4" />
          <span>COMMAND SUPPORT</span>
        </div>
        <h1 className="font-display font-black text-4xl sm:text-5xl text-slate-100 uppercase tracking-tight">
          CONTACT US
        </h1>
        <p className="text-sm text-slate-400 font-mono mt-2 max-w-2xl">
          Have questions about sizing, orders, or tactical specifications? Our UK team is here to assist.
        </p>
      </section>

      {/* Main Grid: Form + Contact Info */}
      <section className="py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-hud-border/40">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Contact Info Cards (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-hud-card border border-hud-border/80 p-6 rounded-xl space-y-6 hud-bracket">
              <h2 className="font-display font-bold text-lg text-slate-100 uppercase tracking-wider border-b border-hud-border/60 pb-3">
                HEADQUARTERS & DISPATCH
              </h2>

              <div className="space-y-4 font-mono text-xs">
                <div className="flex items-start space-x-3">
                  <MapPin className="w-5 h-5 text-[#E63946] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-slate-500 block text-[10px]">ADDRESS</span>
                    <span className="text-slate-200 font-bold">Rottweiler Boxing HQ, Combat District, London, EC1A 1BB, UK</span>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Mail className="w-5 h-5 text-[#06B6D4] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-slate-500 block text-[10px]">EMAIL SUPPORT</span>
                    <span className="text-slate-200 font-bold">support@rottweilerboxing.co.uk</span>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Phone className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-slate-500 block text-[10px]">DISPATCH HOTLINE</span>
                    <span className="text-slate-200 font-bold">+44 (0) 20 7946 0912</span>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Clock className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-slate-500 block text-[10px]">COMMAND HOURS</span>
                    <span className="text-slate-200 font-bold">Mon - Fri: 08:00 - 18:00 GMT</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Guarantee Box */}
            <div className="bg-[#0A0C11] border border-hud-border/60 p-5 rounded-xl text-xs font-mono space-y-2 text-slate-400">
              <div className="flex items-center space-x-2 text-slate-200 font-bold">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>RAPID RESPONSE PROTOCOL</span>
              </div>
              <p>We aim to respond to all inquiries within 2 hours during command operational hours.</p>
            </div>
          </div>

          {/* Contact Form (7 cols) */}
          <div className="lg:col-span-7">
            <div className="bg-hud-card border border-hud-border/80 rounded-xl p-6 sm:p-8 hud-bracket">
              <h2 className="font-display font-bold text-xl text-slate-100 uppercase tracking-wider mb-6">
                TRANSMIT MESSAGE
              </h2>

              {submitted ? (
                <div className="py-12 text-center space-y-3 font-mono">
                  <CheckCircle2 className="w-14 h-14 text-emerald-400 mx-auto animate-bounce" />
                  <h3 className="font-display font-bold text-xl text-slate-100 uppercase">
                    MESSAGE TRANSMITTED
                  </h3>
                  <p className="text-xs text-slate-400 max-w-sm mx-auto">
                    Your inquiry has been logged in our system. An operator will respond to <strong className="text-slate-200">{email}</strong> shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 font-mono text-xs">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-slate-400 mb-1">FULL NAME</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Alex Vance"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full bg-[#0A0C11] border border-hud-border text-slate-200 px-3 py-2.5 rounded focus:outline-none focus:border-[#E63946]"
                      />
                    </div>

                    <div>
                      <label className="block text-slate-400 mb-1">EMAIL ADDRESS</label>
                      <input
                        type="email"
                        required
                        placeholder="alex@combat.co.uk"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full bg-[#0A0C11] border border-hud-border text-slate-200 px-3 py-2.5 rounded focus:outline-none focus:border-[#E63946]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-slate-400 mb-1">SUBJECT / TOPIC</label>
                    <input
                      type="text"
                      placeholder="e.g. Order Tracking / Sizing Query"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full bg-[#0A0C11] border border-hud-border text-slate-200 px-3 py-2.5 rounded focus:outline-none focus:border-[#E63946]"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-400 mb-1">MESSAGE CONTENT</label>
                    <textarea
                      required
                      rows="5"
                      placeholder="Describe your query in detail..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full bg-[#0A0C11] border border-hud-border text-slate-200 px-3 py-2.5 rounded focus:outline-none focus:border-[#E63946] resize-none"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 bg-[#E63946] hover:bg-[#FF2A3B] text-white font-display font-black text-sm tracking-wider uppercase clip-tactical shadow-hud-red flex items-center justify-center space-x-2 transition-all"
                  >
                    <span>TRANSMIT MESSAGE</span>
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-hud-border/40">
        <div className="text-center mb-12">
          <div className="inline-flex items-center space-x-2 text-[#E63946] font-mono text-xs font-bold tracking-widest uppercase bg-[#E63946]/10 px-3 py-1 rounded border border-[#E63946]/30 mb-2">
            <HelpCircle className="w-4 h-4" />
            <span>KNOWLEDGE BASE</span>
          </div>
          <h2 className="font-display font-black text-3xl sm:text-4xl text-slate-100 uppercase tracking-tight">
            FREQUENTLY ASKED QUESTIONS
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {faqs.map((faq, idx) => (
            <div key={idx} className="bg-hud-card border border-hud-border/80 p-6 rounded-xl space-y-2 hud-bracket">
              <h3 className="font-display font-bold text-sm text-slate-100 uppercase tracking-wider">
                {faq.q}
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed font-sans">
                {faq.a}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
