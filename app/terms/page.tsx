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
              Happy Birthday Beta ("we", "us", or "our") operates an online digital celebration service where customers can dedicate the homepage billboard screen of our website for a single calendar day to celebrate a friend or loved one ("Recipient").
            </p>
            <p>
              By accessing our website, checking date availability, initiating a reservation, or submitting a dedication, you agree to be bound by these Terms & Conditions. If you do not agree, you must discontinue use of the website immediately.
            </p>
          </section>

          {/* 2. Booking Eligibility, Exclusivity & Timing (IST) */}
          <section className="space-y-3 pt-4 border-t border-white/10">
            <h2 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
              <span className="text-purple-400">2.</span> Booking Rules, Pricing & Timezone
            </h2>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>Strict Exclusivity:</strong> Exactly one (1) confirmed dedication is permitted per calendar date. Once a date is reserved or confirmed, no other customer can book that date.
              </li>
              <li>
                <strong>Booking Horizon:</strong> Customers may only book dates for <strong>Tomorrow</strong> or the <strong>Day After Tomorrow</strong>. Same-day bookings and dates further in the future are strictly disallowed.
              </li>
              <li>
                <strong>Standard Timezone:</strong> All date computations, reservation deadlines, day cutoffs, and publishing schedules strictly operate under <strong>Indian Standard Time (IST — UTC+05:30)</strong>.
              </li>
              <li>
                <strong>Pricing:</strong> The booking fee is a flat <strong>₹75</strong> per dedication date. There are no recurring subscriptions or hidden platform fees.
              </li>
              <li>
                <strong>No User Accounts:</strong> We do not offer customer registration, accounts, or profile dashboards. All orders are processed on a per-booking basis tied to the customer's provided email.
              </li>
            </ul>
          </section>

          {/* 3. Availability Check vs Temporary Reservation */}
          <section className="space-y-3 pt-4 border-t border-white/10">
            <h2 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
              <span className="text-purple-400">3.</span> Availability Check & 5-Minute Reservation Window
            </h2>
            <p>
              <strong>Checking Availability:</strong> Selecting a date and clicking "Check Availability" queries our live database to ensure the slot is currently open. <em>Checking availability does not reserve, hold, or lock the date, and no countdown begins at this step.</em>
            </p>
            <p>
              <strong>Temporary 5-Minute Hold:</strong> A temporary reservation is created only when you fill out the dedication form and successfully click <strong>Proceed to Payment</strong>. At that moment:
            </p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>Our backend atomically reserves the date to prevent simultaneous double-bookings.</li>
              <li>A server-side 5-minute countdown begins.</li>
              <li>During these 5 minutes, the selected date is completely blocked from all other customers.</li>
            </ul>
            <p>
              <strong>Reservation Expiry:</strong> If you do not click <strong>"I've Paid"</strong> before the 5-minute countdown elapses, your reservation automatically expires, and the calendar date is immediately returned to the public pool for others to book.
            </p>
          </section>

          {/* 4. Payment Submission & Indefinite Reservation Hold */}
          <section className="space-y-3 pt-4 border-t border-white/10">
            <h2 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
              <span className="text-purple-400">4.</span> UPI Payment & The "I've Paid" Workflow
            </h2>
            <p>
              Payment of ₹75 is completed via UPI using the dynamic QR code or direct UPI app link provided on the payment page.
            </p>
            <div className="p-4 rounded-2xl bg-purple-950/40 border border-purple-500/25 space-y-2">
              <p className="font-semibold text-white">What Happens When You Click "I've Paid":</p>
              <ul className="list-disc pl-5 space-y-1 text-slate-300">
                <li>Your booking status updates to <code>PENDING_VERIFICATION</code>.</li>
                <li>
                  <strong>Crucial Rule:</strong> Once you click "I've Paid", your date reservation is locked <strong>indefinitely</strong>. It will not expire automatically, even if verification takes time, overnight hours pass, or the birthday date arrives.
                </li>
                <li>
                  Clicking "I've Paid" notifies our team to verify the transfer; <em>it does not by itself prove that payment was received</em>.
                </li>
                <li>
                  <strong>No Payment Proof Required:</strong> Customers are never required to submit proof of payment or transaction slips through the website.
                </li>
              </ul>
            </div>
          </section>

          {/* 5. Two-Step Verification & Moderation Process */}
          <section className="space-y-3 pt-4 border-t border-white/10">
            <h2 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
              <span className="text-purple-400">5.</span> Manual Payment Verification & Content Approval
            </h2>
            <p>
              Our workflow enforces two independent gates before any message goes live:
            </p>
            <ol className="list-decimal pl-5 space-y-2">
              <li>
                <strong>Manual Payment Verification:</strong> Our financial team cross-references our bank and UPI statement records to verify the actual receipt of the ₹75 transfer. Once verified, payment status becomes <code>VERIFIED</code>.
              </li>
              <li>
                <strong>Editorial Content Review:</strong> Following payment verification, an administrator reviews the dedication against our Content Guidelines. Admins hold the authority to approve, edit minor typos, or reject inappropriate messages.
              </li>
            </ol>
            <p className="text-xs text-purple-200">
              Payment verification does not obligate the platform to publish content that violates our standards. If a dedication is rejected by our moderation team before going live, the customer will receive a 100% full refund.
            </p>
          </section>

          {/* 6. Publication Timing & Exclusivity */}
          <section className="space-y-3 pt-4 border-t border-white/10">
            <h2 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
              <span className="text-purple-400">6.</span> Publication & Display Duration
            </h2>
            <p>
              Once approved and verified, dedications publish automatically at <strong>00:00 IST</strong> on the morning of the reserved birthday date, remaining featured on the homepage billboard until 23:59:59 IST of that date.
            </p>
            <p>
              <strong>No Individual Permanent Pages or Public Archives:</strong> The dedication exists exclusively on the homepage billboard for its reserved 24-hour day. We do not provide permanent individual URL links or searchable public past archives.
            </p>
          </section>

          {/* 7. Customer Representations, Consent & Indemnity */}
          <section className="space-y-3 pt-4 border-t border-white/10">
            <h2 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
              <span className="text-purple-400">7.</span> User Content, Consent & Legal Liability
            </h2>
            <p>
              By submitting a dedication, you represent, warrant, and covenant that:
            </p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>You have obtained all necessary personal consent from the named recipient to publish their name and friendly roast/wishes on a public website.</li>
              <li>Your submission does not defame, harass, stalk, or infringe upon the privacy, publicity, or intellectual property rights of any individual or entity.</li>
              <li>You will not submit false information or impersonate another person.</li>
            </ul>
            <p>
              You agree to indemnify, defend, and hold harmless Happy Birthday Beta, its founders, operators, and affiliates against any claims, liabilities, damages, or legal costs arising from content you submit.
            </p>
          </section>

          {/* 8. Cancellations & Refunds */}
          <section className="space-y-3 pt-4 border-t border-white/10">
            <h2 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
              <span className="text-purple-400">8.</span> Cancellation & Refund Overview
            </h2>
            <p>
              Because each booking blocks an entire 24-hour date exclusively, refunds are provided under specific transparent circumstances (such as duplicate payments, technical slot release after payment, or moderation rejection). Once a dedication has been published live on its birthday date, no refund can be granted.
            </p>
            <p>
              Please refer to our dedicated <a href="/refund-policy" className="text-purple-300 underline font-semibold">Refund & Cancellation Policy</a> for complete details.
            </p>
          </section>

          {/* 9. Support, Grievances & Governing Law */}
          <section className="space-y-3 pt-4 border-t border-white/10">
            <h2 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
              <span className="text-purple-400">9.</span> Contact, Grievance & Governing Law
            </h2>
            <p>
              For all booking inquiries, payment clarifications, takedown notices, or disputes, contact:
            </p>
            <div className="p-4 rounded-2xl bg-[#050212]/90 border border-white/10 space-y-1.5">
              <div>Email: <a href="mailto:happybirthdaymybeta@gmail.com" className="text-purple-300 font-semibold underline">happybirthdaymybeta@gmail.com</a></div>
              <div>Instagram: <a href="https://instagram.com/happybirthdaymybeta" target="_blank" rel="noopener noreferrer" className="text-pink-400 font-semibold underline">@happybirthdaymybeta</a></div>
            </div>
            <p className="text-[11px] text-slate-400">
              These Terms are governed by and construed in accordance with the laws of the Republic of India. Any disputes arising in connection with these Terms shall be subject to the exclusive jurisdiction of the competent courts in India.
            </p>
          </section>
        </div>

        {/* Lawyer Review Note */}
        <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 text-[11px] text-slate-400 leading-relaxed">
          <strong className="text-slate-300">Administrative Notice:</strong> These Terms and Conditions have been tailored to our small-scale operational model under the Information Technology Act, 2000, and the Consumer Protection (E-Commerce) Rules, 2020. Before commercial scaling, business owners should review jurisdiction clauses and entity registration details with an Indian legal practitioner.
        </div>
      </div>
    </div>
  );
}
