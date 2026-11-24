import React from 'react';

export default function TermsPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-14 space-y-6 text-gray-300 text-xs sm:text-sm leading-relaxed">
      <div>
        <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight mb-2">
          Terms & Conditions
        </h1>
        <p className="text-xs text-gray-400">Last updated: November 2026</p>
      </div>

      <div className="space-y-4 bg-[#121522] border border-gray-800 rounded-2xl p-6 sm:p-8 card-shadow">
        <h2 className="text-base font-bold text-white">1. Service Nature</h2>
        <p>
          Roast & Toast ("we", "us", or "our") operates a public digital birthday dedication platform. By reserving a slot or submitting content, you agree to these Terms.
        </p>

        <h2 className="text-base font-bold text-white">2. Dedication Slots & Rankings</h2>
        <p>
          Dedication slots are allocated on a first-come, first-served basis according to verified payment. We reserve the right to limit slots to 5 dedications per calendar date. Rankings may shift upwards in the event of slot expiry, cancellation, or rejection of earlier unverified reservations.
        </p>

        <h2 className="text-base font-bold text-white">3. Content Representation & Consent</h2>
        <p>
          You represent that any names, nicknames, or statements submitted by you are shared with the consent of the subject. Submitting defamatory, non-consensual, or malicious content is grounds for immediate rejection with no entitlement to refund.
        </p>

        <h2 className="text-base font-bold text-white">4. Payment & Verification</h2>
        <p>
          Direct UPI payments require customer entry of the corresponding 12-digit UTR transaction reference number. Submitting fraudulent or duplicate UTR numbers will result in reservation forfeiture and blacklisting.
        </p>

        <h2 className="text-base font-bold text-white">5. Takedown Policy</h2>
        <p>
          Any individual whose likeness appears on a dedication page may request its prompt removal by utilizing our built-in Report tool or contacting support@roastandtoast.in.
        </p>
      </div>
    </div>
  );
}
