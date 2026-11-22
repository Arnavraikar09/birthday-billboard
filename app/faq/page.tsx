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
    q: 'How does the 10-minute reservation hold work?',
    a: 'When you begin payment checkout, our system places a 10-minute hold on that date so no one else can book it while you scan the UPI QR code and enter your UTR. If unconfirmed within 10 minutes, the date is released.',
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
    q: 'Can I upload photos of my beta?',
    a: 'Photos are completely optional! If you upload a photo, it is displayed in an authentic billboard frame. If left empty, our clean animated birthday cake is rendered.',
  },
  {
    q: 'Can I share the published dedication on WhatsApp?',
    a: 'Yes! Every approved dedication gets a unique permanent link (e.g. /d/jay-talpade-birthday-beta) with one-click WhatsApp sharing, native mobile share, and copy link tools.',
  },
];

export default function FAQPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-14 space-y-10">
      <div className="max-w-2xl">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-blue-500/20 text-blue-300 border border-blue-500/30 mb-2">
          <HelpCircle className="w-3.5 h-3.5 text-blue-400" />
          Help & Answers
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
          Frequently Asked Questions
        </h1>
        <p className="text-sm text-slate-400 mt-2">
          Everything you need to know about booking, date exclusivity, and direct UPI payments.
        </p>
      </div>

      <div className="space-y-4">
        {FAQS.map((faq, i) => (
          <div
            key={i}
            className="bg-[#0b1329] border border-blue-900/40 rounded-2xl p-6 space-y-2 shadow-lg"
          >
            <h3 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
              <span className="text-blue-400">Q.</span> {faq.q}
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed pl-6">
              {faq.a}
            </p>
          </div>
        ))}
      </div>

      <div className="bg-[#091124] border border-blue-500/30 rounded-3xl p-6 sm:p-8 text-center space-y-3">
        <h3 className="text-xl font-bold text-white">Have more questions?</h3>
        <p className="text-xs text-slate-400 max-w-md mx-auto">
          Our team is happy to help you with booking assistance or verification inquiries.
        </p>
        <Link
          href="/contact"
          className="inline-flex items-center gap-1.5 px-6 py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl text-xs transition-colors"
        >
          Contact Support Team <ChevronRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
}
