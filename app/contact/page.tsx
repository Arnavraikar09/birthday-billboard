'use client';

import React, { useState } from 'react';
import { Mail, MessageCircle, Send, CheckCircle2, Shield } from 'lucide-react';

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [bookingCode, setBookingCode] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="relative text-white min-h-screen py-8 sm:py-14 w-full max-w-full overflow-x-hidden">
      {/* Hardware-accelerated fixed background */}
      <div
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none -z-10 billboard-stage-bg transform-gpu"
      >
        <div className="absolute inset-0 grain-overlay" />
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-10">
        <div className="max-w-xl space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-purple-500/20 text-purple-200 border border-purple-500/30">
            <Mail className="w-3.5 h-3.5 text-[#c4b5ef]" />
            Support Team
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            Contact Our Team
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Need help verifying your UTR, modifying a dedication, or reporting an issue? Reach out to us anytime.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="bg-[#0a051d]/75 backdrop-blur-xl border border-purple-500/25 rounded-2xl p-5 space-y-1.5 shadow-xl">
            <div className="text-xs font-bold text-[#c4b5ef] uppercase tracking-wider flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5" /> Direct Email
            </div>
            <div className="text-sm font-semibold text-white">support@happybirthdaybeta.in</div>
            <p className="text-[11px] text-slate-400">Response time within 2 hours</p>
          </div>

          <div className="bg-[#0a051d]/75 backdrop-blur-xl border border-purple-500/25 rounded-2xl p-5 space-y-1.5 shadow-xl">
            <div className="text-xs font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
              <MessageCircle className="w-3.5 h-3.5" /> WhatsApp Desk
            </div>
            <div className="text-sm font-semibold text-white">+91 98765 43210</div>
            <p className="text-[11px] text-slate-400">Available 9 AM - 10 PM IST</p>
          </div>
        </div>

        <div className="bg-[#0a051d]/75 backdrop-blur-xl border border-purple-500/25 rounded-3xl p-6 sm:p-8 shadow-2xl">
          {submitted ? (
            <div className="text-center py-8 space-y-3">
              <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
              <h3 className="text-xl font-bold text-white">Message Received!</h3>
              <p className="text-xs text-slate-300 max-w-sm mx-auto leading-relaxed">
                Thank you for contacting us. A member of our team will respond to your inquiry shortly.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <h3 className="text-base font-bold text-white mb-2">Send Us a Quick Message</h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-slate-200 block mb-1">Your Name</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Aryan Sharma"
                    className="w-full bg-[#050212]/90 border border-white/15 focus:border-purple-400 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-200 block mb-1">Email Address</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="aryan@gmail.com"
                    className="w-full bg-[#050212]/90 border border-white/15 focus:border-purple-400 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-200 block mb-1">Booking Code (If applicable)</label>
                <input
                  type="text"
                  value={bookingCode}
                  onChange={(e) => setBookingCode(e.target.value)}
                  placeholder="BDAY-19284"
                  className="w-full bg-[#050212]/90 border border-white/15 focus:border-purple-400 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-200 block mb-1">Your Message</label>
                <textarea
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Let us know how we can help..."
                  className="w-full bg-[#050212]/90 border border-white/15 focus:border-purple-400 rounded-xl p-3 text-xs text-white focus:outline-none resize-none transition-colors"
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-white hover:bg-slate-100 text-gray-950 font-black rounded-xl text-sm flex items-center justify-center gap-1.5 border border-white shadow-lg transition-all cursor-pointer whitespace-nowrap min-h-[50px]"
              >
                <Send className="w-3.5 h-3.5 text-gray-950 shrink-0" />
                <span className="whitespace-nowrap">Send Message</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
