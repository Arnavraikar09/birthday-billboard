import React from 'react';
import Link from 'next/link';
import { HelpCircle, ChevronRight, Sparkles } from 'lucide-react';

const FAQS = [
  {
    q: 'What is Roast & Toast - The Birthday Billboard?',
    a: 'It is a public digital billboard platform where friends can dedicate a day to celebrate, tease, and roast their best friends on their birthday. Each date features up to 5 dedications, with the top spot (#1) holding the Golden Crown Spotlight on our homepage.',
  },
  {
    q: 'How many dedications are allowed per day?',
    a: 'We strictly limit each birthday date to a maximum of 5 approved dedications. This ensures high exclusivity and visibility for every friend celebrated.',
  },
  {
    q: 'How are rankings (#1 to #5) determined?',
    a: 'Rankings operate on a first-come, first-served basis based on verified payment completion. The first user to reserve and verify payment secures Rank #1 (The Crown Spotlight). If a slot is cancelled or an unpaid reservation expires, remaining bookings automatically cascade up!',
  },
  {
    q: 'How does the 10-minute reservation hold work?',
    a: 'When you proceed to the payment stage, our system holds that billboard slot for 10 minutes to give you time to scan the UPI QR code and enter your 12-digit transaction UTR. If payment is not submitted within 10 minutes, the slot is released to allow other visitors to book.',
  },
  {
    q: 'How does the direct UPI QR payment work?',
    a: 'We support 100% direct bank-to-bank UPI payment without expensive third-party payment gateways (0% transaction fees). Simply scan the dynamic QR code with Google Pay, PhonePe, Paytm, or BHIM, complete the transfer, and enter your 12-digit UTR transaction reference number to confirm.',
  },
  {
    q: 'What can I write in the roast message?',
    a: 'You can write hilarious teasing jokes, nicknames, funny memories, and sweet wishes. However, we do not permit hate speech, harassment, nudity, explicit content, or non-consensual defamation. All content is reviewed before publication.',
  },
  {
    q: 'Can I keep my name anonymous?',
    a: 'Yes! When creating your dedication, simply check the "Keep my identity anonymous" option. The dedication will display as "Dedicated by: A Secret Admirer".',
  },
  {
    q: 'Can I share the published dedication on WhatsApp?',
    a: 'Yes! Every approved dedication gets a unique permanent link (e.g. /d/friend-name) with one-click WhatsApp sharing, native mobile share, and copy link tools.',
  },
  {
    q: 'What if my payment is deducted but my slot expires?',
    a: 'Do not worry! Simply contact our support team with your 12-digit UTR and booking ID. We verify credited payments manually against bank statements and can reinstate your slot or issue a prompt refund.',
  },
];

export default function FAQPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-14 space-y-10">
      <div className="max-w-2xl">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-amber-500/10 text-amber-400 border border-amber-500/20 mb-2">
          <HelpCircle className="w-3.5 h-3.5" />
          Help & Answers
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
          Frequently Asked Questions
        </h1>
        <p className="text-sm text-gray-400 mt-2">
          Everything you need to know about booking, rankings, UPI payments, and billboard spots.
        </p>
      </div>

      <div className="space-y-4">
        {FAQS.map((faq, i) => (
          <div
            key={i}
            className="bg-[#121522] border border-gray-800 rounded-2xl p-6 card-shadow space-y-2"
          >
            <h3 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
              <span className="text-amber-400">Q.</span> {faq.q}
            </h3>
            <p className="text-xs sm:text-sm text-gray-300 leading-relaxed pl-6">
              {faq.a}
            </p>
          </div>
        ))}
      </div>

      {/* Still Have Questions CTA */}
      <div className="bg-gradient-to-r from-amber-500/20 via-rose-500/20 to-purple-500/20 border border-amber-500/30 rounded-3xl p-6 sm:p-8 text-center space-y-3">
        <h3 className="text-xl font-bold text-white">Have more questions?</h3>
        <p className="text-xs text-gray-400 max-w-md mx-auto">
          Our team is happy to help you with booking assistance or verification inquiries.
        </p>
        <Link
          href="/contact"
          className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-amber-500 hover:bg-amber-400 text-gray-950 font-bold rounded-xl text-xs transition-colors"
        >
          Contact Support Team <ChevronRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
}
