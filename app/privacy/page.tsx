import React from 'react';

export default function PrivacyPage() {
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
            Privacy Policy
          </h1>
          <p className="text-xs text-slate-400">Last updated: November 2026</p>
        </div>

        <div className="space-y-4 bg-[#0a051d]/75 backdrop-blur-xl border border-purple-500/25 rounded-3xl p-6 sm:p-8 shadow-2xl">
          <h2 className="text-base font-bold text-white">1. Information We Collect</h2>
          <p>
            We collect recipient names, custom birthday messages, sender names (unless marked anonymous), and UPI transaction reference numbers (UTR) strictly for payment verification.
          </p>

          <h2 className="text-base font-bold text-white">2. Use of Information</h2>
          <p>
            Submitted information is used exclusively to render the dedication on the billboard. We do not sell, rent, or distribute personal data to third-party ad networks.
          </p>

          <h2 className="text-base font-bold text-white">3. Public Visibility</h2>
          <p>
            Approved birthday dedications are publicly displayed on the homepage billboard on their reserved date, and accessible via their unique permanent link. If you select "Keep my name anonymous", your sender identity is never displayed.
          </p>

          <h2 className="text-base font-bold text-white">4. Data Retention & Deletion</h2>
          <p>
            Dedication data is preserved in our archives unless a deletion or takedown request is received from the subject or sender. You can request deletion at any time via happybirthdaymybeta@gmail.com or Instagram @happybirthdaymybeta.
          </p>
        </div>
      </div>
    </div>
  );
}
