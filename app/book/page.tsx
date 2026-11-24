'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import {
  Calendar,
  Sparkles,
  AlertCircle,
  CheckCircle,
  Eye,
  ArrowRight,
  ShieldCheck,
  Loader2,
  Lock,
  User,
  Type,
  MessageSquare,
  HelpCircle,
} from 'lucide-react';
import { HEADING_TEMPLATES } from '@/lib/templates';
import LivePreviewCard from '@/components/LivePreviewCard';

function BookForm({
  initialDate,
  initialTemplate,
}: {
  initialDate?: string;
  initialTemplate?: string;
}) {
  const router = useRouter();

  // Form State
  const [recipientName, setRecipientName] = useState('');
  const [birthdayDate, setBirthdayDate] = useState(
    initialDate || new Date().toISOString().split('T')[0]
  );
  const [headingTemplate, setHeadingTemplate] = useState(
    initialTemplate
      ? HEADING_TEMPLATES.find((t) => t.id === initialTemplate)?.label || HEADING_TEMPLATES[0].label
      : HEADING_TEMPLATES[0].label
  );
  const [customHeading, setCustomHeading] = useState('');
  const [message, setMessage] = useState('');
  const [senderName, setSenderName] = useState('');
  const [isAnonymous, setIsAnonymous] = useState(false);

  // UI state
  const [isCustomTemplate, setIsCustomTemplate] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState<'form' | 'preview'>('form');

  // Slot availability state (1 Date = 1 Beta Only) - pre-initialized so UI renders on frame 0
  const [slotInfo, setSlotInfo] = useState<{
    remainingSlots: number;
    maxSlots: number;
    isSoldOut: boolean;
    priceInr: number;
  }>({
    remainingSlots: 1,
    maxSlots: 1,
    isSoldOut: false,
    priceInr: 75,
  });
  const [checkingDate, setCheckingDate] = useState(false);

  useEffect(() => {
    if (!birthdayDate) return;

    let isMounted = true;
    setCheckingDate(true);

    fetch(`/api/bookings?date=${birthdayDate}`)
      .then((res) => res.json())
      .then((data) => {
        if (isMounted) {
          setSlotInfo({
            remainingSlots: data.remainingSlots ?? 1,
            maxSlots: 1,
            isSoldOut: Boolean(data.isSoldOut),
            priceInr: 75,
          });
          setCheckingDate(false);
        }
      })
      .catch((err) => {
        console.error('Error checking date:', err);
        if (isMounted) setCheckingDate(false);
      });

    return () => {
      isMounted = false;
    };
  }, [birthdayDate]);

  const handleTemplateChange = (val: string) => {
    setHeadingTemplate(val);
    setIsCustomTemplate(val.includes('Custom') || val.includes('Write your own'));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!recipientName.trim()) {
      setError('Please enter your beta’s name.');
      return;
    }

    if (!birthdayDate) {
      setError('Please select a birthday date.');
      return;
    }

    if (slotInfo?.isSoldOut) {
      setError('This date is already taken by another beta! Please pick another date.');
      return;
    }

    if (!message.trim() || message.length < 10) {
      setError('Please write a message with at least 10 characters.');
      return;
    }

    if (!isAnonymous && !senderName.trim()) {
      setError('Please enter your name, or toggle "Keep my name anonymous".');
      return;
    }

    setSubmitting(true);

    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          recipientName,
          birthdayDate,
          headingTemplate: isCustomTemplate ? 'Custom Title' : headingTemplate,
          customHeading: isCustomTemplate ? customHeading : null,
          message,
          senderName,
          isAnonymous,
          photos: [],
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Failed to create booking');
      }

      router.push(data.redirectUrl);
    } catch (err: any) {
      setError(err.message || 'Error creating booking');
      setSubmitting(false);
    }
  };

  const activeHeadingText = isCustomTemplate
    ? customHeading || 'birthday of my beta'
    : headingTemplate;

  return (
    <div className="relative text-white min-h-screen py-8 sm:py-14 w-full max-w-full overflow-x-hidden">
      {/* Hardware-accelerated fixed background */}
      <div
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none -z-10 billboard-stage-bg transform-gpu"
      >
        <div className="absolute inset-0 grain-overlay" />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="max-w-2xl mb-8 sm:mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-purple-500/20 text-purple-200 border border-purple-500/30">
            <Sparkles className="w-3.5 h-3.5 text-[#c4b5ef]" />
            1 Date = 1 Exclusive Beta • ₹75
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            Dedicate the Birthday Billboard
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-xl">
            Put your friend on the front page of the internet for their birthday. Only 1 person takes over the entire website on that date.
          </p>
        </div>

        {/* Mobile Toggle between Form and Live Preview */}
        <div className="lg:hidden flex bg-[#0a051d]/80 backdrop-blur-md p-1.5 rounded-2xl mb-6 border border-white/10 w-full">
          <button
            type="button"
            onClick={() => setActiveTab('form')}
            className={`flex-1 py-3 px-2 text-xs font-black rounded-xl transition-all min-h-[44px] flex items-center justify-center whitespace-nowrap ${
              activeTab === 'form' ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/30' : 'text-slate-400 hover:text-white'
            }`}
          >
            <span className="whitespace-nowrap">1. Fill Details</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('preview')}
            className={`flex-1 py-3 px-2 text-xs font-black rounded-xl transition-all flex items-center justify-center gap-1 min-h-[44px] whitespace-nowrap ${
              activeTab === 'preview' ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/30' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Eye className="w-3.5 h-3.5 shrink-0" />
            <span className="whitespace-nowrap">2. Live Preview</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Form */}
          <div className={`lg:col-span-7 ${activeTab === 'form' ? 'block' : 'hidden lg:block'}`}>
            <form
              onSubmit={handleSubmit}
              className="bg-[#0a051d]/75 backdrop-blur-xl border border-purple-500/25 rounded-3xl p-6 sm:p-8 space-y-6 shadow-[0_20px_50px_rgba(0,0,0,0.6)]"
            >
              {error && (
                <div className="p-4 rounded-xl bg-rose-950/80 border border-rose-800 text-rose-300 text-xs flex items-center gap-2.5">
                  <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
                  <span>{error}</span>
                </div>
              )}

              {/* Step 1: Birthday Date */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-black uppercase tracking-wider text-slate-200 flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-[#c4b5ef]" />
                    <span>1. Select Birthday Date</span>
                    <span className="text-[#c4b5ef]">*</span>
                  </label>
                  <span className="text-[11px] text-slate-400">Strictly 1 person per date</span>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="date"
                    required
                    value={birthdayDate}
                    min={new Date().toISOString().split('T')[0]}
                    onChange={(e) => setBirthdayDate(e.target.value)}
                    className="bg-[#050212]/90 border border-white/15 focus:border-purple-400 rounded-xl px-4 py-3 text-sm text-white focus:outline-none flex-1 transition-colors"
                  />

                  <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#050212]/90 border border-white/10 text-xs">
                    {checkingDate ? (
                      <span className="text-slate-400 flex items-center gap-1.5">
                        <Loader2 className="w-3.5 h-3.5 animate-spin text-[#c4b5ef]" /> Checking slot...
                      </span>
                    ) : slotInfo?.isSoldOut ? (
                      <span className="text-rose-400 font-bold flex items-center gap-1.5">
                        <Lock className="w-3.5 h-3.5" /> Booked by Another Beta
                      </span>
                    ) : (
                      <span className="text-emerald-400 font-bold flex items-center gap-1.5">
                        <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
                        Date is Available!
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Step 2: Recipient Name */}
              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-wider text-slate-200 flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-[#c4b5ef]" />
                  <span>2. Beta's Full Name or Nickname</span>
                  <span className="text-[#c4b5ef]">*</span>
                </label>
                <input
                  type="text"
                  required
                  maxLength={60}
                  placeholder="e.g. Rahul Patil"
                  value={recipientName}
                  onChange={(e) => setRecipientName(e.target.value)}
                  className="w-full bg-[#050212]/90 border border-white/15 focus:border-purple-400 rounded-xl px-4 py-3 text-sm text-white focus:outline-none transition-colors placeholder:text-slate-500"
                />
              </div>

              {/* Step 3: Billboard Headline */}
              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-wider text-slate-200 flex items-center gap-1.5">
                  <Type className="w-3.5 h-3.5 text-[#c4b5ef]" />
                  <span>3. Billboard Heading</span>
                  <span className="text-[#c4b5ef]">*</span>
                </label>
                <select
                  value={headingTemplate}
                  onChange={(e) => handleTemplateChange(e.target.value)}
                  className="w-full bg-[#050212]/90 border border-white/15 focus:border-purple-400 rounded-xl px-4 py-3 text-sm text-white focus:outline-none cursor-pointer transition-colors"
                >
                  {HEADING_TEMPLATES.map((t) => (
                    <option key={t.id} value={t.label} className="bg-[#0a051d] text-white">
                      {t.label}
                    </option>
                  ))}
                </select>

                {isCustomTemplate && (
                  <div className="pt-2">
                    <input
                      type="text"
                      maxLength={80}
                      placeholder="e.g. birthday of my beta"
                      value={customHeading}
                      onChange={(e) => setCustomHeading(e.target.value)}
                      className="w-full bg-[#050212]/90 border border-purple-400/60 rounded-xl px-4 py-2.5 text-xs text-purple-200 focus:outline-none focus:border-purple-400"
                    />
                  </div>
                )}
              </div>

              {/* Step 4: Birthday Message */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-black uppercase tracking-wider text-slate-200 flex items-center gap-1.5">
                    <MessageSquare className="w-3.5 h-3.5 text-[#c4b5ef]" />
                    <span>4. Personal Message</span>
                    <span className="text-[#c4b5ef]">*</span>
                  </label>
                  <span className="text-[11px] text-slate-400">
                    {message.length} / 600 characters
                  </span>
                </div>
                <textarea
                  required
                  rows={4}
                  maxLength={600}
                  placeholder="Happy Birthday Rahul! Another year older, yet somehow absolutely no wiser. May this year bring you money, health, happiness, and most importantly... a personality. Love you bhai. Unfortunately."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full bg-[#050212]/90 border border-white/15 focus:border-purple-400 rounded-xl p-4 text-sm text-white focus:outline-none resize-none leading-relaxed transition-colors placeholder:text-slate-500 font-helvetica"
                />
              </div>

              {/* Step 5: Wished By */}
              <div className="space-y-3 pt-1">
                <label className="text-xs font-black uppercase tracking-wider text-slate-200 block">
                  5. Wished By / Sender Credit
                </label>

                <div className="flex items-center gap-2 mb-2">
                  <input
                    type="checkbox"
                    id="anon"
                    checked={isAnonymous}
                    onChange={(e) => setIsAnonymous(e.target.checked)}
                    className="w-4 h-4 rounded text-purple-600 bg-[#050212] border-white/20 focus:ring-purple-500 cursor-pointer"
                  />
                  <label htmlFor="anon" className="text-xs font-semibold text-slate-300 cursor-pointer select-none">
                    Keep my name anonymous (Displays as "A Secret Admirer")
                  </label>
                </div>

                {!isAnonymous && (
                  <input
                    type="text"
                    maxLength={50}
                    placeholder="Your Name (e.g. Vijay)"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    className="w-full bg-[#050212]/90 border border-white/15 focus:border-purple-400 rounded-xl px-4 py-3 text-sm text-white focus:outline-none transition-colors placeholder:text-slate-500"
                  />
                )}
              </div>

              {/* Pricing Summary & Solid CTA Button */}
              <div className="pt-4 border-t border-white/10 space-y-4">
                <div className="bg-[#050212]/80 rounded-2xl p-4 border border-white/10 flex items-center justify-between">
                  <div>
                    <span className="text-xs text-slate-400 block font-semibold">24-Hour Digital Billboard Takeover</span>
                    <span className="text-[11px] text-emerald-400 font-bold">100% Exclusive Date Reserved</span>
                  </div>
                  <div className="text-right">
                    <span className="text-2xl sm:text-3xl font-black text-white">
                      ₹75
                    </span>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={submitting || Boolean(slotInfo?.isSoldOut)}
                  className="w-full py-4 sm:py-4.5 px-4 sm:px-6 bg-white hover:bg-slate-100 active:scale-[0.99] text-gray-950 font-black text-sm sm:text-base md:text-lg rounded-2xl shadow-[0_12px_35px_rgba(0,0,0,0.75),0_0_30px_rgba(255,255,255,0.28)] hover:shadow-[0_16px_45px_rgba(0,0,0,0.85),0_0_45px_rgba(255,255,255,0.45)] transition-all flex items-center justify-center gap-2 sm:gap-2.5 disabled:opacity-50 disabled:cursor-not-allowed border border-white cursor-pointer min-h-[54px] whitespace-nowrap"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin text-gray-950 shrink-0" />
                      <span className="text-gray-950 whitespace-nowrap">Reserving Slot (10m Hold)...</span>
                    </>
                  ) : slotInfo?.isSoldOut ? (
                    <span className="whitespace-nowrap">Date Already Taken</span>
                  ) : (
                    <>
                      <span className="text-gray-950 whitespace-nowrap">PROCEED TO PAYMENT — ₹75</span>
                      <ArrowRight className="w-5 h-5 text-gray-950 shrink-0" />
                    </>
                  )}
                </button>

                <div className="flex items-center justify-center gap-2 text-[11px] text-slate-400 font-semibold">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Direct UPI payment • 10-minute slot hold • No extra gateway fees</span>
                </div>
              </div>
            </form>
          </div>

          {/* Right Column: Live Sticky Billboard Preview */}
          <div
            className={`lg:col-span-5 lg:sticky lg:top-28 space-y-4 ${
              activeTab === 'preview' ? 'block' : 'hidden lg:block'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-black uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
                <Eye className="w-4 h-4 text-[#c4b5ef]" />
                Real-Time Billboard Preview
              </span>
              <span className="text-[10px] text-[#c4b5ef] font-black uppercase tracking-wider">Updates live</span>
            </div>

            <LivePreviewCard
              recipientName={recipientName}
              heading={activeHeadingText}
              message={message}
              senderName={senderName}
              isAnonymous={isAnonymous}
              birthdayDate={birthdayDate}
            />

            <div className="bg-[#0a051d]/75 backdrop-blur-xl rounded-2xl p-4 border border-purple-500/25 text-xs text-slate-300 space-y-1.5 shadow-xl">
              <p className="font-bold text-white flex items-center gap-1.5">
                <Lock className="w-4 h-4 text-[#c4b5ef]" />
                1 Date = 1 Beta Only:
              </p>
              <p className="leading-relaxed text-[11px] text-slate-400">
                When your payment is verified, your Beta takes over the entire homepage billboard for that full calendar day.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function BookPage({
  searchParams,
}: {
  searchParams?: { date?: string; template?: string };
}) {
  return (
    <BookForm
      initialDate={searchParams?.date}
      initialTemplate={searchParams?.template}
    />
  );
}
