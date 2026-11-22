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
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8 sm:py-14 space-y-10">
      <div className="max-w-xl">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-rose-500/10 text-rose-400 border border-rose-500/20 mb-2">
          <Mail className="w-3.5 h-3.5" />
          Support Team
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
          Contact Our Team
        </h1>
        <p className="text-sm text-gray-400 mt-2">
          Need help verifying your UTR, modifying a dedication, or reporting an issue? Reach out to us anytime.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="bg-[#121522] border border-gray-800 rounded-2xl p-5 space-y-1.5">
          <div className="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
            <Mail className="w-3.5 h-3.5" /> Direct Email
          </div>
          <div className="text-sm font-semibold text-white">support@roastandtoast.in</div>
          <p className="text-[11px] text-gray-400">Response time within 2 hours</p>
        </div>

        <div className="bg-[#121522] border border-gray-800 rounded-2xl p-5 space-y-1.5">
          <div className="text-xs font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
            <MessageCircle className="w-3.5 h-3.5" /> WhatsApp Desk
          </div>
          <div className="text-sm font-semibold text-white">+91 98765 43210</div>
          <p className="text-[11px] text-gray-400">Available 9 AM - 10 PM IST</p>
        </div>
      </div>

      <div className="bg-[#121522] border border-gray-800 rounded-3xl p-6 sm:p-8 card-shadow">
        {submitted ? (
          <div className="text-center py-8 space-y-3">
            <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
            <h3 className="text-xl font-bold text-white">Message Received!</h3>
            <p className="text-xs text-gray-300 max-w-sm mx-auto leading-relaxed">
              Thank you for contacting us. A member of our team will respond to your inquiry shortly.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <h3 className="text-base font-bold text-white mb-2">Send Us a Quick Message</h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-gray-300 block mb-1">Your Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Aryan Sharma"
                  className="w-full bg-gray-900 border border-gray-700 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-amber-400"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-gray-300 block mb-1">Email Address</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="aryan@gmail.com"
                  className="w-full bg-gray-900 border border-gray-700 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-amber-400"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-gray-300 block mb-1">Booking Code (If applicable)</label>
              <input
                type="text"
                value={bookingCode}
                onChange={(e) => setBookingCode(e.target.value)}
                placeholder="BDAY-19284"
                className="w-full bg-gray-900 border border-gray-700 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-amber-400"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-gray-300 block mb-1">Your Message</label>
              <textarea
                required
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Let us know how we can help..."
                className="w-full bg-gray-900 border border-gray-700 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-amber-400 resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-amber-500 hover:bg-amber-400 text-gray-950 font-bold rounded-xl text-xs flex items-center justify-center gap-1.5 transition-colors"
            >
              <Send className="w-3.5 h-3.5" />
              Send Message
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
