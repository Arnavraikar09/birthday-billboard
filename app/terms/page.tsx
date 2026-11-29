import React from 'react';

export default function TermsPage() {
  return (
    <div className="relative text-white min-h-screen py-8 sm:py-14 w-full max-w-full overflow-x-hidden">
      {/* Hardware-accelerated fixed background */}
      <div
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none -z-10 billboard-stage-bg transform-gpu"
      >
        <div className="absolute inset-0 grain-overlay" />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-6 text-slate-300 text-xs sm:text-sm leading-relaxed">
        <div>
          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight mb-2">
            Terms & Conditions
          </h1>
          <p className="text-xs text-slate-400">Last updated: November 2026</p>
        </div>

        <div className="space-y-4 bg-[#0a051d]/75 backdrop-blur-xl border border-purple-500/25 rounded-3xl p-6 sm:p-8 shadow-2xl">
          <h2 className="text-base font-bold text-white">1. Service Nature</h2>
          <p>
            Happy Birthday Beta ("we", "us", or "our") operates an exclusive public digital birthday billboard platform. By reserving a date or submitting content, you agree to these Terms.
          </p>

          <h2 className="text-base font-bold text-white">2. Exclusive Single-Day Billboard Takeover</h2>
          <p>
            Dedication dates are allocated on a strictly 1-date-1-person basis. Only one beta occupies the website's main billboard on any calendar date. Dates are locked according to verified UPI payment. If an unverified reservation expires during the 5-minute hold window, the date becomes available for other users.
          </p>

          <h2 className="text-base font-bold text-white">3. Content Representation & Consent</h2>
          <p>
            You represent that any names, nicknames, or statements submitted by you are shared with the consent of the subject. Submitting defamatory, non-consensual, or malicious content is grounds for immediate rejection with no entitlement to refund.
          </p>

          <h2 className="text-base font-bold text-white">4. Payment & Verification</h2>
          <p>
            After transferring the ₹75 reservation fee via UPI and clicking "I've Paid", your date is held while our team verifies the incoming transaction with our bank records. You do not need to provide any payment proof or transaction receipts.
          </p>

          <h2 className="text-base font-bold text-white">5. Takedown Policy</h2>
          <p>
            Any individual whose name appears on a dedication page may request its prompt removal by contacting happybirthdaymybeta@gmail.com or Instagram @happybirthdaymybeta.
          </p>
        </div>
      </div>
    </div>
  );
}
