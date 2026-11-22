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
  Crown,
  Heart,
  Eye,
  ArrowRight,
  Shield,
  Loader2,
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

  // UI / Status state
  const [isCustomTemplate, setIsCustomTemplate] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState<'form' | 'preview'>('form');

  // Slot availability state
  const [slotInfo, setSlotInfo] = useState<{
    remainingSlots: number;
    maxSlots: number;
    isSoldOut: boolean;
    priceInr: number;
  } | null>(null);
  const [checkingDate, setCheckingDate] = useState(false);

  // Check date availability whenever birthdayDate changes
  useEffect(() => {
    if (!birthdayDate) return;

    let isMounted = true;
    setCheckingDate(true);

    fetch(`/api/bookings?date=${birthdayDate}`)
      .then((res) => res.json())
      .then((data) => {
        if (isMounted) {
          setSlotInfo({
            remainingSlots: data.remainingSlots ?? 5,
            maxSlots: data.maxSlots ?? 5,
            isSoldOut: Boolean(data.isSoldOut),
            priceInr: data.priceInr ?? 99,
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

  // Handle template selection
  const handleTemplateChange = (val: string) => {
    setHeadingTemplate(val);
    setIsCustomTemplate(val.includes('Custom') || val.includes('Write your own'));
  };

  // Photo upload handler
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
      // Reset input
      e.target.value = '';
    }
  };

  const removePhoto = (index: number) => {
    setPhotos((prev) => prev.filter((_, i) => i !== index));
  };

  // Submit Handler
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!recipientName.trim()) {
      setError('Please enter the recipient’s name.');
      return;
    }

    if (!birthdayDate) {
      setError('Please select a birthday date.');
      return;
    }

    if (slotInfo?.isSoldOut) {
      setError('All billboard spots for this date are sold out. Please select another date.');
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
          headingTemplate: isCustomTemplate ? 'Custom Roast' : headingTemplate,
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

      // Redirect immediately to payment checkout
      router.push(data.redirectUrl);
    } catch (err: any) {
      setError(err.message || 'Error creating booking');
      setSubmitting(false);
    }
  };

  const activeHeadingText = isCustomTemplate
    ? customHeading || 'Custom Roast'
    : headingTemplate;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-14">
      {/* Page Title */}
      <div className="max-w-2xl mb-8">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-pink-500/10 text-pink-400 border border-pink-500/20 mb-2">
          <Sparkles className="w-3.5 h-3.5" />
          Billboard Studio
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
          Dedicate a Billboard for Your Beta
        </h1>
        <p className="text-sm text-gray-400 mt-1 leading-relaxed">
          Put your favourite friend in the public billboard spotlight with an affectionate title, sweet or funny message, and photos.
        </p>
      </div>

      {/* Mobile Toggle between Edit Form and Live Preview */}
      <div className="lg:hidden flex bg-gray-900 p-1 rounded-xl mb-6 border border-gray-800">
        <button
          onClick={() => setActiveTab('form')}
          className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${
            activeTab === 'form'
              ? 'bg-amber-400 text-gray-950 shadow'
              : 'text-gray-400 hover:text-white'
          }`}
        >
          1. Edit Dedication
        </button>
        <button
          onClick={() => setActiveTab('preview')}
          className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all flex items-center justify-center gap-1 ${
            activeTab === 'preview'
              ? 'bg-amber-400 text-gray-950 shadow'
              : 'text-gray-400 hover:text-white'
          }`}
        >
          <Eye className="w-3.5 h-3.5" />
          2. Live Preview
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Form */}
        <div className={`lg:col-span-7 ${activeTab === 'form' ? 'block' : 'hidden lg:block'}`}>
          <form
            onSubmit={handleSubmit}
            className="bg-[#121522] border border-gray-800 rounded-3xl p-6 sm:p-8 card-shadow space-y-6"
          >
            {error && (
              <div className="p-4 rounded-2xl bg-rose-950/60 border border-rose-800 text-rose-300 text-xs flex items-center gap-2.5">
                <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
                <span>{error}</span>
              </div>
            )}

            {/* Date Selection & Live Slot Indicator */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-gray-300 block">
                1. Birthday Date <span className="text-rose-400">*</span>
              </label>
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="date"
                  required
                  value={birthdayDate}
                  min={new Date().toISOString().split('T')[0]}
                  onChange={(e) => setBirthdayDate(e.target.value)}
                  className="bg-gray-900 border border-gray-700 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-amber-400 flex-1"
                />

                {/* Capacity badge */}
                <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gray-900/90 border border-gray-800 text-xs">
                  {checkingDate ? (
                    <span className="text-gray-400 flex items-center gap-1">
                      <Loader2 className="w-3.5 h-3.5 animate-spin" /> Checking availability...
                    </span>
                  ) : slotInfo?.isSoldOut ? (
                    <span className="text-rose-400 font-bold flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" /> SOLD OUT for this date
                    </span>
                  ) : (
                    <span className="text-emerald-400 font-bold flex items-center gap-1">
                      <CheckCircle className="w-3.5 h-3.5" />
                      {slotInfo?.remainingSlots} of {slotInfo?.maxSlots} slots left
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Recipient Name */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-gray-300 block">
                2. Your Beta's Name / Nickname <span className="text-pink-400">*</span>
              </label>
              <input
                type="text"
                required
                maxLength={60}
                placeholder="e.g. Jatin Abrol"
                value={recipientName}
                onChange={(e) => setRecipientName(e.target.value)}
                className="w-full bg-gray-900 border border-gray-700 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-pink-400"
              />
            </div>

            {/* Heading Templates */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-gray-300 block">
                3. Billboard Headline <span className="text-pink-400">*</span>
              </label>
              <select
                value={headingTemplate}
                onChange={(e) => handleTemplateChange(e.target.value)}
                className="w-full bg-gray-900 border border-gray-700 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-pink-400 cursor-pointer"
              >
                {HEADING_TEMPLATES.map((t) => (
                  <option key={t.id} value={t.label}>
                    {t.badge} — {t.label}
                  </option>
                ))}
              </select>

              {/* Custom Heading input if custom selected */}
              {isCustomTemplate && (
                <div className="pt-2">
                  <input
                    type="text"
                    maxLength={80}
                    placeholder="e.g. Today is the birthday of my beta"
                    value={customHeading}
                    onChange={(e) => setCustomHeading(e.target.value)}
                    className="w-full bg-gray-900 border border-pink-500/50 rounded-xl px-4 py-2.5 text-xs text-pink-200 focus:outline-none focus:border-pink-400"
                  />
                </div>
              )}
            </div>

            {/* Personalized Message */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold uppercase tracking-wider text-gray-300">
                  4. Birthday Message <span className="text-pink-400">*</span>
                </label>
                <span className="text-[11px] text-gray-400">
                  {message.length} / 600 characters
                </span>
              </div>
              <textarea
                required
                rows={4}
                maxLength={600}
                placeholder="Happy Birthday Jatin bhai ❤️ Another year older, yet somehow absolutely no wiser. May this year bring you money, health, happiness, and most importantly... a personality. Love you bhai. Unfortunately. 😂"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full bg-gray-900 border border-gray-700 rounded-xl p-4 text-sm text-white focus:outline-none focus:border-pink-400 resize-none leading-relaxed"
              />
            </div>

            {/* Photo Uploads */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-gray-300 block">
                5. Photos (Up to 4)
              </label>
              <p className="text-[11px] text-gray-400">
                Upload their funniest, best, or most embarrassing photos (JPEG, PNG, max 5MB each).
              </p>

              {/* Photos Grid & Add Button */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                {photos.map((url, idx) => (
                  <div
                    key={idx}
                    className="relative aspect-square rounded-xl overflow-hidden border border-gray-700 bg-gray-900 group"
                  >
                    <img src={url} alt={`Upload ${idx + 1}`} className="w-full h-full object-cover" />
                    <button
                      type="button"
                      onClick={() => removePhoto(idx)}
                      className="absolute top-1.5 right-1.5 p-1 bg-black/80 hover:bg-rose-600 rounded-lg text-white transition-colors"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                    {idx === 0 && (
                      <span className="absolute bottom-1 left-1 px-1.5 py-0.5 rounded bg-amber-500 text-[9px] font-black text-gray-950">
                        Primary
                      </span>
                    )}
                  </div>
                ))}

                {photos.length < 4 && (
                  <label className="relative aspect-square rounded-xl border-2 border-dashed border-gray-700 hover:border-amber-400 bg-gray-900/60 hover:bg-gray-900 flex flex-col items-center justify-center cursor-pointer transition-colors p-2 text-center">
                    {uploading ? (
                      <Loader2 className="w-5 h-5 text-amber-400 animate-spin" />
                    ) : (
                      <>
                        <Upload className="w-5 h-5 text-gray-400 mb-1" />
                        <span className="text-[11px] font-semibold text-gray-300">
                          Add Photo
                        </span>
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

            {/* Sender Name & Anonymous Option */}
            <div className="space-y-3 pt-2">
              <label className="text-xs font-bold uppercase tracking-wider text-gray-300 block">
                6. Dedicated By
              </label>

              <div className="flex items-center gap-2 mb-2">
                <input
                  type="checkbox"
                  id="anon"
                  checked={isAnonymous}
                  onChange={(e) => setIsAnonymous(e.target.checked)}
                  className="w-4 h-4 rounded text-amber-500 focus:ring-0 bg-gray-900 border-gray-700 cursor-pointer"
                />
                <label htmlFor="anon" className="text-xs font-medium text-gray-300 cursor-pointer">
                  Keep my identity anonymous (Displays as "A Secret Admirer")
                </label>
              </div>

              {!isAnonymous && (
                <input
                  type="text"
                  maxLength={50}
                  placeholder="Your Name (e.g. Harsh)"
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  className="w-full bg-gray-900 border border-gray-700 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-pink-400"
                />
              )}
            </div>

            {/* Pricing & Proceed CTA */}
            <div className="pt-4 border-t border-gray-800 space-y-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-400">Billboard Dedication Fee:</span>
                <span className="text-2xl font-black name-gradient">
                  ₹{slotInfo?.priceInr || 99}
                </span>
              </div>

              <button
                type="submit"
                disabled={submitting || Boolean(slotInfo?.isSoldOut)}
                className="w-full py-4 bg-gradient-to-r from-amber-400 via-pink-500 to-purple-600 text-gray-950 font-black text-base rounded-2xl shadow-xl shadow-pink-500/25 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Reserving Your Billboard Slot (10-Min Hold)...
                  </>
                ) : slotInfo?.isSoldOut ? (
                  'Sold Out For Selected Date'
                ) : (
                  <>
                    BOOK THIS BILLBOARD (₹{slotInfo?.priceInr || 99})
                    <ArrowRight className="w-5 h-5" />
                  </>
                )}
              </button>

              <div className="flex items-center justify-center gap-2 text-[11px] text-gray-400">
                <Shield className="w-3.5 h-3.5 text-emerald-400" />
                <span>Starts a 10-minute slot reservation hold. Direct UPI QR scan.</span>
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
            <span className="text-xs font-bold uppercase tracking-wider text-gray-400 flex items-center gap-1.5">
              <Eye className="w-4 h-4 text-amber-400" />
              Real-Time Billboard Preview
            </span>
            <span className="text-[10px] text-emerald-400 font-semibold">Updates Live</span>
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

          <div className="bg-gray-900/60 rounded-2xl p-4 border border-gray-800 text-xs text-gray-400 space-y-1.5">
            <p className="font-semibold text-gray-300 flex items-center gap-1.5">
              <Crown className="w-4 h-4 text-amber-400" />
              How rankings work:
            </p>
            <p className="leading-relaxed text-[11px]">
              • Dedications are ranked on a first-come, first-served basis.
              <br />• <strong>Slot #1</strong> gets the top Golden Crown Billboard spotlight on the homepage.
              <br />• <strong>Slots #2–#5</strong> appear in the featured carousel.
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
          <Loader2 className="w-10 h-10 border-4 border-amber-400 border-t-transparent rounded-full animate-spin mb-4" />
          <p className="text-sm text-gray-400">Loading dedication studio...</p>
        </div>
      }
    >
      <BookForm />
    </Suspense>
  );
}
