import React from 'react';

export default function PrivacyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-14 space-y-6 text-gray-300 text-xs sm:text-sm leading-relaxed">
      <div>
        <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight mb-2">
          Privacy Policy
        </h1>
        <p className="text-xs text-gray-400">Last updated: November 2026</p>
      </div>

      <div className="space-y-4 bg-[#121522] border border-gray-800 rounded-2xl p-6 sm:p-8 card-shadow">
        <h2 className="text-base font-bold text-white">1. Information We Collect</h2>
        <p>
          We collect recipient names, custom messages, submitted image files, sender contact names (unless marked anonymous), and UPI transaction reference numbers (UTR) for verification purposes.
        </p>

        <h2 className="text-base font-bold text-white">2. Use of Information</h2>
        <p>
          Submitted information is used exclusively to render the dedication page and display billboard rankings. We do not sell, rent, or distribute personal data to third-party ad networks.
        </p>

        <h2 className="text-base font-bold text-white">3. Public Visibility</h2>
        <p>
          Approved birthday dedications are publicly accessible on the internet via their unique URL and date billboard archives. If you chose the "Anonymous" option, your sender identity is never displayed publicly.
        </p>

        <h2 className="text-base font-bold text-white">4. Data Retention & Deletion</h2>
        <p>
          Dedication data is preserved in our public archive unless a deletion or takedown request is received from the subject or sender. You can request deletion at any time via support@roastandtoast.in.
        </p>
      </div>
    </div>
  );
}
