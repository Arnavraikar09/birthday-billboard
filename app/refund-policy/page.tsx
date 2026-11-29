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
          {/* 1. Policy Overview */}
          <section className="space-y-3">
            <h2 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
              <span className="text-purple-400">1.</span> Policy Overview & Reservation Model
            </h2>
            <p>
              Happy Birthday Beta offers exclusive 24-hour takeovers on our homepage digital billboard. Because each calendar date can have only <strong>one (1) active booking</strong>, holding a date withholds that slot from all other customers.
            </p>
            <p>
              We believe in transparent, straightforward resolutions for the flat <strong>₹75</strong> reservation fee. This policy outlines specific scenarios for refunds, cancellation conditions, and processing timelines.
            </p>
          </section>

          {/* 2. Specific Refund Scenarios */}
          <section className="space-y-4 pt-4 border-t border-white/10">
            <h2 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
              <span className="text-purple-400">2.</span> Scenario-by-Scenario Refund Coverage
            </h2>

            <div className="space-y-3.5">
              {/* Scenario A: Duplicate Payment */}
              <div className="p-4 rounded-2xl bg-emerald-950/20 border border-emerald-500/25 space-y-1.5">
                <div className="font-bold text-white text-xs sm:text-sm flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>A. Duplicate Payment</span>
                </div>
                <p className="text-xs text-slate-300">
                  If your UPI app or bank transfers the ₹75 fee more than once for the same booking, any excess or duplicate payment will be <strong>100% refunded</strong>.
                </p>
              </div>

              {/* Scenario B: Missed 5-Minute Deadline */}
              <div className="p-4 rounded-2xl bg-emerald-950/20 border border-emerald-500/25 space-y-1.5">
                <div className="font-bold text-white text-xs sm:text-sm flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>B. Payment Made but Customer Missed the 5-Minute Timer</span>
                </div>
                <p className="text-xs text-slate-300">
                  Clicking "Proceed to Payment" reserves the date for exactly 5 minutes. If you completed your UPI transfer within the 5 minutes but were delayed in returning to click <strong>"I've Paid"</strong>, the system marks the reservation <code>EXPIRED</code> to prevent indefinite date lockouts.
                </p>
                <p className="text-xs text-slate-300">
                  <strong>Important: Do not pay again.</strong> Contact support with your Booking Code and transfer details. Our team will verify incoming funds and either:
                </p>
                <ul className="list-disc pl-5 text-xs text-slate-300 space-y-1">
                  <li>Manually restore your reservation for that date (if still unbooked), or</li>
                  <li>Issue a <strong>100% full refund</strong> if the date was subsequently taken by another user.</li>
                </ul>
              </div>

              {/* Scenario C: Technical Failure */}
              <div className="p-4 rounded-2xl bg-emerald-950/20 border border-emerald-500/25 space-y-1.5">
                <div className="font-bold text-white text-xs sm:text-sm flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>C. Technical System Failure</span>
                </div>
                <p className="text-xs text-slate-300">
                  If an incoming payment was received but a system error incorrectly releases the reservation, or if an unforeseen server outage prevents your approved dedication from displaying on the homepage billboard on its scheduled birthday date (IST), you will receive a <strong>100% full refund</strong>.
                </p>
              </div>

              {/* Scenario D: Moderation Rejection */}
              <div className="p-4 rounded-2xl bg-emerald-950/20 border border-emerald-500/25 space-y-1.5">
                <div className="font-bold text-white text-xs sm:text-sm flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>D. Content Rejection by Moderation</span>
                </div>
                <p className="text-xs text-slate-300">
                  Payment verification and content approval are two separate steps. If our moderation team reviews your dedication and determines it violates our Content Guidelines (e.g. hate speech, non-consensual harassment, doxxing) prior to publication, the dedication is rejected and you receive an automatic <strong>100% full refund</strong>.
                </p>
              </div>

              {/* Scenario E: Administrative Cancellation */}
              <div className="p-4 rounded-2xl bg-emerald-950/20 border border-emerald-500/25 space-y-1.5">
                <div className="font-bold text-white text-xs sm:text-sm flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>E. Administrative Cancellation</span>
                </div>
                <p className="text-xs text-slate-300">
                  If our team cancels an active or confirmed booking prior to publication for any operational, scheduling, or platform safety reason, the customer is entitled to a <strong>100% full refund</strong>.
                </p>
              </div>

              {/* Scenario F: Payment Cannot Be Verified */}
              <div className="p-4 rounded-2xl bg-[#050212]/90 border border-white/10 space-y-1.5">
                <div className="font-bold text-white text-xs sm:text-sm flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-yellow-400 shrink-0" />
                  <span>F. Payment Cannot Be Verified</span>
                </div>
                <p className="text-xs text-slate-300">
                  Our team checks actual bank credits to verify incoming UPI transactions. If you clicked "I've Paid" but no matching credit appears in our banking statements, our support team may contact you via email to request basic clarification (such as the date/time of transfer, the UPI handle used, or the issuing bank). You will not be required to submit payment proof through the website.
                </p>
                <p className="text-xs text-slate-300">
                  If payment cannot be reconciled after reasonable inquiry, the booking will be cancelled and the slot released.
                </p>
              </div>

              {/* Scenario G: Customer-Requested Cancellation */}
              <div className="p-4 rounded-2xl bg-[#050212]/90 border border-white/10 space-y-1.5">
                <div className="font-bold text-white text-xs sm:text-sm flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-purple-400 shrink-0" />
                  <span>G. Customer-Requested Cancellation</span>
                </div>
                <p className="text-xs text-slate-300">
                  Because each reservation withholds an exclusive 24-hour billboard date from all other customers, customer-initiated cancellation requests are evaluated based on order progress:
                </p>
                <ul className="list-disc pl-5 text-xs text-slate-300 space-y-1">
                  <li><strong>Prior to Content Approval:</strong> If you request cancellation before our moderation team approves your dedication, we will cancel the booking and issue a full refund.</li>
                  <li><strong>After Content Approval:</strong> Once content is approved and the schedule locked for publication, cancellations to unpublish the message are honored for safety/privacy, but refund issuance is at management discretion, subject to mandatory statutory consumer rights.</li>
                </ul>
              </div>

              {/* Scenario H: After Publication */}
              <div className="p-4 rounded-2xl bg-rose-950/20 border border-rose-500/25 space-y-1.5">
                <div className="font-bold text-white text-xs sm:text-sm flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
                  <span>H. After Publication (Live Broadcast)</span>
                </div>
                <p className="text-xs text-slate-300">
                  Once a dedication has been published and featured on the homepage billboard on its scheduled birthday date, the digital service has been fully rendered. Voluntary refunds cannot be provided post-broadcast, without prejudice to non-waivable consumer rights under the Consumer Protection Act, 2019.
                </p>
              </div>
            </div>
          </section>

          {/* 3. Refund Request Process & Details */}
          <section className="space-y-4 pt-4 border-t border-white/10">
            <h2 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
              <span className="text-purple-400">3.</span> How to Request a Refund & What to Provide
            </h2>
            <p>
              Because we do not require you to submit payment proof through the website, initiating a refund request is straightforward:
            </p>
            <div className="p-5 rounded-2xl bg-purple-950/40 border border-purple-500/25 space-y-3">
              <p className="font-semibold text-white">To request assistance or a refund, please provide:</p>
              <ul className="list-disc pl-5 space-y-1 text-slate-300">
                <li>Your <strong>Booking Code</strong> (e.g. <span className="font-mono text-[#c4b5ef]">BDAY-XXXX</span>).</li>
                <li>The <strong>Customer Email Address</strong> entered during booking.</li>
                <li>The approximate date and time your UPI payment was initiated.</li>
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

          {/* 4. Realistic Processing Timelines */}
          <section className="space-y-3 pt-4 border-t border-white/10">
            <h2 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
              <span className="text-purple-400">4.</span> Realistic Processing Timelines
            </h2>
            <p>
              Refunds are initiated manually back to the originating UPI VPA or bank account from which the payment was received.
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-xs text-slate-300">
              <li>
                <strong>Team Initiation Timeline:</strong> Once approved, our team reviews and initiates the refund transfer within <strong>2 to 4 business days</strong>.
              </li>
              <li>
                <strong>Banking Credit Timeline:</strong> Depending on inter-bank clearing cycles and your specific UPI service provider (Google Pay, PhonePe, Paytm, BHIM), the credited amount typically reflects in your bank account within <strong>3 to 5 banking days</strong> after initiation.
              </li>
            </ul>
          </section>
        </div>

        {/* Consumer Protection Notice */}
        <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 text-[11px] text-slate-400 leading-relaxed">
          <strong className="text-slate-300">Consumer Notice:</strong> This policy is formulated in alignment with the Consumer Protection Act, 2019, and the Consumer Protection (E-Commerce) Rules, 2020. Nothing in this policy seeks to exclude or restrict non-waivable statutory rights applicable to digital consumers under Indian law.
        </div>
      </div>
    </div>
  );
}
