import React from 'react';
import { ShieldCheck, AlertCircle, CheckCircle } from 'lucide-react';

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
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-purple-500/20 text-purple-200 border border-purple-500/30">
            <ShieldCheck className="w-3.5 h-3.5 text-[#c4b5ef]" />
            Community Standards
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            Content Moderation Guidelines
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Our platform is built for fun, playful teasing, and celebrating friendship. Here is where we draw the line.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* What's Allowed */}
          <div className="bg-[#0a051d]/75 backdrop-blur-xl border border-emerald-500/30 rounded-3xl p-6 sm:p-7 shadow-xl space-y-4">
            <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm">
              <CheckCircle className="w-5 h-5" />
              <span>Encouraged & Allowed</span>
            </div>
            <ul className="text-xs text-slate-300 space-y-2.5 leading-relaxed list-disc pl-4">
              <li>Lighthearted teasing, inside jokes, and silly nicknames.</li>
              <li>Funny (consensual) memories and comical friend stories.</li>
              <li>Playful roasts about sleep habits, food obsessions, replying late, or aging.</li>
              <li>Warm, genuine birthday wishes, appreciation, and heartfelt messages.</li>
            </ul>
          </div>

          {/* What's Strictly Prohibited */}
          <div className="bg-[#0a051d]/75 backdrop-blur-xl border border-rose-500/30 rounded-3xl p-6 sm:p-7 shadow-xl space-y-4">
            <div className="flex items-center gap-2 text-rose-400 font-bold text-sm">
              <AlertCircle className="w-5 h-5" />
              <span>Strictly Prohibited (Zero Tolerance)</span>
            </div>
            <ul className="text-xs text-slate-300 space-y-2.5 leading-relaxed list-disc pl-4">
              <li>Hate speech, casteist, religious, sexist, or racist slurs.</li>
              <li>Nudity, sexually explicit content, or non-consensual intimate imagery.</li>
              <li>Defamation, malicious doxxing, phone numbers, or private residential addresses.</li>
              <li>Promotion of illegal activities, violence, or self-harm.</li>
              <li>Bullying of non-consenting individuals or minors.</li>
            </ul>
          </div>
        </div>

        <div className="bg-[#0a051d]/75 backdrop-blur-xl border border-purple-500/25 rounded-3xl p-6 sm:p-7 text-xs text-slate-300 space-y-3 shadow-xl">
          <h4 className="font-bold text-white text-sm">Enforcement & Takedowns</h4>
          <p className="leading-relaxed">
            Every dedication is reviewed by our content team before it goes live. If a dedication is found to violate these guidelines, it will be immediately rejected and cancelled.
          </p>
          <p className="leading-relaxed">
            If you see a published dedication featuring your likeness or name that you wish to have removed, you can click the "Report" button on the dedication page or contact our team directly at support@happybirthdaybeta.in. We take down non-consensual posts within 2 hours.
          </p>
        </div>
      </div>
    </div>
  );
}
