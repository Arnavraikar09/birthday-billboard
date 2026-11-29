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
            Happy Birthday Beta is designed for lighthearted banter, fun roasts, and heartfelt birthday wishes between friends. Because every takeover occupies the main public billboard of our website for 24 hours, all submitted dedications are reviewed prior to publication.
          </p>
        </div>

        {/* Allowed vs Prohibited Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* What's Allowed */}
          <div className="bg-[#0a051d]/75 backdrop-blur-xl border border-emerald-500/30 rounded-3xl p-6 sm:p-7 shadow-xl space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm">
                <CheckCircle className="w-5 h-5 shrink-0" />
                <span>Encouraged & Permitted</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Messages that bring joy, laughter, and warm celebration between friends:
              </p>
              <ul className="text-xs text-slate-300 space-y-2.5 leading-relaxed list-disc pl-4">
                <li>
                  <strong>Warm Birthday Wishes:</strong> Genuine appreciation, heartfelt blessings, and celebration of milestones.
                </li>
                <li>
                  <strong>Playful Roasts & Banter:</strong> Light teasing about daily habits, sleeping in late, food obsessions, gaming skills, or getting older.
                </li>
                <li>
                  <strong>Inside Jokes & Memories:</strong> Consensual, funny anecdotes and goofy nicknames understood between close friends.
                </li>
                <li>
                  <strong>Humorous Headings:</strong> Choosing from our ready-made headlines or creating witty custom titles that celebrate your beta.
                </li>
              </ul>
            </div>
          </div>

          {/* What's Strictly Prohibited */}
          <div className="bg-[#0a051d]/75 backdrop-blur-xl border border-rose-500/30 rounded-3xl p-6 sm:p-7 shadow-xl space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-rose-400 font-bold text-sm">
                <AlertCircle className="w-5 h-5 shrink-0" />
                <span>Strictly Prohibited (Zero Tolerance)</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                We immediately reject content that crosses into malice, abuse, or violation of Indian laws:
              </p>
              <ul className="text-xs text-slate-300 space-y-2.5 leading-relaxed list-disc pl-4">
                <li>
                  <strong>Hate Speech & Discrimination:</strong> Casteist slurs, communal or religious hostility, sexist remarks, racist comments, or targeting marginalized communities.
                </li>
                <li>
                  <strong>Harassment & Malicious Bullying:</strong> Content designed to humiliate, intimidate, threaten, or harass someone without mutual consent.
                </li>
                <li>
                  <strong>Doxxing & Private Information:</strong> Publishing phone numbers, physical residential/office addresses, private email addresses, personal identification documents, or financial information.
                </li>
                <li>
                  <strong>Obscenity & Explicit Content:</strong> Sexually explicit, pornographic, lewd, or vulgar language.
                </li>
                <li>
                  <strong>Defamation & Unlawful Activities:</strong> Untrue defamatory statements, extortion, promotion of self-harm, violence, illegal substances, or criminal behavior.
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Moderation Workflow & Editorial Rights */}
        <div className="bg-[#0a051d]/75 backdrop-blur-xl border border-purple-500/25 rounded-3xl p-6 sm:p-8 space-y-5 text-xs text-slate-300 shadow-xl leading-relaxed">
          <div className="flex items-center gap-2.5 text-white font-bold text-sm sm:text-base">
            <ShieldCheck className="w-5 h-5 text-purple-400 shrink-0" />
            <span>Human Review, Rejection & Editorial Discretion</span>
          </div>
          
          <div className="space-y-3">
            <p>
              <strong>Two-Step Independence:</strong> Paying the ₹75 reservation fee does not automatically publish a message. Payment verification and content approval are two entirely separate steps. Once our team confirms the incoming payment, an administrator independently reviews the dedication text.
            </p>
            <p>
              <strong>Administrative Powers:</strong> To protect our platform and community, administrators retain the full right to:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-slate-300">
              <li><strong>Approve:</strong> Clear compliant dedications for automatic publishing on the selected birthday date.</li>
              <li><strong>Edit:</strong> Correct obvious accidental typographical errors or trim profanity while preserving the original friendly sentiment.</li>
              <li><strong>Reject:</strong> Cancel dedications that violate these guidelines. If an order is rejected during moderation prior to being published live, the customer receives a 100% full refund of the ₹75 fee.</li>
            </ul>
          </div>
        </div>

        {/* Takedown & Removal Requests */}
        <div className="bg-[#0a051d]/75 backdrop-blur-xl border border-purple-500/25 rounded-3xl p-6 sm:p-8 space-y-4 text-xs text-slate-300 shadow-xl leading-relaxed">
          <h4 className="font-bold text-white text-sm sm:text-base flex items-center gap-2">
            <Info className="w-4 h-4 text-pink-400 shrink-0" />
            <span>Non-Consensual Mentions & Takedown Policy</span>
          </h4>
          <p>
            We respect personal privacy and consent. If your name appears on our homepage billboard without your knowledge or consent, or if you feel uncomfortable with a published message, you can request an immediate takedown.
          </p>
          <div className="p-4 rounded-2xl bg-purple-950/40 border border-purple-500/20 space-y-2">
            <p className="font-semibold text-white">How to request removal:</p>
            <p>
              Contact our team directly with the recipient name and the date of the billboard via:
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
              Takedown requests are treated with top priority and non-consensual posts are removed promptly upon verification.
            </p>
          </div>
        </div>

        {/* Legal Advisory Note */}
        <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 text-[11px] text-slate-400 leading-relaxed">
          <strong className="text-slate-300">Notice on Legal Governance:</strong> These guidelines are formulated with consideration to the Information Technology (Intermediary Guidelines and Digital Media Ethics Code) Rules, 2021, and the Indian Penal Code regarding harassment and defamation. Customers are solely liable for the content they author and submit.
        </div>
      </div>
    </div>
  );
}
