'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import {
  Clock,
  QrCode,
  ShieldCheck,
  Upload,
  CheckCircle2,
  AlertTriangle,
  Copy,
  Check,
  Smartphone,
  ExternalLink,
  ChevronRight,
  Loader2,
  Calendar,
  Sparkles,
} from 'lucide-react';

export default function CheckoutPage() {
  const params = useParams();
  const code = params.code as string;
  const router = useRouter();

  const [booking, setBooking] = useState<any>(null);
  const [paymentInfo, setPaymentInfo] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Payment form states
  const [utr, setUtr] = useState('');
  const [screenshotUrl, setScreenshotUrl] = useState('');
  const [uploadingScreenshot, setUploadingScreenshot] = useState(false);
  const [submittingPayment, setSubmittingPayment] = useState(false);
  const [copiedVpa, setCopiedVpa] = useState(false);

  // Timer state
  const [timeLeft, setTimeLeft] = useState<number | null>(null);

  // Fetch booking details
  const fetchBooking = async () => {
    try {
      const res = await fetch(`/api/bookings/${code}`);
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Failed to load booking');
      }

      setBooking(data.booking);
      setPaymentInfo(data.paymentInfo);

      // Calculate time left if still pending
      if (data.booking.status === 'PENDING_PAYMENT' && data.booking.reservationExpiresAt) {
        const expiry = new Date(data.booking.reservationExpiresAt).getTime();
        const diff = Math.max(0, Math.floor((expiry - Date.now()) / 1000));
        setTimeLeft(diff);
      }
    } catch (err: any) {
      setError(err.message || 'Error loading booking');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (code) {
      fetchBooking();
    }
  }, [code]);

  // Countdown timer effect
  useEffect(() => {
    if (timeLeft === null || timeLeft <= 0) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev === null || prev <= 1) {
          clearInterval(timer);
          fetchBooking(); // Refresh to expired state
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft]);

  const handleCopyVpa = () => {
    if (paymentInfo?.upiVpa) {
      navigator.clipboard.writeText(paymentInfo.upiVpa);
      setCopiedVpa(true);
      setTimeout(() => setCopiedVpa(false), 2500);
    }
  };

  const handleScreenshotUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingScreenshot(true);
    setError('');

    try {
      const formData = new FormData();
      formData.append('file', file);

      const res = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to upload screenshot');
      }

      setScreenshotUrl(data.url);
    } catch (err: any) {
      setError(err.message || 'Error uploading screenshot');
    } finally {
      setUploadingScreenshot(false);
    }
  };

  const handleSubmitPayment = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const cleanUtr = utr.trim();
    if (!cleanUtr || cleanUtr.length < 8) {
      setError('Please enter a valid 12-digit UPI Transaction Reference (UTR) number.');
      return;
    }

    setSubmittingPayment(true);

    try {
      const res = await fetch(`/api/bookings/${code}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          utr: cleanUtr,
          screenshotUrl,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Failed to submit payment details');
      }

      // Refresh booking state
      await fetchBooking();
    } catch (err: any) {
      setError(err.message || 'Error submitting payment');
    } finally {
      setSubmittingPayment(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center p-6">
        <Loader2 className="w-10 h-10 border-4 border-amber-400 border-t-transparent rounded-full animate-spin mb-4" />
        <p className="text-sm text-gray-400">Loading reservation details...</p>
      </div>
    );
  }

  if (error && !booking) {
    return (
      <div className="max-w-md mx-auto my-20 p-8 bg-gray-900 border border-gray-800 rounded-3xl text-center space-y-4">
        <AlertTriangle className="w-12 h-12 text-rose-500 mx-auto" />
        <h2 className="text-xl font-bold text-white">Booking Not Found</h2>
        <p className="text-xs text-gray-400">{error}</p>
        <Link
          href="/book"
          className="inline-block px-5 py-2.5 bg-amber-500 text-gray-950 font-bold rounded-xl text-xs"
        >
          Create New Booking
        </Link>
      </div>
    );
  }

  // Format time mm:ss
  const formatTimer = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const isExpired = booking.status === 'EXPIRED' || (timeLeft !== null && timeLeft <= 0);
  const isSubmitted = booking.status === 'PENDING_APPROVAL' || booking.paymentStatus === 'SUBMITTED';
  const isApproved = booking.status === 'APPROVED';

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-14">
      {/* 1. STATE: RESERVATION EXPIRED */}
      {isExpired && (
        <div className="bg-[#15121b] border-2 border-rose-500/50 rounded-3xl p-8 sm:p-12 text-center card-shadow space-y-5">
          <div className="w-16 h-16 rounded-2xl bg-rose-500/10 text-rose-400 flex items-center justify-center mx-auto border border-rose-500/30">
            <Clock className="w-8 h-8" />
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-white">
            10-Minute Reservation Expired
          </h2>
          <p className="text-sm text-gray-400 max-w-lg mx-auto leading-relaxed">
            The 10-minute hold for booking <strong className="text-white">{booking.bookingCode}</strong> on {booking.birthdayDate} has expired and the reserved billboard slot has been released for other users.
          </p>
          <div className="pt-2">
            <Link
              href="/book"
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-gradient-to-r from-amber-400 to-rose-400 text-gray-950 font-black rounded-xl text-sm shadow hover:scale-105 transition-all"
            >
              Re-book Your Dedication Now
            </Link>
          </div>
        </div>
      )}

      {/* 2. STATE: PAYMENT SUBMITTED / PENDING VERIFICATION */}
      {!isExpired && isSubmitted && (
        <div className="bg-[#121624] border-2 border-amber-500/50 rounded-3xl p-8 sm:p-12 text-center card-shadow space-y-6">
          <div className="w-16 h-16 rounded-2xl bg-amber-500/10 text-amber-400 flex items-center justify-center mx-auto border border-amber-500/30 animate-pulse">
            <Clock className="w-8 h-8" />
          </div>

          <div className="space-y-2">
            <span className="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-amber-500/20 text-amber-300">
              Payment & Content Review In Progress
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-white">
              We Received Your Payment Details!
            </h2>
            <p className="text-sm text-gray-300 max-w-lg mx-auto leading-relaxed">
              Booking ID: <strong className="text-amber-400">{booking.bookingCode}</strong>
              <br />
              UTR: <strong className="text-white">{booking.paymentUtr}</strong>
            </p>
          </div>

          <div className="max-w-md mx-auto bg-gray-900/80 rounded-2xl p-5 border border-gray-800 text-left text-xs space-y-3">
            <h4 className="font-bold text-gray-200">What happens next?</h4>
            <div className="space-y-2 text-gray-400">
              <div className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>Our team verifies the ₹{booking.amount} credit in our banking app.</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>Content moderation team approves the message and photos.</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>On {booking.birthdayDate}, your dedication goes live on the Billboard!</span>
              </div>
            </div>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/"
              className="px-6 py-3 bg-gray-800 hover:bg-gray-700 text-white font-bold rounded-xl text-xs transition-colors"
            >
              Back to Homepage
            </Link>
            <button
              onClick={fetchBooking}
              className="px-6 py-3 bg-amber-500 hover:bg-amber-400 text-gray-950 font-bold rounded-xl text-xs transition-colors"
            >
              Refresh Status
            </button>
          </div>
        </div>
      )}

      {/* 3. STATE: APPROVED & LIVE */}
      {!isExpired && isApproved && (
        <div className="bg-[#101c18] border-2 border-emerald-500/50 rounded-3xl p-8 sm:p-12 text-center card-shadow space-y-6">
          <div className="w-16 h-16 rounded-2xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center mx-auto border border-emerald-500/30">
            <CheckCircle2 className="w-8 h-8" />
          </div>

          <div className="space-y-2">
            <span className="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-emerald-500/20 text-emerald-300">
              Verified & Approved
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-white">
              Your Billboard Dedication is Live!
            </h2>
            <p className="text-sm text-gray-300 max-w-lg mx-auto">
              Dedication for <strong className="text-white">{booking.recipientName}</strong> is published and assigned Billboard Rank #{booking.ranking || 1}!
            </p>
          </div>

          <div className="pt-4">
            <Link
              href={`/d/${booking.slug}`}
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-emerald-400 to-teal-400 text-gray-950 font-black rounded-2xl text-sm shadow-lg hover:scale-105 transition-all"
            >
              View Dedicated Billboard Page
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      )}

      {/* 4. STATE: ACTIVE RESERVATION PENDING PAYMENT */}
      {!isExpired && !isSubmitted && !isApproved && (
        <div className="space-y-8">
          {/* Top Status & 10-Minute Lock Bar */}
          <div className="bg-gradient-to-r from-amber-500/20 via-rose-500/20 to-purple-500/20 border border-amber-500/40 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-400 text-gray-950 flex items-center justify-center font-black">
                <Clock className="w-5 h-5 animate-pulse" />
              </div>
              <div>
                <div className="text-xs font-bold uppercase text-amber-400 tracking-wider">
                  Slot Reserved (10-Minute Hold)
                </div>
                <div className="text-sm font-extrabold text-white">
                  Booking #{booking.bookingCode} for {booking.recipientName}
                </div>
              </div>
            </div>

            {/* Live countdown */}
            {timeLeft !== null && (
              <div className="flex items-center gap-2 bg-gray-950/80 px-4 py-2 rounded-xl border border-amber-500/30">
                <span className="text-xs text-gray-400 font-medium">Time Remaining:</span>
                <span
                  className={`text-lg font-black font-mono ${
                    timeLeft < 180 ? 'text-rose-400 animate-pulse' : 'text-amber-400'
                  }`}
                >
                  {formatTimer(timeLeft)}
                </span>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            {/* Left: Dynamic QR Code & UPI Intent */}
            <div className="md:col-span-6 bg-[#121522] border border-gray-800 rounded-3xl p-6 sm:p-8 card-shadow space-y-6 text-center">
              <div>
                <span className="inline-block px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-rose-500/10 text-rose-400 mb-2">
                  Direct Bank UPI Payment
                </span>
                <h3 className="text-xl font-black text-white">Scan & Pay ₹{booking.amount}</h3>
                <p className="text-xs text-gray-400 mt-1">
                  0% transaction fees • Instant bank-to-bank transfer
                </p>
              </div>

              {/* Dynamic QR Code Card */}
              <div className="relative inline-block p-4 bg-white rounded-2xl shadow-xl">
                {paymentInfo?.upiQrCodeUrl ? (
                  <img
                    src={paymentInfo.upiQrCodeUrl}
                    alt="UPI Payment QR Code"
                    className="w-56 h-56 mx-auto object-contain"
                  />
                ) : (
                  <div className="w-56 h-56 bg-gray-200 animate-pulse flex items-center justify-center text-gray-500 text-xs">
                    Generating QR...
                  </div>
                )}
                <div className="mt-2 text-[11px] font-bold text-gray-700">
                  Scan with GPay, PhonePe, Paytm, BHIM
                </div>
              </div>

              {/* Mobile "Pay via UPI App" button */}
              {paymentInfo?.upiIntentUri && (
                <div className="space-y-2">
                  <a
                    href={paymentInfo.upiIntentUri}
                    className="w-full flex items-center justify-center gap-2 py-3.5 px-4 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-gray-950 font-black rounded-xl text-sm shadow-md transition-all sm:hidden"
                  >
                    <Smartphone className="w-4 h-4" />
                    Tap to Pay via UPI App (₹{booking.amount})
                  </a>
                  <p className="text-[10px] text-gray-400 sm:hidden">
                    Opens your UPI app with pre-filled amount and booking code.
                  </p>
                </div>
              )}

              {/* UPI ID copy block */}
              <div className="bg-gray-900 rounded-xl p-3 border border-gray-800 text-left">
                <div className="text-[10px] text-gray-400 uppercase font-semibold mb-1">
                  Or Pay Directly to UPI ID:
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold text-amber-300">
                    {paymentInfo?.upiVpa}
                  </span>
                  <button
                    onClick={handleCopyVpa}
                    className="px-2.5 py-1 bg-gray-800 hover:bg-gray-700 text-[11px] font-semibold text-white rounded-lg flex items-center gap-1 transition-colors"
                  >
                    {copiedVpa ? (
                      <>
                        <Check className="w-3 h-3 text-emerald-400" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        Copy
                      </>
                    )}
                  </button>
                </div>
                <div className="text-[10px] text-gray-400 mt-1">
                  Payee: {paymentInfo?.payeeName}
                </div>
              </div>
            </div>

            {/* Right: Enter 12-Digit UTR Form */}
            <div className="md:col-span-6 bg-[#121522] border border-gray-800 rounded-3xl p-6 sm:p-8 card-shadow space-y-6">
              <div>
                <span className="inline-block px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-amber-500/10 text-amber-400 mb-2">
                  Final Step
                </span>
                <h3 className="text-xl font-black text-white">Enter Transaction UTR</h3>
                <p className="text-xs text-gray-400 mt-1 leading-relaxed">
                  After completing the UPI payment of ₹{booking.amount}, copy the 12-digit UTR / UPI Ref ID from your payment receipt and enter it below.
                </p>
              </div>

              {error && (
                <div className="p-3.5 rounded-xl bg-rose-950/60 border border-rose-800 text-rose-300 text-xs flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 shrink-0 text-rose-400" />
                  <span>{error}</span>
                </div>
              )}

              <form onSubmit={handleSubmitPayment} className="space-y-4">
                {/* 12-Digit UTR input */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold uppercase tracking-wider text-gray-300 block">
                    12-Digit UTR / Transaction ID <span className="text-rose-400">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={25}
                    placeholder="e.g. 439201928374"
                    value={utr}
                    onChange={(e) => setUtr(e.target.value)}
                    className="w-full bg-gray-900 border border-gray-700 rounded-xl px-4 py-3 text-sm font-mono text-white focus:outline-none focus:border-amber-400"
                  />
                  <p className="text-[10px] text-gray-400">
                    Find this 12-digit number on your GPay / PhonePe / Paytm receipt screen.
                  </p>
                </div>

                {/* Optional Screenshot */}
                <div className="space-y-1.5 pt-1">
                  <label className="text-xs font-bold uppercase tracking-wider text-gray-300 block">
                    Payment Screenshot (Optional)
                  </label>
                  <div className="flex items-center gap-3">
                    <label className="flex items-center gap-2 px-3 py-2 bg-gray-900 hover:bg-gray-800 border border-gray-700 rounded-xl text-xs text-gray-300 cursor-pointer transition-colors">
                      {uploadingScreenshot ? (
                        <Loader2 className="w-4 h-4 animate-spin text-amber-400" />
                      ) : (
                        <Upload className="w-4 h-4 text-gray-400" />
                      )}
                      <span>
                        {screenshotUrl ? 'Change Screenshot' : 'Upload Receipt Screenshot'}
                      </span>
                      <input
                        type="file"
                        accept="image/*"
                        disabled={uploadingScreenshot}
                        onChange={handleScreenshotUpload}
                        className="hidden"
                      />
                    </label>

                    {screenshotUrl && (
                      <span className="text-xs text-emerald-400 font-semibold flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Uploaded
                      </span>
                    )}
                  </div>
                </div>

                {/* Submit button */}
                <div className="pt-4 border-t border-gray-800 space-y-3">
                  <button
                    type="submit"
                    disabled={submittingPayment}
                    className="w-full py-4 bg-gradient-to-r from-amber-400 via-rose-400 to-rose-500 text-gray-950 font-black text-sm rounded-xl shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    {submittingPayment ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Verifying Submission...
                      </>
                    ) : (
                      <>
                        Confirm Payment (Submit UTR)
                        <ChevronRight className="w-4 h-4" />
                      </>
                    )}
                  </button>

                  <div className="flex items-center justify-center gap-2 text-[10px] text-gray-400">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Our team verifies credited amounts directly against bank statements.</span>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
