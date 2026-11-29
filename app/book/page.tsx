'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Calendar,
  Sparkles,
  AlertCircle,
  Eye,
  ArrowRight,
  Loader2,
  User,
  Type,
  MessageSquare,
  Mail,
  ShieldCheck,
} from 'lucide-react';
import { HEADING_TEMPLATES } from '@/lib/templates';
import LivePreviewCard from '@/components/LivePreviewCard';
import DateAvailabilityPicker from '@/components/DateAvailabilityPicker';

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
  const [birthdayDate, setBirthdayDate] = useState(initialDate || '');
  const [customerEmail, setCustomerEmail] = useState('');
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

  const handleTemplateChange = (val: string) => {
    setHeadingTemplate(val);
    setIsCustomTemplate(val.includes('Custom') || val.includes('Write your own'));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!birthdayDate) {
      setError('Please select a birthday date (Tomorrow or the Day After Tomorrow).');
      return;
    }

    if (!recipientName.trim() || recipientName.trim().length < 2) {
      setError('Please enter your recipient’s name (at least 2 characters).');
      return;
    }

    if (recipientName.trim().length > 70) {
      setError('Recipient’s name cannot exceed 70 characters.');
      return;
    }

    if (!customerEmail.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customerEmail.trim())) {
      setError('Please enter a valid email address for booking updates and confirmation.');
      return;
    }

    if (!message.trim() || message.trim().length < 10) {
      setError('Please write a dedication message with at least 10 characters.');
      return;
    }

    if (message.trim().length > 400) {
      setError('Dedication message exceeds the maximum limit of 400 characters.');
      return;
    }

    if (!isAnonymous && !senderName.trim()) {
      setError('Please enter your name, or check "Keep my name anonymous".');
      return;
    }

    setSubmitting(true);

    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          recipientName: recipientName.trim(),
          birthdayDate,
          customerEmail: customerEmail.trim().toLowerCase(),
          headingTemplate: isCustomTemplate ? 'Custom Title' : headingTemplate,
          customHeading: isCustomTemplate ? customHeading : null,
          message: message.trim(),
          senderName: isAnonymous ? null : senderName.trim(),
          isAnonymous: Boolean(isAnonymous),
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Failed to create reservation.');
      }

      router.push(data.redirectUrl);
    } catch (err: any) {
      setError(err.message || 'Error creating reservation.');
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
            Birthday Billboard Dedication • ₹75
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            Dedicate the Birthday Billboard
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-xl">
            Celebrate your friend with the official billboard takeover. Only 1 person takes over the entire website on that calendar date.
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

              {/* Step 1: Date Selection */}
              <div className="space-y-2">
                <DateAvailabilityPicker
                  isInlineForm={true}
                  selectedDate={birthdayDate}
                  onDateSelected={(d) => setBirthdayDate(d)}
                />
              </div>

              {/* Step 2: Recipient Name */}
              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-wider text-slate-200 flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-[#c4b5ef]" />
                  <span>Recipient's Name or Nickname</span>
                  <span className="text-[#c4b5ef]">*</span>
                </label>
                <input
                  type="text"
                  required
                  maxLength={70}
                  placeholder="e.g. Rahul Patil"
                  value={recipientName}
                  onChange={(e) => setRecipientName(e.target.value)}
                  className="w-full bg-[#050212]/90 border border-white/15 focus:border-purple-400 rounded-xl px-4 py-3 text-sm text-white focus:outline-none transition-colors placeholder:text-slate-500"
                />
              </div>

              {/* Step 3: Customer Email (Required for updates) */}
              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-wider text-slate-200 flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-[#c4b5ef]" />
                  <span>Your Email Address</span>
                  <span className="text-[#c4b5ef]">*</span>
                </label>
                <input
                  type="email"
                  required
                  placeholder="name@example.com"
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  className="w-full bg-[#050212]/90 border border-white/15 focus:border-purple-400 rounded-xl px-4 py-3 text-sm text-white focus:outline-none transition-colors placeholder:text-slate-500"
                />
                <span className="text-[11px] text-slate-400 block">
                  Required for booking updates, payment instructions, and verification confirmation.
                </span>
              </div>

              {/* Step 4: Billboard Heading */}
              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-wider text-slate-200 flex items-center gap-1.5">
                  <Type className="w-3.5 h-3.5 text-[#c4b5ef]" />
                  <span>Billboard Heading</span>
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

              {/* Step 5: Birthday Dedication Message */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-black uppercase tracking-wider text-slate-200 flex items-center gap-1.5">
                    <MessageSquare className="w-3.5 h-3.5 text-[#c4b5ef]" />
                    <span>Dedication Message</span>
                    <span className="text-[#c4b5ef]">*</span>
                  </label>
                  <span className="text-[11px] text-slate-400">
                    {message.length} / 400 characters
                  </span>
                </div>
                <textarea
                  required
                  rows={4}
                  maxLength={400}
                  placeholder="Happy Birthday Rahul! Another year older, yet somehow absolutely no wiser. May this year bring you money, health, happiness, and most importantly... a personality. Love you bhai. Unfortunately. 😂"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full bg-[#050212]/90 border border-white/15 focus:border-purple-400 rounded-xl p-4 text-sm text-white focus:outline-none resize-none leading-relaxed transition-colors placeholder:text-slate-500 font-helvetica"
                />
              </div>

              {/* Step 6: Sender Credit */}
              <div className="space-y-3 pt-1">
                <label className="text-xs font-black uppercase tracking-wider text-slate-200 block">
                  Sender Credit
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

              {/* Pricing & Proceed to Payment Button */}
              <div className="pt-4 border-t border-white/10 space-y-4">
                <div className="bg-[#050212]/80 rounded-2xl p-4 border border-white/10 flex items-center justify-between">
                  <div>
                    <span className="text-xs text-slate-400 block font-semibold">24-Hour Digital Billboard Takeover</span>
                    <span className="text-[11px] text-emerald-400 font-bold">100% Exclusive Single Day Takeover</span>
                  </div>
                  <div className="text-right">
                    <span className="text-2xl sm:text-3xl font-black text-white">
                      ₹75
                    </span>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-4 sm:py-4.5 px-4 sm:px-6 bg-white hover:bg-slate-100 active:scale-[0.99] text-gray-950 font-black text-sm sm:text-base md:text-lg rounded-2xl shadow-[0_12px_35px_rgba(0,0,0,0.75),0_0_30px_rgba(255,255,255,0.28)] hover:shadow-[0_16px_45px_rgba(0,0,0,0.85),0_0_45px_rgba(255,255,255,0.45)] transition-all flex items-center justify-center gap-2 sm:gap-2.5 disabled:opacity-50 disabled:cursor-not-allowed border border-white cursor-pointer min-h-[54px] whitespace-nowrap"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin text-gray-950 shrink-0" />
                      <span className="text-gray-950 whitespace-nowrap">Reserving Date (10m Hold)...</span>
                    </>
                  ) : (
                    <>
                      <span className="text-gray-950 whitespace-nowrap">PROCEED TO PAYMENT — ₹75</span>
                      <ArrowRight className="w-5 h-5 text-gray-950 shrink-0" />
                    </>
                  )}
                </button>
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
