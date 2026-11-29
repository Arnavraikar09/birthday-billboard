import React from 'react';
import { ShieldCheck, AlertCircle, CheckCircle, Mail, Info } from 'lucide-react';

export default function ContentGuidelinesPage() {
  return (
    <div className="relative text-white min-h-screen py-8 sm:py-14 w-full max-w-full overflow-x-hidden">
      {/* Hardware-accelerated fixed background */}
      <div
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none -z-10 billboard-stage-bg transform-gpu"
      >
        <div className="absolute inset-0 grain-overlay" />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-8">
        <div className="space-y-3">
          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            Content Moderation Guidelines
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-2xl">
            Happy Birthday Beta is built for celebrating friendship through warm wishes, inside jokes, and playful banter. Because each dedication occupies our main website billboard exclusively for 24 hours (IST), all submissions are moderated to maintain a fun and safe community.
          </p>
        </div>

        {/* Allowed vs Prohibited Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Permitted & Encouraged */}
          <div className="bg-[#0a051d]/75 backdrop-blur-xl border border-emerald-500/30 rounded-3xl p-6 sm:p-7 shadow-xl space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm">
                <CheckCircle className="w-5 h-5 shrink-0" />
                <span>Permitted & Encouraged</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Messages that express genuine friendship, humor, and goodwill:
              </p>
              <ul className="text-xs text-slate-300 space-y-2.5 leading-relaxed list-disc pl-4">
                <li>
                  <strong>Heartfelt Wishes:</strong> Warm birthday greetings, milestones, and personal appreciation for your friend.
                </li>
                <li>
                  <strong>Lighthearted Banter:</strong> Consensual, funny roasts about relatable habits, sleeping schedules, food obsessions, gaming skills, or getting older.
                </li>
                <li>
                  <strong>Inside Jokes & Nicknames:</strong> Silly nicknames and fond memories shared in good spirits between close friends.
                </li>
                <li>
                  <strong>Custom Headings:</strong> Choosing from our ready-made celebration headlines or authoring your own witty, respectful title.
                </li>
              </ul>
            </div>
          </div>

          {/* Strictly Prohibited */}
          <div className="bg-[#0a051d]/75 backdrop-blur-xl border border-rose-500/30 rounded-3xl p-6 sm:p-7 shadow-xl space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-rose-400 font-bold text-sm">
                <AlertCircle className="w-5 h-5 shrink-0" />
                <span>Strictly Prohibited</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                We reject content that crosses into malice, abuse, or unlawful conduct:
              </p>
              <ul className="text-xs text-slate-300 space-y-2.5 leading-relaxed list-disc pl-4">
                <li>
                  <strong>Hate Speech & Discrimination:</strong> Casteist slurs, communal or religious hostility, sexist remarks, racist tropes, or vilification of any individual or community.
                </li>
                <li>
                  <strong>Harassment & Malicious Bullying:</strong> Content designed to humiliate, intimidate, threaten, or relentlessly target an individual without mutual consent.
                </li>
                <li>
                  <strong>Doxxing & Private Information:</strong> Publishing phone numbers, physical residential or office addresses, personal email addresses, government identity details, or financial data.
                </li>
                <li>
                  <strong>Sexually Explicit or Obscene Content:</strong> Lewd, vulgar, sexually explicit, or pornographic text.
                </li>
                <li>
                  <strong>Defamation & Unlawful Activities:</strong> False defamatory assertions, extortion, incitement to violence, promotion of self-harm, or encouragement of illegal acts.
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Editorial Review & Full Refund Guarantee */}
        <div className="bg-[#0a051d]/75 backdrop-blur-xl border border-purple-500/25 rounded-3xl p-6 sm:p-8 space-y-5 text-xs text-slate-300 shadow-xl leading-relaxed">
          <div className="flex items-center gap-2.5 text-white font-bold text-sm sm:text-base">
            <ShieldCheck className="w-5 h-5 text-purple-400 shrink-0" />
            <span>Human Review, Editorial Authority & Moderation Refunds</span>
          </div>

          <div className="space-y-3">
            <p>
              <strong>Separate Payment and Moderation Gates:</strong> Completing payment for a reservation does not automatically approve or publish a dedication. Payment verification and content approval are two independent processes. After payment is verified, an administrator evaluates the dedication text against these guidelines.
            </p>
            <p>
              <strong>Administrative Powers:</strong> To keep the platform respectful and compliant, our team holds the discretion to:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-slate-300">
              <li>
                <strong>Approve:</strong> Authorize compliant dedications for automatic publication at 00:00 IST on the selected birthday date.
              </li>
              <li>
                <strong>Minor Edits:</strong> Correct obvious accidental typographical errors or trim profanity while preserving the original celebratory intent.
              </li>
              <li>
                <strong>Reject:</strong> Reject and cancel dedications that violate these guidelines.
              </li>
            </ul>
            <div className="p-3.5 rounded-xl bg-purple-950/50 border border-purple-500/30 text-purple-200">
              <strong>Full Refund on Moderation Rejection:</strong> If your dedication is rejected by our content moderation team prior to publication, your booking is cancelled and you will automatically receive a <strong>100% full refund</strong> (₹75).
            </div>
          </div>
        </div>

        {/* Takedowns & Reporting */}
        <div className="bg-[#0a051d]/75 backdrop-blur-xl border border-purple-500/25 rounded-3xl p-6 sm:p-8 space-y-4 text-xs text-slate-300 shadow-xl leading-relaxed">
          <h4 className="font-bold text-white text-sm sm:text-base flex items-center gap-2">
            <Info className="w-4 h-4 text-pink-400 shrink-0" />
            <span>Takedown Policy & Reporting Inappropriate Content</span>
          </h4>
          <p>
            We respect personal privacy and individual consent. If your name appears on our homepage billboard without your consent, or if you find a message objectionable or defamatory, you can request an immediate takedown.
          </p>
          <div className="p-4 rounded-2xl bg-purple-950/40 border border-purple-500/20 space-y-2">
            <p className="font-semibold text-white">How to submit a takedown or report:</p>
            <p>
              Reach out to our team with the recipient name and the date of the billboard dedication via:
            </p>
            <div className="flex flex-wrap gap-4 pt-1">
              <a
                href="mailto:happybirthdaymybeta@gmail.com"
                className="text-purple-300 hover:text-purple-200 font-semibold underline decoration-purple-500/40 transition-colors"
              >
                happybirthdaymybeta@gmail.com
              </a>
              <a
                href="https://instagram.com/happybirthdaymybeta"
                target="_blank"
                rel="noopener noreferrer"
                className="text-pink-400 hover:text-pink-300 font-semibold underline decoration-pink-500/40 transition-colors"
              >
                Instagram: @happybirthdaymybeta
              </a>
            </div>
            <p className="text-[11px] text-slate-400 pt-1">
              Our moderation team reviews takedown requests promptly upon receipt and unpublishes non-consensual or unlawful posts.
            </p>
          </div>
        </div>

        {/* Legal Governance Note */}
        <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 text-[11px] text-slate-400 leading-relaxed">
          <strong className="text-slate-300">Statutory Reference:</strong> These guidelines are formulated with consideration to the Information Technology (Intermediary Guidelines and Digital Media Ethics Code) Rules, 2021, and relevant Indian legal provisions concerning defamation, criminal intimidation, and public harassment under the <em>Bharatiya Nyaya Sanhita, 2023 (BNS, 2023)</em>. Users who submit content warrant that they possess requisite consent and remain personally responsible for their submissions.
        </div>
      </div>
    </div>
  );
}
