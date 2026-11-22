'use client';

import React, { useState } from 'react';
import { Share2, Flag, MessageCircle, Copy, Check } from 'lucide-react';
import ShareModal from '@/components/ShareModal';
import ReportModal from '@/components/ReportModal';

interface ShareModalClientWrapperProps {
  bookingId: string;
  recipientName: string;
  heading: string;
  url: string;
}

export default function ShareModalClientWrapper({
  bookingId,
  recipientName,
  heading,
  url,
}: ShareModalClientWrapperProps) {
  const [shareOpen, setShareOpen] = useState(false);
  const [reportOpen, setReportOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const fullUrl = typeof window !== 'undefined' ? `${window.location.origin}${url}` : url;
  const whatsappText = `🔥 Look what's on the Birthday Billboard today for ${recipientName}!\n"${heading}"\n\nCheck out the full roast dedication here: ${fullUrl}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(fullUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <>
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-gray-800">
        {/* Social actions */}
        <div className="flex flex-wrap items-center gap-2.5 w-full sm:w-auto">
          <a
            href={`https://api.whatsapp.com/send?text=${encodeURIComponent(whatsappText)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-xs font-bold text-white rounded-xl shadow-md transition-all"
          >
            <MessageCircle className="w-4 h-4" />
            WhatsApp
          </a>

          <button
            onClick={handleCopy}
            className="flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-4 py-2.5 bg-gray-800 hover:bg-gray-700 text-xs font-semibold text-white rounded-xl transition-all"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                Copied!
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                Copy Link
              </>
            )}
          </button>

          <button
            onClick={() => setShareOpen(true)}
            className="p-2.5 bg-gray-800 hover:bg-gray-700 text-gray-300 hover:text-white rounded-xl transition-all"
            title="More share options"
          >
            <Share2 className="w-4 h-4" />
          </button>
        </div>

        {/* Report option */}
        <button
          onClick={() => setReportOpen(true)}
          className="text-xs text-gray-400 hover:text-rose-400 flex items-center gap-1 transition-colors self-end sm:self-auto"
        >
          <Flag className="w-3 h-3" />
          Report content
        </button>
      </div>

      <ShareModal
        isOpen={shareOpen}
        onClose={() => setShareOpen(false)}
        url={url}
        recipientName={recipientName}
        heading={heading}
      />

      <ReportModal
        isOpen={reportOpen}
        onClose={() => setReportOpen(false)}
        bookingId={bookingId}
        recipientName={recipientName}
      />
    </>
  );
}
