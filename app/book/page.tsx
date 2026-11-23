'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import {
  Calendar,
  Sparkles,
  Upload,
  X,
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
  Image as ImageIcon,
  HelpCircle,
} from 'lucide-react';
import { HEADING_TEMPLATES } from '@/lib/templates';
import LivePreviewCard from '@/components/LivePreviewCard';

function BookForm() {
  const router = useRouter();
  const searchParams = useSearchParams();

  // Form State
  const [recipientName, setRecipientName] = useState('');
  const [birthdayDate, setBirthdayDate] = useState(
    searchParams.get('date') || new Date().toISOString().split('T')[0]
  );
  const [headingTemplate, setHeadingTemplate] = useState(
    searchParams.get('template')
      ? HEADING_TEMPLATES.find((t) => t.id === searchParams.get('template'))?.label || HEADING_TEMPLATES[0].label
      : HEADING_TEMPLATES[0].label
  );
  const [customHeading, setCustomHeading] = useState('');
  const [message, setMessage] = useState('');
  const [senderName, setSenderName] = useState('');
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [photos, setPhotos] = useState<string[]>([]);

  // UI state
  const [isCustomTemplate, setIsCustomTemplate] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState<'form' | 'preview'>('form');

  // Slot availability state (1 Date = 1 Beta Only)
  const [slotInfo, setSlotInfo] = useState<{
    remainingSlots: number;
    maxSlots: number;
    isSoldOut: boolean;
    priceInr: number;
  } | null>(null);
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

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    if (photos.length + files.length > 4) {
      setError('You can upload a maximum of 4 photos.');
      return;
    }

    setUploading(true);
    setError('');

    try {
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        const formData = new FormData();
        formData.append('file', file);

        const res = await fetch('/api/upload', {
          method: 'POST',
          body: formData,
        });

        const data = await res.json();
        if (!res.ok) {
          throw new Error(data.error || 'Failed to upload image');
        }

        setPhotos((prev) => [...prev, data.url]);
      }
    } catch (err: any) {
      setError(err.message || 'Error uploading photo');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const removePhoto = (index: number) => {
    setPhotos((prev) => prev.filter((_, i) => i !== index));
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
          photos,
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
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Page Header */}
      <div className="max-w-2xl mb-8 space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-blue-500/20 text-blue-300 border border-blue-500/30">
          <Sparkles className="w-3.5 h-3.5 text-blue-400" />
          1 Date = 1 Exclusive Beta • ₹75
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
          Dedicate the Birthday Billboard
        </h1>
        <p className="text-sm text-slate-300 leading-relaxed">
          Put your friend on the front page of the internet for their birthday. Only 1 person takes over the entire website on that date.
        </p>
      </div>

      {/* Mobile Toggle between Form and Live Preview */}
      <div className="lg:hidden flex bg-[#0c1329] p-1 rounded-2xl mb-6 border border-slate-800">
        <button
          onClick={() => setActiveTab('form')}
          className={`flex-1 py-2.5 text-xs font-black rounded-xl transition-all ${
            activeTab === 'form' ? 'bg-blue-600 text-white' : 'text-slate-400'
          }`}
        >
          1. Fill Details
        </button>
        <button
          onClick={() => setActiveTab('preview')}
          className={`flex-1 py-2.5 text-xs font-black rounded-xl transition-all flex items-center justify-center gap-1.5 ${
            activeTab === 'preview' ? 'bg-blue-600 text-white' : 'text-slate-400'
          }`}
        >
          <Eye className="w-3.5 h-3.5" />
          2. Live Billboard Preview
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Form */}
        <div className={`lg:col-span-7 ${activeTab === 'form' ? 'block' : 'hidden lg:block'}`}>
          <form
            onSubmit={handleSubmit}
            className="bg-[#0b1329] border border-blue-900/40 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl"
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
                  <Calendar className="w-3.5 h-3.5 text-blue-400" />
                  <span>1. Select Birthday Date</span>
                  <span className="text-blue-400">*</span>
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
                  className="bg-[#060b1a] border border-slate-700 focus:border-blue-500 rounded-xl px-4 py-3 text-sm text-white focus:outline-none flex-1 transition-colors"
                />

                <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#060b1a] border border-slate-800 text-xs">
                  {checkingDate ? (
                    <span className="text-slate-400 flex items-center gap-1.5">
                      <Loader2 className="w-3.5 h-3.5 animate-spin text-blue-400" /> Checking slot...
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
                <User className="w-3.5 h-3.5 text-blue-400" />
                <span>2. Beta's Full Name or Nickname</span>
                <span className="text-blue-400">*</span>
              </label>
              <input
                type="text"
                required
                maxLength={60}
                placeholder="e.g. Rahul Patil"
                value={recipientName}
                onChange={(e) => setRecipientName(e.target.value)}
                className="w-full bg-[#060b1a] border border-slate-700 focus:border-blue-500 rounded-xl px-4 py-3 text-sm text-white focus:outline-none transition-colors placeholder:text-slate-500"
              />
            </div>

            {/* Step 3: Billboard Headline */}
            <div className="space-y-2">
              <label className="text-xs font-black uppercase tracking-wider text-slate-200 flex items-center gap-1.5">
                <Type className="w-3.5 h-3.5 text-blue-400" />
                <span>3. Billboard Heading</span>
                <span className="text-blue-400">*</span>
              </label>
              <select
                value={headingTemplate}
                onChange={(e) => handleTemplateChange(e.target.value)}
                className="w-full bg-[#060b1a] border border-slate-700 focus:border-blue-500 rounded-xl px-4 py-3 text-sm text-white focus:outline-none cursor-pointer transition-colors"
              >
                {HEADING_TEMPLATES.map((t) => (
                  <option key={t.id} value={t.label}>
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
                    className="w-full bg-[#060b1a] border border-blue-500/60 rounded-xl px-4 py-2.5 text-xs text-blue-200 focus:outline-none focus:border-blue-400"
                  />
                </div>
              )}
            </div>

            {/* Step 4: Birthday Message */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-black uppercase tracking-wider text-slate-200 flex items-center gap-1.5">
                  <MessageSquare className="w-3.5 h-3.5 text-blue-400" />
                  <span>4. Personal Message</span>
                  <span className="text-blue-400">*</span>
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
                className="w-full bg-[#060b1a] border border-slate-700 focus:border-blue-500 rounded-xl p-4 text-sm text-white focus:outline-none resize-none leading-relaxed transition-colors placeholder:text-slate-500"
              />
            </div>

            {/* Step 5: Optional Real Photo (NO STOCK / AI IMAGES) */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-black uppercase tracking-wider text-slate-200 flex items-center gap-1.5">
                  <ImageIcon className="w-3.5 h-3.5 text-blue-400" />
                  <span>5. Photos</span>
                  <span className="text-slate-400 text-[10px] uppercase font-bold">(Optional)</span>
                </label>
                <span className="text-[11px] text-slate-400">Up to 4 images</span>
              </div>
              <p className="text-[11px] text-slate-400">
                Upload real photos of your friend or leave blank to display our animated 3D birthday cake graphic.
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
                {photos.map((url, idx) => (
                  <div
                    key={idx}
                    className="relative aspect-square rounded-xl overflow-hidden border border-slate-700 bg-slate-900"
                  >
                    <img src={url} alt={`Upload ${idx + 1}`} className="w-full h-full object-cover" />
                    <button
                      type="button"
                      onClick={() => removePhoto(idx)}
                      className="absolute top-1.5 right-1.5 p-1 bg-black/80 hover:bg-rose-600 rounded-lg text-white transition-colors"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}

                {photos.length < 4 && (
                  <label className="relative aspect-square rounded-xl border-2 border-dashed border-slate-700 hover:border-blue-400 bg-[#060b1a] flex flex-col items-center justify-center cursor-pointer transition-colors p-3 text-center group">
                    {uploading ? (
                      <Loader2 className="w-5 h-5 text-blue-400 animate-spin" />
                    ) : (
                      <>
                        <Upload className="w-5 h-5 text-slate-400 group-hover:text-blue-400 mb-1 transition-colors" />
                        <span className="text-[11px] font-bold text-slate-300">
                          Add Photo
                        </span>
                        <span className="text-[9px] text-slate-500">Optional</span>
                      </>
                    )}
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      disabled={uploading}
                      onChange={handleFileUpload}
                      className="hidden"
                    />
                  </label>
                )}
              </div>
            </div>

            {/* Step 6: Wished By */}
            <div className="space-y-3 pt-1">
              <label className="text-xs font-black uppercase tracking-wider text-slate-200 block">
                6. Wished By / Sender Credit
              </label>

              <div className="flex items-center gap-2 mb-2">
                <input
                  type="checkbox"
                  id="anon"
                  checked={isAnonymous}
                  onChange={(e) => setIsAnonymous(e.target.checked)}
                  className="w-4 h-4 rounded text-blue-600 bg-slate-900 border-slate-700 cursor-pointer"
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
                  className="w-full bg-[#060b1a] border border-slate-700 focus:border-blue-500 rounded-xl px-4 py-3 text-sm text-white focus:outline-none transition-colors placeholder:text-slate-500"
                />
              )}
            </div>

            {/* Pricing Summary & Solid CTA Button (No Gradients!) */}
            <div className="pt-4 border-t border-slate-800 space-y-4">
              <div className="bg-[#060b1a] rounded-2xl p-4 border border-slate-800 flex items-center justify-between">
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
                className="w-full py-4 px-6 bg-blue-600 hover:bg-blue-500 active:bg-blue-700 text-white font-black text-base sm:text-lg rounded-2xl shadow-xl transition-all flex items-center justify-center gap-2.5 disabled:opacity-50 disabled:cursor-not-allowed border border-blue-400/40"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Reserving Exclusive Slot (10-Min Hold)...
                  </>
                ) : slotInfo?.isSoldOut ? (
                  'Date Already Taken by Another Beta'
                ) : (
                  <>
                    <span>PROCEED TO PAYMENT — ₹75</span>
                    <ArrowRight className="w-5 h-5" />
                  </>
                )}
              </button>

              <div className="flex items-center justify-center gap-2 text-[11px] text-slate-400 font-semibold">
                <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />
                <span>Direct UPI payment • 10-minute slot hold • No extra gateway fees</span>
              </div>
            </div>
          </form>
        </div>

        {/* Right Column: Live Sticky Billboard Preview */}
        <div
          className={`lg:col-span-5 lg:sticky lg:top-24 space-y-4 ${
            activeTab === 'preview' ? 'block' : 'hidden lg:block'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-black uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
              <Eye className="w-4 h-4 text-blue-400" />
              Real-Time Billboard Preview
            </span>
            <span className="text-[10px] text-blue-400 font-black uppercase tracking-wider">Updates live</span>
          </div>

          <LivePreviewCard
            recipientName={recipientName}
            heading={activeHeadingText}
            message={message}
            senderName={senderName}
            isAnonymous={isAnonymous}
            photos={photos}
            birthdayDate={birthdayDate}
          />

          <div className="bg-[#091124] rounded-2xl p-4 border border-blue-900/40 text-xs text-slate-300 space-y-1.5">
            <p className="font-bold text-white flex items-center gap-1.5">
              <Lock className="w-4 h-4 text-blue-400" />
              1 Date = 1 Beta Only:
            </p>
            <p className="leading-relaxed text-[11px] text-slate-400">
              When your payment is verified, your Beta takes over the entire homepage billboard for that full calendar day.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function BookPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-[70vh] flex flex-col items-center justify-center p-6 text-center">
          <Loader2 className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mb-4" />
          <p className="text-sm text-slate-400">Loading booking studio...</p>
        </div>
      }
    >
      <BookForm />
    </Suspense>
  );
}
