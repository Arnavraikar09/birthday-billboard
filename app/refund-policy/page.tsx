import React from 'react';
import { HelpCircle, RefreshCw, AlertCircle, CheckCircle2, ShieldCheck, Mail } from 'lucide-react';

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

      <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-8 text-slate-300 text-xs sm:text-sm leading-relaxed">
        <div className="space-y-2">
          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            Refund & Cancellation Policy
          </h1>
          <p className="text-xs text-slate-400">Last updated: November 2026</p>
        </div>

        <div className="space-y-6 bg-[#0a051d]/75 backdrop-blur-xl border border-purple-500/25 rounded-3xl p-6 sm:p-10 shadow-2xl">
          {/* 1. Principle & Model */}
          <section className="space-y-3">
            <h2 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
              <span className="text-purple-400">1.</span> Policy Overview
            </h2>
            <p>
              Happy Birthday Beta offers exclusive single-day takeovers on our homepage billboard. Because each calendar date can have only <strong>one (1) confirmed dedication</strong>, holding a date withholds that slot from all other customers.
            </p>
            <p>
              We believe in fair, transparent, and prompt customer resolutions for the flat <strong>₹75</strong> reservation fee. This policy outlines when refunds are granted, when they cannot be issued, and how to request assistance.
            </p>
          </section>

          {/* 2. Eligible Refund Scenarios */}
          <section className="space-y-4 pt-4 border-t border-white/10">
            <h2 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
              <span className="text-purple-400">2.</span> Eligible Refund Circumstances (100% Refund)
            </h2>
            <p>You are entitled to a full 100% refund (₹75) in the following circumstances:</p>

            <div className="space-y-3">
              <div className="p-4 rounded-2xl bg-emerald-950/20 border border-emerald-500/25 space-y-1.5">
                <div className="font-bold text-white text-xs sm:text-sm flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Content Rejection by Moderation</span>
                </div>
                <p className="text-xs text-slate-300">
                  If our moderation team reviews your dedication and determines it violates our Content Guidelines (e.g. hate speech, non-consensual harassment, doxxing) prior to publication, the booking is cancelled and you will receive a full 100% refund.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-emerald-950/20 border border-emerald-500/25 space-y-1.5">
                <div className="font-bold text-white text-xs sm:text-sm flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Paid But Reservation Expired (Missed "I've Paid" Click)</span>
                </div>
                <p className="text-xs text-slate-300">
                  If you transferred ₹75 within the 5-minute window via your UPI app, but were delayed in returning to the browser or encountered a connection drop causing the 5-minute timer to mark the booking <code>EXPIRED</code>, contact us immediately. We will either manually restore your reservation for that date (if still unbooked) or issue a 100% full refund.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-emerald-950/20 border border-emerald-500/25 space-y-1.5">
                <div className="font-bold text-white text-xs sm:text-sm flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Duplicate Payments</span>
                </div>
                <p className="text-xs text-slate-300">
                  If your UPI app or bank executes a double transfer for the same reservation code, any duplicate or excess payment beyond ₹75 will be 100% refunded.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-emerald-950/20 border border-emerald-500/25 space-y-1.5">
                <div className="font-bold text-white text-xs sm:text-sm flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Technical System Failure or Non-Delivery</span>
                </div>
                <p className="text-xs text-slate-300">
                  If our website experiences an unforeseen server outage or technical malfunction that prevents your approved dedication from displaying on the homepage billboard on its scheduled birthday date (IST), you will receive a full refund.
                </p>
              </div>
            </div>
          </section>

          {/* 3. Ineligible Circumstances */}
          <section className="space-y-3 pt-4 border-t border-white/10">
            <h2 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
              <span className="text-purple-400">3.</span> Ineligible Circumstances (No Refund)
            </h2>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>Completed Broadcast:</strong> Once the dedication has been published and displayed live on the homepage billboard on its scheduled birthday date, the service is deemed fully delivered and refunds cannot be granted under any condition.
              </li>
              <li>
                <strong>Voluntary Cancellation Post-Approval:</strong> If your payment was verified, content approved, and you choose to cancel when the date arrives, refunds are non-standard as that exclusive slot was blocked from all other potential celebrants.
              </li>
              <li>
                <strong>Recipient Reaction:</strong> We do not offer refunds if the recipient does not appreciate the banter, inside joke, or roast. Please ensure any playful message is shared with mutual friendship and goodwill.
              </li>
            </ul>
          </section>

          {/* 4. How to Request a Refund */}
          <section className="space-y-4 pt-4 border-t border-white/10">
            <h2 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
              <span className="text-purple-400">4.</span> How to Request a Refund & What to Provide
            </h2>
            <p>
              Because our payment verification is performed directly by our team against our banking records without requiring you to submit transaction receipts or proof of payment through the website, our refund resolution is simple and straightforward:
            </p>
            <div className="p-5 rounded-2xl bg-purple-950/40 border border-purple-500/25 space-y-3">
              <p className="font-semibold text-white">To initiate a refund request, provide:</p>
              <ul className="list-disc pl-5 space-y-1 text-slate-300">
                <li>Your <strong>Booking Code</strong> (e.g., <span className="font-mono text-[#c4b5ef]">BDAY-XXXX</span>).</li>
                <li>The <strong>Customer Email Address</strong> entered during booking.</li>
                <li>The approximate time and date of your UPI transfer.</li>
              </ul>
              <div className="pt-2 flex flex-wrap gap-4 text-xs">
                <a
                  href="mailto:happybirthdaymybeta@gmail.com"
                  className="text-purple-300 hover:text-purple-200 font-semibold underline decoration-purple-500/40"
                >
                  Email: happybirthdaymybeta@gmail.com
                </a>
                <a
                  href="https://instagram.com/happybirthdaymybeta"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-pink-400 hover:text-pink-300 font-semibold underline decoration-pink-500/40"
                >
                  Instagram: @happybirthdaymybeta
                </a>
              </div>
            </div>
          </section>

          {/* 5. Realistic Processing Expectations */}
          <section className="space-y-3 pt-4 border-t border-white/10">
            <h2 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
              <span className="text-purple-400">5.</span> Refund Processing Timeline
            </h2>
            <p>
              Refunds are processed manually back to the originating UPI VPA or bank account from which the transfer was received.
            </p>
            <p>
              <strong>Timeline:</strong> Once approved, our team initiates the refund within <strong>2 to 4 business days</strong>. Depending on your bank or UPI service provider (Google Pay, PhonePe, Paytm, BHIM), the credited amount typically reflects in your account within 3 to 5 banking days.
            </p>
          </section>
        </div>

        {/* Consumer Protection Notice */}
        <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 text-[11px] text-slate-400 leading-relaxed">
          <strong className="text-slate-300">Consumer Rights Notice:</strong> This policy is designed in accordance with standard fair e-commerce trade practices under India's Consumer Protection Act, 2019, and the Consumer Protection (E-Commerce) Rules, 2020. No clause herein restricts your statutory consumer rights regarding defective or non-delivered digital services.
        </div>
      </div>
    </div>
  );
}
