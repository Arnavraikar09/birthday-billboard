import React from 'react';

export default function RefundPolicyPage() {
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
            Refund & Cancellation Policy
          </h1>
          <p className="text-xs text-slate-400">Last updated: November 2026</p>
        </div>

        <div className="space-y-4 bg-[#0a051d]/75 backdrop-blur-xl border border-purple-500/25 rounded-3xl p-6 sm:p-8 shadow-2xl">
          <h2 className="text-base font-bold text-white">1. Overview</h2>
          <p>
            Because billboard dates are 100% exclusive (strictly 1 beta per date) and hold valuable real estate, we handle cancellations and refunds according to clear, fair principles.
          </p>

          <h2 className="text-base font-bold text-white">2. Eligible Refund Circumstances</h2>
          <ul className="list-disc pl-5 space-y-1">
            <li><strong>Duplicate Payment:</strong> If your bank debits you twice for the same reservation code, you will receive a 100% refund of the duplicate charge within 3–5 business days.</li>
            <li><strong>Technical Expiry After Payment:</strong> If you completed the UPI transfer within the 5-minute window but the system marked your reservation expired before verification, we will restore your date or issue a full refund immediately.</li>
            <li><strong>Administrative Rejection:</strong> If our moderation team rejects your dedication due to guidelines violation before publication, you will receive a full refund.</li>
          </ul>

          <h2 className="text-base font-bold text-white">3. Ineligible Circumstances</h2>
          <p>
            Once a dedication has been approved and published live on the birthday date, refunds cannot be issued.
          </p>

          <h2 className="text-base font-bold text-white">4. How to Request a Refund</h2>
          <p>
            Send an email to happybirthdaymybeta@gmail.com or message us on Instagram @happybirthdaymybeta with your Booking Code (e.g. BDAY-19284), 12-digit UPI UTR, and screenshot of payment debit. Refunds are credited directly back to the originating UPI ID.
          </p>
        </div>
      </div>
    </div>
  );
}
