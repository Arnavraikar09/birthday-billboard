import React from 'react';
import { Shield, Eye, Lock, Database, Mail, UserCheck, AlertCircle } from 'lucide-react';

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

      <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-8 text-slate-300 text-xs sm:text-sm leading-relaxed">
        <div className="space-y-2">
          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            Privacy Policy
          </h1>
          <p className="text-xs text-slate-400">Last updated: November 2026</p>
        </div>

        <div className="space-y-6 bg-[#0a051d]/75 backdrop-blur-xl border border-purple-500/25 rounded-3xl p-6 sm:p-10 shadow-2xl">
          {/* 1. Commitment to Privacy */}
          <section className="space-y-3">
            <h2 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
              <span className="text-purple-400">1.</span> Privacy Principles & Overview
            </h2>
            <p>
              Happy Birthday Beta ("we", "us", or "our") values your personal privacy. We operate on a strict <strong>data-minimization principle</strong>: we only collect the minimum information necessary to reserve a date, verify your payment, and display your birthday dedication on our website billboard.
            </p>
            <p>
              We do not operate user registration, password systems, customer profiles, or public user accounts.
            </p>
          </section>

          {/* 2. Information Collected & Purpose */}
          <section className="space-y-4 pt-4 border-t border-white/10">
            <h2 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
              <span className="text-purple-400">2.</span> Information We Collect & Why
            </h2>
            <p>When you place a booking on our website, we collect the following specific data points:</p>
            
            <div className="space-y-3">
              <div className="p-4 rounded-2xl bg-[#050212]/80 border border-white/10 space-y-1.5">
                <div className="font-bold text-white text-xs sm:text-sm flex items-center justify-between">
                  <span>Recipient's Name (Required)</span>
                  <span className="text-[11px] text-purple-300 font-mono">Public on billboard</span>
                </div>
                <p className="text-xs text-slate-300">
                  <strong>Purpose:</strong> To identify the celebrated individual and render the main billboard headline on their birthday.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-[#050212]/80 border border-white/10 space-y-1.5">
                <div className="font-bold text-white text-xs sm:text-sm flex items-center justify-between">
                  <span>Birthday Date (Required)</span>
                  <span className="text-[11px] text-purple-300 font-mono">Used for scheduling</span>
                </div>
                <p className="text-xs text-slate-300">
                  <strong>Purpose:</strong> To atomically reserve the slot for either Tomorrow or the Day After Tomorrow in Indian Standard Time (IST) and automate the 24-hour billboard broadcast.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-[#050212]/80 border border-white/10 space-y-1.5">
                <div className="font-bold text-white text-xs sm:text-sm flex items-center justify-between">
                  <span>Dedication Message & Roast Headline (Required)</span>
                  <span className="text-[11px] text-purple-300 font-mono">Public on billboard</span>
                </div>
                <p className="text-xs text-slate-300">
                  <strong>Purpose:</strong> To display your personal message, inside joke, or heartfelt wishes to your friend on the screen.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-[#050212]/80 border border-white/10 space-y-1.5">
                <div className="font-bold text-white text-xs sm:text-sm flex items-center justify-between">
                  <span>Sender's Name (Optional) & Anonymous Option</span>
                  <span className="text-[11px] text-purple-300 font-mono">Public unless anonymous</span>
                </div>
                <p className="text-xs text-slate-300">
                  <strong>Purpose:</strong> To attribute who created the billboard. If you choose the "Keep my identity anonymous" option, your sender name is strictly kept private and the public billboard reads "Wished by a Secret Admirer".
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-[#050212]/80 border border-white/10 space-y-1.5">
                <div className="font-bold text-white text-xs sm:text-sm flex items-center justify-between">
                  <span>Customer Email Address (Required)</span>
                  <span className="text-[11px] text-emerald-400 font-mono">Strictly Private</span>
                </div>
                <p className="text-xs text-slate-300">
                  <strong>Purpose:</strong> To send booking updates, payment status notifications, moderation feedback, and customer support communications. Your email is never displayed publicly or shared with third-party advertisers.
                </p>
              </div>
            </div>
          </section>

          {/* 3. What is Public vs What Remains Private */}
          <section className="space-y-3 pt-4 border-t border-white/10">
            <h2 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
              <span className="text-purple-400">3.</span> Public Visibility vs. Private Data
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-purple-950/30 border border-purple-500/20 space-y-2">
                <div className="font-bold text-white flex items-center gap-2">
                  <Eye className="w-4 h-4 text-purple-400" />
                  <span>Public Information</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Visible to all website visitors on the homepage billboard exclusively during the 24-hour reserved date:
                </p>
                <ul className="list-disc pl-4 space-y-1 text-xs text-slate-300">
                  <li>Recipient Name</li>
                  <li>Birthday Dedication & Heading</li>
                  <li>Sender Name (unless Anonymous is selected)</li>
                </ul>
              </div>

              <div className="p-4 rounded-2xl bg-emerald-950/20 border border-emerald-500/20 space-y-2">
                <div className="font-bold text-white flex items-center gap-2">
                  <Lock className="w-4 h-4 text-emerald-400" />
                  <span>Confidential Information</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Never published, indexed, or shared publicly:
                </p>
                <ul className="list-disc pl-4 space-y-1 text-xs text-slate-300">
                  <li>Customer Email Address</li>
                  <li>Internal Booking Code (e.g., <code>BDAY-XXXX</code>)</li>
                  <li>Payment timestamps and admin review notes</li>
                  <li>Anonymous sender identity</li>
                </ul>
              </div>
            </div>
            <p className="text-xs text-slate-400 pt-1">
              <strong>No Individual Permanent Pages or Public Archives:</strong> The dedication exists publicly only on the homepage billboard on that single calendar day. We do not maintain public permanent link archives or historic search directories of past celebrants.
            </p>
          </section>

          {/* 4. Data Storage, Infrastructure & Third-Party Service Providers */}
          <section className="space-y-3 pt-4 border-t border-white/10">
            <h2 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
              <span className="text-purple-400">4.</span> Storage, Security & Service Providers
            </h2>
            <p>
              We protect your data through technical and operational security measures:
            </p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>
                <strong>Database & Infrastructure:</strong> Booking records are stored in a secured database accessed solely by authorized administrators through encrypted connections (HTTPS / SSL).
              </li>
              <li>
                <strong>Third-Party Processors:</strong> We partner with trusted industry infrastructure providers strictly for technical delivery (cloud hosting, database management, and transactional email dispatch for booking receipts).
              </li>
              <li>
                <strong>Zero Ad Networks:</strong> We do not sell, rent, monetize, or disclose your personal contact information to any marketing or advertisement broker.
              </li>
              <li>
                <strong>Payments:</strong> All UPI payments occur directly between your UPI application and our designated banking VPA. We never collect or store your bank account passwords, UPI PIN, or debit card credentials.
              </li>
            </ul>
          </section>

          {/* 5. Data Retention, Correction & Deletion Requests */}
          <section className="space-y-3 pt-4 border-t border-white/10">
            <h2 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
              <span className="text-purple-400">5.</span> Data Retention, Correction & Takedown Rights
            </h2>
            <p>
              <strong>Retention:</strong> Internal booking records are retained in our database for accounting, verification, and audit purposes to resolve customer support queries or refunds.
            </p>
            <p>
              <strong>Takedowns & Deletion:</strong> If your name appears on a live billboard without your permission, or if you wish to remove a dedication before or after its broadcast, you may request prompt deletion:
            </p>
            <div className="p-4 rounded-2xl bg-[#050212]/90 border border-white/10 space-y-1 text-xs">
              <p>Email: <a href="mailto:happybirthdaymybeta@gmail.com" className="text-purple-300 underline font-semibold">happybirthdaymybeta@gmail.com</a></p>
              <p>Instagram: <a href="https://instagram.com/happybirthdaymybeta" target="_blank" rel="noopener noreferrer" className="text-pink-400 underline font-semibold">@happybirthdaymybeta</a></p>
              <p className="text-[11px] text-slate-400 pt-1">
                Please provide the recipient name and booking date. We act on verified takedown and data-erasure requests swiftly.
              </p>
            </div>
          </section>

          {/* 6. Children's Consent */}
          <section className="space-y-3 pt-4 border-t border-white/10">
            <h2 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
              <span className="text-purple-400">6.</span> Protection of Minors
            </h2>
            <p>
              Our service is intended for individuals celebrating friends with consent. We do not knowingly permit non-consensual posts targeting minors. Dedications celebrating individuals under the age of 18 must be submitted with the consent of a parent or legal guardian.
            </p>
          </section>
        </div>

        {/* Legal Context Notice */}
        <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 text-[11px] text-slate-400 leading-relaxed">
          <strong className="text-slate-300">Indian Data Protection Context:</strong> This policy is aligned with the principles of the Digital Personal Data Protection Act (DPDPA), 2023, and the Information Technology Act, 2000. Data fiduciaries and platform operators should review specific statutory notification rules before scaling operations.
        </div>
      </div>
    </div>
  );
}
