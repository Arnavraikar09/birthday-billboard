import React from 'react';
import { Shield, Clock, CheckCircle2, AlertTriangle, FileText, HelpCircle } from 'lucide-react';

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

      <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-8 text-slate-300 text-xs sm:text-sm leading-relaxed">
        <div className="space-y-2">
          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            Terms & Conditions
          </h1>
          <p className="text-xs text-slate-400">Last updated: November 2026</p>
        </div>

        <div className="space-y-6 bg-[#0a051d]/75 backdrop-blur-xl border border-purple-500/25 rounded-3xl p-6 sm:p-10 shadow-2xl">
          {/* 1. Introduction & Service Nature */}
          <section className="space-y-3">
            <h2 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
              <span className="text-purple-400">1.</span> Service Nature & Scope
            </h2>
            <p>
              Happy Birthday Beta ("we", "us", or "our") operates an online celebration platform providing exclusive single-day takeovers on our homepage digital billboard. Customers can reserve a calendar date to feature their friend or loved one ("Recipient") with affectionate birthday messages and humorous roasts.
            </p>
            <p>
              By accessing the website, checking date availability, initiating a reservation, or submitting a dedication, you agree to these Terms & Conditions. If you do not agree, you must discontinue use of the platform.
            </p>
          </section>

          {/* 2. Core Booking Rules, Exclusivity & Timezone */}
          <section className="space-y-3 pt-4 border-t border-white/10">
            <h2 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
              <span className="text-purple-400">2.</span> Booking Eligibility, Pricing & Timezone
            </h2>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>One Active Booking Per Date:</strong> Each calendar date can have only <strong>one (1) active booking</strong>. Every active reservation—whether temporarily held or pending verification—blocks that calendar date from all other customers.
              </li>
              <li>
                <strong>Booking Window:</strong> Customers may only book for <strong>Tomorrow</strong> or the <strong>Day After Tomorrow</strong>. Same-day bookings and dates further in advance cannot be booked.
              </li>
              <li>
                <strong>Timezone:</strong> All date computations, reservation countdowns, cutoffs, and scheduled publishing operate strictly under <strong>Indian Standard Time (IST — UTC+05:30)</strong>.
              </li>
              <li>
                <strong>Pricing:</strong> The fee is a flat <strong>₹75</strong> per reservation. There are no recurring subscriptions, hidden fees, or customer service surcharges.
              </li>
              <li>
                <strong>No User Accounts:</strong> We do not operate customer registration, accounts, or profiles. Bookings are handled individually and linked to the email address you provide.
              </li>
            </ul>
          </section>

          {/* 3. Availability Check vs Active Reservations */}
          <section className="space-y-3 pt-4 border-t border-white/10">
            <h2 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
              <span className="text-purple-400">3.</span> Availability Check & Reservation Lifecycle
            </h2>
            <p>
              <strong>Checking Availability:</strong> Selecting a date and clicking "Check Availability" queries our live database. <em>Checking availability does not reserve, hold, or block the date, and no countdown begins at this stage.</em>
            </p>
            <p>
              To maintain absolute exclusivity, the platform recognizes the following distinct reservation states:
            </p>
            <div className="space-y-2.5 pt-1">
              <div className="p-3.5 rounded-xl bg-[#050212]/90 border border-white/10">
                <strong className="text-white">A. Temporary Reservation (5-Minute Hold):</strong> Triggered only when you fill out the dedication form and click <strong>Proceed to Payment</strong>. A server-side 5-minute countdown begins. While active, this temporary reservation blocks the date so no one else can reserve it. If you do not click <strong>"I've Paid"</strong> before the 5 minutes elapse, the reservation automatically expires, and the date is immediately returned to the public pool.
              </div>
              <div className="p-3.5 rounded-xl bg-[#050212]/90 border border-white/10">
                <strong className="text-white">B. Payment Verification Pending (Indefinite Hold):</strong> When you transfer ₹75 via UPI and click <strong>"I've Paid"</strong> within the 5-minute window, your booking transitions to <code>PENDING_VERIFICATION</code>. In this state, <em>the date remains reserved indefinitely</em> until an administrator manually verifies the payment or cancels the booking. It does not expire automatically.
              </div>
              <div className="p-3.5 rounded-xl bg-[#050212]/90 border border-white/10">
                <strong className="text-white">C. Confirmed Booking:</strong> Once our team verifies actual receipt of the ₹75 transfer in our banking records, the payment status becomes <code>VERIFIED</code> and the booking status is <code>CONFIRMED</code>.
              </div>
            </div>
          </section>

          {/* 4. Manual Payment Verification & Content Approval */}
          <section className="space-y-3 pt-4 border-t border-white/10">
            <h2 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
              <span className="text-purple-400">4.</span> UPI Payment & Two-Stage Review Process
            </h2>
            <p>
              Payments are completed via UPI using the QR code or payment link displayed on the payment page.
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>Manual Financial Verification:</strong> Our team checks actual incoming bank and UPI credits. Clicking "I've Paid" notifies our team of your transfer; <em>it does not by itself prove that payment was received</em>. Customers are not required to submit proof of payment through the website.
              </li>
              <li>
                <strong>Independent Content Approval:</strong> Payment verification does not automatically approve or publish your message. Once payment is verified, an administrator independently reviews the dedication against our Content Guidelines.
              </li>
              <li>
                <strong>Moderation Rejection:</strong> If a dedication violates our Content Guidelines, administrators will reject the submission. Any dedication rejected during moderation prior to publication receives a <strong>100% full refund</strong> (₹75).
              </li>
            </ul>
          </section>

          {/* 5. Publication Timing & Exclusivity */}
          <section className="space-y-3 pt-4 border-t border-white/10">
            <h2 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
              <span className="text-purple-400">5.</span> Publication Timing & Temporary Display
            </h2>
            <p>
              Confirmed and approved dedications are scheduled to publish automatically at <strong>00:00 IST</strong> on the reserved birthday date, remaining featured on the homepage billboard throughout that 24-hour calendar day.
            </p>
            <p>
              <strong>No Permanent Pages or Public Archives:</strong> Dedications are featured exclusively on the live homepage billboard on their reserved date. The website does not provide individual permanent URLs or searchable historical archives of past celebrations.
            </p>
          </section>

          {/* 6. Customer Responsibility, Consent & Limited Indemnity */}
          <section className="space-y-3 pt-4 border-t border-white/10">
            <h2 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
              <span className="text-purple-400">6.</span> Customer Responsibility & Content Warranties
            </h2>
            <p>
              By submitting a dedication, you confirm and warrant that:
            </p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>You have obtained the consent of the recipient to feature their name and dedication publicly on the website.</li>
              <li>The submitted content does not defame, harass, stalk, or infringe upon the privacy or intellectual property rights of any third party.</li>
              <li>You will not submit false information or impersonate another person.</li>
            </ul>
            <p className="pt-1">
              <strong>Customer Responsibility:</strong> You agree to take responsibility for any unlawful, defamatory, or non-consensual content you author and submit. In the event of a third-party claim, dispute, or legal notice directly arising from your unauthorized submission or breach of these warranties, you agree to compensate Happy Birthday Beta for reasonable documented damages and legal costs incurred.
            </p>
          </section>

          {/* 7. Cancellation & Refunds */}
          <section className="space-y-3 pt-4 border-t border-white/10">
            <h2 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
              <span className="text-purple-400">7.</span> Cancellation & Refund Alignment
            </h2>
            <p>
              Because each booking blocks a calendar date exclusively, cancellations and refunds are administered in strict alignment with our dedicated <a href="/refund-policy" className="text-purple-300 underline font-semibold">Refund & Cancellation Policy</a>.
            </p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>Full refunds are provided for duplicate payments, technical slot release after transfer, moderation rejections, or platform downtime.</li>
              <li>Once a dedication has been published live on its scheduled birthday date, no voluntary refund can be provided, subject to applicable non-waivable statutory consumer protections.</li>
            </ul>
          </section>

          {/* 8. Support, Grievances & Governing Law */}
          <section className="space-y-3 pt-4 border-t border-white/10">
            <h2 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
              <span className="text-purple-400">8.</span> Inquiries, Disputes & Governing Law
            </h2>
            <p>
              For any booking questions, payment clarifications, takedown notices, or refund requests, contact our team:
            </p>
            <div className="p-4 rounded-2xl bg-[#050212]/90 border border-white/10 space-y-1 text-xs">
              <div>Email: <a href="mailto:happybirthdaymybeta@gmail.com" className="text-purple-300 font-semibold underline">happybirthdaymybeta@gmail.com</a></div>
              <div>Instagram: <a href="https://instagram.com/happybirthdaymybeta" target="_blank" rel="noopener noreferrer" className="text-pink-400 font-semibold underline">@happybirthdaymybeta</a></div>
            </div>
            <p className="text-[11px] text-slate-400 pt-1">
              These Terms & Conditions are governed by the laws of the Republic of India. Any disputes arising out of or in connection with these Terms shall be subject to the jurisdiction of competent courts in India. Nothing in these Terms shall limit or exclude any mandatory consumer rights available to you under the Consumer Protection Act, 2019.
            </p>
          </section>
        </div>

        {/* Advisory Note */}
        <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 text-[11px] text-slate-400 leading-relaxed">
          <strong className="text-slate-300">Notice:</strong> These Terms are designed for our low-volume, single-screen celebration service under relevant provisions of the Information Technology Act, 2000, and the Consumer Protection (E-Commerce) Rules, 2020. Before business expansion, platform owners should confirm formal registered business details and local court jurisdiction with an Indian legal counsel.
        </div>
      </div>
    </div>
  );
}
