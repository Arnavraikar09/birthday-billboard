import React from 'react';
import Link from 'next/link';
import { HelpCircle, ChevronRight, Lock } from 'lucide-react';

const FAQS = [
  {
    q: 'What is Happy Birthday Beta?',
    a: 'It is an exclusive digital billboard where friends can dedicate an entire day on the website to celebrate their best friend ("beta") on their birthday.',
  },
  {
    q: 'How many people can be on the billboard each day?',
    a: 'Strictly 1 person per calendar date. Unlike greeting services that stuff dozens of people on a single page, our platform gives your Beta 100% exclusive takeover of the entire screen for the entire day.',
  },
  {
    q: 'How much does it cost?',
    a: 'It is a flat fee of ₹75 per birthday date. There are zero subscription charges, platform markups, or payment gateway percentage deductions.',
  },
  {
    q: 'How does the 5-minute reservation hold work?',
    a: 'When you begin payment checkout, our system places a 5-minute hold on that date so no one else can book it while you scan the UPI QR code and click "I\'ve Paid". If unconfirmed within 5 minutes, the date is released.',
  },
  {
    q: 'How does direct UPI payment work?',
    a: 'Simply scan the dynamic QR code using Google Pay, PhonePe, Paytm, or BHIM, transfer ₹75, and enter your 12-digit UPI UTR transaction reference number from your receipt to lock your date.',
  },
  {
    q: 'Can I keep my name anonymous?',
    a: 'Yes! When booking, check "Keep my identity anonymous". The billboard will display: "WISHED BY A SECRET ADMIRER".',
  },
  {
    q: 'Can I share the published dedication on WhatsApp?',
    a: 'Yes! Every approved dedication gets a unique permanent link (e.g. /d/rahul-patil-birthday-beta) with one-click WhatsApp sharing, native mobile share, and copy link tools.',
  },
];

export default function FAQPage() {
  return (
    <div className="relative text-white min-h-screen py-8 sm:py-14 w-full max-w-full overflow-x-hidden">
      {/* Hardware-accelerated fixed background */}
      <div
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none -z-10 billboard-stage-bg transform-gpu"
      >
        <div className="absolute inset-0 grain-overlay" />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-10">
        <div className="max-w-2xl space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-purple-500/20 text-purple-200 border border-purple-500/30">
            <HelpCircle className="w-3.5 h-3.5 text-[#c4b5ef]" />
            Help & Answers
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            Frequently Asked Questions
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Everything you need to know about booking, date exclusivity, and direct UPI payments.
          </p>
        </div>

        <div className="space-y-4">
          {FAQS.map((faq, i) => (
            <div
              key={i}
              className="bg-[#0a051d]/75 backdrop-blur-xl border border-purple-500/25 rounded-2xl p-6 sm:p-7 space-y-2 shadow-xl"
            >
              <h3 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
                <span className="text-[#c4b5ef]">Q.</span> {faq.q}
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed pl-6">
                {faq.a}
              </p>
            </div>
          ))}
        </div>

        <div className="bg-[#0a051d]/75 backdrop-blur-xl border border-purple-500/25 rounded-3xl p-6 sm:p-8 text-center space-y-3 shadow-xl">
          <h3 className="text-xl font-bold text-white">Have more questions?</h3>
          <p className="text-xs text-slate-300 max-w-md mx-auto leading-relaxed">
            Our team is happy to help you with booking assistance or verification inquiries.
          </p>
          <div className="pt-2">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-1.5 w-full sm:w-auto px-7 py-3.5 bg-white hover:bg-slate-100 text-gray-950 font-black rounded-xl text-xs sm:text-sm border border-white shadow-lg transition-all whitespace-nowrap min-h-[48px]"
            >
              <span className="whitespace-nowrap">Contact Support Team</span>
              <ChevronRight className="w-3.5 h-3.5 text-gray-950 shrink-0" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
