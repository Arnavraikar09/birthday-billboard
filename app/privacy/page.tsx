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
          {/* 1. Overview */}
          <section className="space-y-3">
            <h2 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
              <span className="text-purple-400">1.</span> Privacy Principles & Scope
            </h2>
            <p>
              Happy Birthday Beta ("we", "us", or "our") respects your privacy. We collect only the information strictly necessary to reserve your date, verify incoming payments, communicate booking updates, and display your celebration on our website billboard.
            </p>
            <p>
              We do not operate customer registration, accounts, or passwords. All reservations are handled on a per-booking basis tied to your email address.
            </p>
          </section>

          {/* 2. Information Collected & Purpose */}
          <section className="space-y-4 pt-4 border-t border-white/10">
            <h2 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
              <span className="text-purple-400">2.</span> Information We Collect & Why
            </h2>
            <p>When you create a reservation, we collect the following specific details:</p>

            <div className="space-y-3">
              <div className="p-4 rounded-2xl bg-[#050212]/80 border border-white/10 space-y-1.5">
                <div className="font-bold text-white text-xs sm:text-sm flex items-center justify-between">
                  <span>Recipient's Name (Required)</span>
                  <span className="text-[11px] text-purple-300 font-mono">Public on billboard</span>
                </div>
                <p className="text-xs text-slate-300">
                  <strong>Purpose:</strong> To render the primary birthday heading on the homepage billboard.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-[#050212]/80 border border-white/10 space-y-1.5">
                <div className="font-bold text-white text-xs sm:text-sm flex items-center justify-between">
                  <span>Birthday Date (Required)</span>
                  <span className="text-[11px] text-purple-300 font-mono">Used for scheduling</span>
                </div>
                <p className="text-xs text-slate-300">
                  <strong>Purpose:</strong> To reserve the exclusive date slot (Tomorrow or the Day After Tomorrow in IST) and automate the 24-hour billboard broadcast.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-[#050212]/80 border border-white/10 space-y-1.5">
                <div className="font-bold text-white text-xs sm:text-sm flex items-center justify-between">
                  <span>Dedication Message & Custom Heading (Required)</span>
                  <span className="text-[11px] text-purple-300 font-mono">Public on billboard</span>
                </div>
                <p className="text-xs text-slate-300">
                  <strong>Purpose:</strong> To display your personal message or playful banter on the screen.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-[#050212]/80 border border-white/10 space-y-1.5">
                <div className="font-bold text-white text-xs sm:text-sm flex items-center justify-between">
                  <span>Sender's Name (Optional) & Anonymity Setting</span>
                  <span className="text-[11px] text-purple-300 font-mono">Public unless anonymous</span>
                </div>
                <p className="text-xs text-slate-300">
                  <strong>Purpose:</strong> To attribute who sent the dedication. If you choose the anonymous option, your sender name is strictly kept private and the public billboard displays "Wished by a Secret Admirer".
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-[#050212]/80 border border-white/10 space-y-1.5">
                <div className="font-bold text-white text-xs sm:text-sm flex items-center justify-between">
                  <span>Customer Email Address (Required)</span>
                  <span className="text-[11px] text-emerald-400 font-mono">Strictly Private</span>
                </div>
                <p className="text-xs text-slate-300">
                  <strong>Purpose:</strong> To communicate booking confirmation, payment status, moderation feedback, and customer support updates. It is never displayed publicly or shared with third-party advertisers.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-[#050212]/80 border border-white/10 space-y-1.5">
                <div className="font-bold text-white text-xs sm:text-sm flex items-center justify-between">
                  <span>Booking & Verification Metadata (Internal)</span>
                  <span className="text-[11px] text-slate-400 font-mono">Internal Record</span>
                </div>
                <p className="text-xs text-slate-300">
                  <strong>Purpose:</strong> Generated booking codes (e.g. <code>BDAY-XXXX</code>), payment submission timestamps, and administrative moderation notes required to manage slot exclusivity and manual payment checks.
                </p>
              </div>
            </div>
          </section>

          {/* 3. Public vs Private Information & Search Indexing */}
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
                  Visible to all website visitors on the homepage billboard exclusively during the 24-hour reserved calendar date:
                </p>
                <ul className="list-disc pl-4 space-y-1 text-xs text-slate-300">
                  <li>Recipient Name</li>
                  <li>Dedication Message & Headline</li>
                  <li>Sender Name (unless Anonymous is checked)</li>
                </ul>
              </div>

              <div className="p-4 rounded-2xl bg-emerald-950/20 border border-emerald-500/20 space-y-2">
                <div className="font-bold text-white flex items-center gap-2">
                  <Lock className="w-4 h-4 text-emerald-400" />
                  <span>Confidential Data</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Never published or shared publicly:
                </p>
                <ul className="list-disc pl-4 space-y-1 text-xs text-slate-300">
                  <li>Customer Email Address</li>
                  <li>Internal Booking Code</li>
                  <li>Payment timestamps & verification notes</li>
                  <li>Anonymous sender identity</li>
                </ul>
              </div>
            </div>
            <div className="p-3.5 rounded-xl bg-purple-950/40 border border-purple-500/20 text-xs space-y-1.5 text-slate-300">
              <p>
                <strong>Public Web Notice & Search Indexing:</strong> Because the homepage billboard is publicly accessible on the internet during its 24-hour broadcast, third-party search engines (e.g. Google, Bing) or web caches may independently crawl or cache the homepage. We do not control third-party search indexing or search engine cache refresh schedules.
              </p>
              <p>
                <strong>No Public Archives or Permanent Pages:</strong> Dedications are featured on the homepage billboard for their 24-hour day only. We do not provide individual permanent URLs or searchable historical archives of past celebrations.
              </p>
            </div>
          </section>

          {/* 4. Storage & Infrastructure Providers */}
          <section className="space-y-3 pt-4 border-t border-white/10">
            <h2 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
              <span className="text-purple-400">4.</span> Storage, Infrastructure & Service Providers
            </h2>
            <p>
              We maintain data on secure hosting infrastructure according to the actual application implementation:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-xs">
              <li>
                <strong>Database & Application Hosting:</strong> Booking records are stored in a secured database accessed solely by authorized team administrators. All administrative access is protected through session-based authentication.
              </li>
              <li>
                <strong>Customer Communication:</strong> We do not route customer emails through automated marketing or ad brokers. Communication regarding booking updates, payment status, or support queries is conducted directly by administrators via our support email (<code>happybirthdaymybeta@gmail.com</code>).
              </li>
              <li>
                <strong>Payments:</strong> UPI payments are made directly between your banking app and our designated UPI VPA. We never collect or store your banking credentials, debit card details, or UPI PINs.
              </li>
              <li>
                <strong>Zero Commercial Sale of Data:</strong> We do not sell, rent, monetize, or trade your personal information with third-party advertising networks.
              </li>
            </ul>
          </section>

          {/* 5. Data Retention & Deletion Rights */}
          <section className="space-y-3 pt-4 border-t border-white/10">
            <h2 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
              <span className="text-purple-400">5.</span> Data Retention, Correction & Deletion
            </h2>
            <p>
              <strong>Retention:</strong> We do not maintain an arbitrary deletion schedule. Booking records, payment verification timestamps, and customer email addresses are retained in our database only as long as reasonably needed for booking administration, payment verification, accounting, refund processing, dispute resolution, and legitimate record-keeping obligations, subject to applicable Indian law.
            </p>
            <p>
              <strong>Access, Correction & Deletion Requests:</strong> If you wish to review, correct, or request deletion of personal information you submitted, or if your name was featured on a dedication without consent and you wish to have it removed, contact us:
            </p>
            <div className="p-4 rounded-2xl bg-[#050212]/90 border border-white/10 space-y-1 text-xs">
              <p>Email: <a href="mailto:happybirthdaymybeta@gmail.com" className="text-purple-300 underline font-semibold">happybirthdaymybeta@gmail.com</a></p>
              <p>Instagram: <a href="https://instagram.com/happybirthdaymybeta" target="_blank" rel="noopener noreferrer" className="text-pink-400 underline font-semibold">@happybirthdaymybeta</a></p>
              <p className="text-[11px] text-slate-400 pt-1">
                Please provide the recipient name, booking code, and date. While we promptly remove content from the active website upon verification, residual backup copies or transaction logs required for tax or legal compliance may remain in administrative records as permitted by law.
              </p>
            </div>
          </section>

          {/* 6. Protection of Minors */}
          <section className="space-y-3 pt-4 border-t border-white/10">
            <h2 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
              <span className="text-purple-400">6.</span> Protection of Minors & Non-Consensual Posts
            </h2>
            <p>
              Our website is designed for friendly, consensual celebrations. We strictly prohibit bullying, cyberstalking, harassment, or non-consensual targeting of minors. If a dedication features a minor without appropriate consent, or in an inappropriate manner, parents or guardians may request immediate removal by contacting our team.
            </p>
          </section>
        </div>

        {/* Legal Context Notice */}
        <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 text-[11px] text-slate-400 leading-relaxed">
          <strong className="text-slate-300">Regulatory Framework:</strong> This policy is designed in accordance with data minimization and purpose limitation principles under the Information Technology Act, 2000, and the Digital Personal Data Protection Act (DPDPA), 2023. Platform owners should formally review children's data provisions (Section 9, DPDPA) and registered data fiduciary obligations with an Indian legal practitioner prior to commercial scaling.
        </div>
      </div>
    </div>
  );
}
