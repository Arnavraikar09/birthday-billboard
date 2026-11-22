import React from 'react';
import { ShieldCheck, AlertCircle, CheckCircle } from 'lucide-react';

export default function ContentGuidelinesPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-14 space-y-8">
      <div>
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 mb-2">
          <ShieldCheck className="w-3.5 h-3.5" />
          Community Standards
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
          Content Moderation Guidelines
        </h1>
        <p className="text-sm text-gray-400 mt-2">
          Our platform is built for fun, playful teasing, and celebrating friendship. Here is where we draw the line.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* What's Allowed */}
        <div className="bg-[#121522] border border-gray-800 rounded-2xl p-6 card-shadow space-y-4">
          <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm">
            <CheckCircle className="w-5 h-5" />
            <span>Encouraged & Allowed</span>
          </div>
          <ul className="text-xs text-gray-300 space-y-2.5 leading-relaxed list-disc pl-4">
            <li>Lighthearted teasing, inside jokes, and silly nicknames.</li>
            <li>Funny (consensual) memories and comical friend stories.</li>
            <li>Playful roasts about sleep habits, food obsessions, replying late, or aging.</li>
            <li>Warm, genuine birthday wishes, appreciation, and heartfelt messages.</li>
            <li>Group photos, casual selfies, and fun candid pictures.</li>
          </ul>
        </div>

        {/* What's Strictly Prohibited */}
        <div className="bg-[#15121b] border border-rose-900/60 rounded-2xl p-6 card-shadow space-y-4">
          <div className="flex items-center gap-2 text-rose-400 font-bold text-sm">
            <AlertCircle className="w-5 h-5" />
            <span>Strictly Prohibited (Zero Tolerance)</span>
          </div>
          <ul className="text-xs text-gray-300 space-y-2.5 leading-relaxed list-disc pl-4">
            <li>Hate speech, casteist, religious, sexist, or racist slurs.</li>
            <li>Nudity, sexually explicit content, or non-consensual intimate imagery.</li>
            <li>Defamation, malicious doxxing, phone numbers, or private residential addresses.</li>
            <li>Promotion of illegal activities, violence, or self-harm.</li>
            <li>Bullying of non-consenting individuals or minors.</li>
          </ul>
        </div>
      </div>

      <div className="bg-gray-900/80 border border-gray-800 rounded-2xl p-6 text-xs text-gray-300 space-y-3">
        <h4 className="font-bold text-white text-sm">Enforcement & Takdowns</h4>
        <p className="leading-relaxed">
          Every dedication is reviewed by our content team before it goes live. If a dedication is found to violate these guidelines, it will be immediately rejected and cancelled.
        </p>
        <p className="leading-relaxed">
          If you see a published dedication featuring your likeness or name that you wish to have removed, you can click the "Report" button on the dedication page or contact our team directly at support@roastandtoast.in. We take down non-consensual posts within 2 hours.
        </p>
      </div>
    </div>
  );
}
