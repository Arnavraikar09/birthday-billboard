'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import {
  Clock,
  QrCode,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  Copy,
  Check,
  Smartphone,
  ExternalLink,
  Loader2,
  Calendar,
  Sparkles,
  ArrowRight,
  User,
  Heart,
  Lock,
} from 'lucide-react';

export default function CheckoutPage() {
  const params = useParams();
  const code = params.code as string;
  const router = useRouter();

  const [booking, setBooking] = useState<any>(null);
  const [paymentInfo, setPaymentInfo] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [submittingPaid, setSubmittingPaid] = useState(false);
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

      // Calculate time left if in PENDING_PAYMENT
      if (data.booking.status === 'PENDING_PAYMENT' && data.booking.reservationExpiresAt) {
        const expiry = new Date(data.booking.reservationExpiresAt).getTime();
        const diff = Math.max(0, Math.floor((expiry - Date.now()) / 1000));
        setTimeLeft(diff);
      } else {
        setTimeLeft(null);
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

  const handleIvePaid = async () => {
    setSubmittingPaid(true);
    setError('');

    try {
      const res = await fetch(`/api/bookings/${code}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Failed to submit payment status');
      }

      // Refresh booking to show PENDING_VERIFICATION state
      await fetchBooking();
    } catch (err: any) {
      setError(err.message || 'Error updating payment status');
    } finally {
      setSubmittingPaid(false);
    }
  };

  // Format time mm:ss
  const formatTimer = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  if (loading) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center p-6 text-slate-400">
        <Loader2 className="w-10 h-10 animate-spin text-purple-400 mb-4" />
        <p className="text-sm">Loading reservation details...</p>
      </div>
    );
  }

  if (error && !booking) {
    return (
      <div className="max-w-md mx-auto my-20 p-8 bg-[#0a051d]/90 border border-white/10 rounded-3xl text-center space-y-4">
        <AlertTriangle className="w-12 h-12 text-rose-400 mx-auto" />
        <h2 className="text-xl font-bold text-white">Booking Not Found</h2>
        <p className="text-xs text-slate-300">{error}</p>
        <Link
          href="/book"
          className="inline-block px-5 py-2.5 bg-white text-gray-950 font-bold rounded-xl text-xs"
        >
          Start New Booking
        </Link>
      </div>
    );
  }

  const isExpired = booking.status === 'EXPIRED' || (booking.status === 'PENDING_PAYMENT' && timeLeft !== null && timeLeft <= 0);
  const isVerificationPending = booking.status === 'PENDING_VERIFICATION';
  const isConfirmed = booking.status === 'CONFIRMED' || booking.status === 'PUBLISHED';
  const isCancelled = booking.status === 'CANCELLED';

  return (
    <div className="relative text-white min-h-screen py-8 sm:py-14 w-full max-w-full overflow-x-hidden">
      {/* Hardware-accelerated fixed background */}
      <div
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none -z-10 billboard-stage-bg transform-gpu"
      >
        <div className="absolute inset-0 grain-overlay" />
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        {/* ========================================================================= */}
        {/* STATE 1: 10-MINUTE RESERVATION EXPIRED */}
        {/* ========================================================================= */}
        {isExpired && (
          <div className="bg-[#0a051d]/85 backdrop-blur-xl border border-rose-500/40 rounded-3xl p-8 sm:p-12 text-center shadow-2xl space-y-5">
            <div className="w-16 h-16 rounded-2xl bg-rose-500/10 text-rose-400 flex items-center justify-center mx-auto border border-rose-500/30">
              <Clock className="w-8 h-8" />
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-white">
              10-Minute Reservation Expired
            </h2>
            <p className="text-sm text-slate-300 max-w-lg mx-auto leading-relaxed">
              The 10-minute temporary hold for booking <strong className="text-white">{booking.bookingCode}</strong> on {booking.birthdayDate} has expired before payment submission.
            </p>
            <p className="text-xs text-slate-400 max-w-md mx-auto">
              The date has been automatically released so other users can book. Please start again to select an available date.
            </p>
            <div className="pt-2">
              <Link
                href="/book"
                className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-7 py-4 bg-white hover:bg-slate-100 text-gray-950 font-black rounded-xl text-sm shadow-xl border border-white transition-all whitespace-nowrap min-h-[50px]"
              >
                Select Date & Book Again
              </Link>
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* STATE 2: PAYMENT VERIFICATION PENDING (Customer clicked "I've Paid") */}
        {/* Date remains reserved indefinitely until manual admin review */}
        {/* ========================================================================= */}
        {!isExpired && isVerificationPending && (
          <div className="bg-[#0a051d]/85 backdrop-blur-xl border border-purple-500/35 rounded-3xl p-8 sm:p-12 text-center shadow-2xl space-y-6">
            <div className="w-16 h-16 rounded-2xl bg-purple-500/15 text-[#c4b5ef] flex items-center justify-center mx-auto border border-purple-500/30 animate-pulse">
              <Clock className="w-8 h-8" />
            </div>

            <div className="space-y-2">
              <span className="inline-block px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-purple-500/20 text-purple-200 border border-purple-500/30">
                Payment Verification Pending
              </span>
              <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
                Payment Verification in Progress
              </h2>
              <p className="text-sm text-slate-300 max-w-lg mx-auto leading-relaxed">
                Thank you! We have received your payment submission for{' '}
                <strong className="text-white">{booking.recipientName}</strong>.
              </p>
            </div>

            {/* Summary Details Box */}
            <div className="max-w-md mx-auto bg-[#050212]/90 rounded-2xl p-5 border border-white/10 text-left text-xs space-y-3">
              <div className="flex justify-between py-1 border-b border-white/5">
                <span className="text-slate-400">Booking ID:</span>
                <span className="font-mono font-bold text-[#c4b5ef]">{booking.bookingCode}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-white/5">
                <span className="text-slate-400">Recipient Name:</span>
                <span className="font-bold text-white">{booking.recipientName}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-white/5">
                <span className="text-slate-400">Selected Birthday Date:</span>
                <span className="font-bold text-white">{booking.birthdayDate}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-white/5">
                <span className="text-slate-400">Amount Paid:</span>
                <span className="font-black text-emerald-400">₹{booking.amount}</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-slate-400">Customer Email:</span>
                <span className="text-slate-300">{booking.customerEmail}</span>
              </div>
            </div>

            {/* Explanatory Message */}
            <div className="max-w-md mx-auto p-4 rounded-xl bg-purple-950/40 border border-purple-500/25 text-left text-xs text-purple-200 space-y-2">
              <div className="flex items-center gap-2 font-bold text-white">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Your Date Remains Reserved</span>
              </div>
              <p className="text-slate-300 leading-relaxed text-[11px]">
                Our team is checking our banking records to confirm the incoming ₹{booking.amount} UPI transfer.
                Once verified, your dedication will be confirmed and scheduled for publishing on {booking.birthdayDate}.
              </p>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                onClick={fetchBooking}
                className="px-6 py-3 bg-white hover:bg-slate-100 text-gray-950 font-black rounded-xl text-xs border border-white shadow-xl transition-all cursor-pointer min-h-[44px]"
              >
                Refresh Booking Status
              </button>
              <Link
                href="/"
                className="px-6 py-3 bg-white/10 hover:bg-white/20 text-white font-bold rounded-xl text-xs border border-white/15 transition-colors min-h-[44px] flex items-center justify-center"
              >
                Back to Homepage
              </Link>
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* STATE 3: CONFIRMED / PUBLISHED */}
        {/* ========================================================================= */}
        {!isExpired && isConfirmed && (
          <div className="bg-[#0a051d]/85 backdrop-blur-xl border border-emerald-500/40 rounded-3xl p-8 sm:p-12 text-center shadow-2xl space-y-6">
            <div className="w-16 h-16 rounded-2xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center mx-auto border border-emerald-500/30">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div className="space-y-2">
              <span className="inline-block px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                Booking Confirmed
              </span>
              <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
                Your Billboard Takeover is Confirmed!
              </h2>
              <p className="text-sm text-slate-300 max-w-lg mx-auto leading-relaxed">
                Payment has been verified. On <strong className="text-white">{booking.birthdayDate}</strong>,{' '}
                <strong className="text-white">{booking.recipientName}</strong> will officially take over the public Birthday Billboard!
              </p>
            </div>

            <div className="pt-4">
              <Link
                href="/"
                className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-white text-gray-950 font-black rounded-xl text-sm"
              >
                View Today's Billboard
              </Link>
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* STATE 4: CANCELLED */}
        {/* ========================================================================= */}
        {!isExpired && isCancelled && (
          <div className="bg-[#0a051d]/85 backdrop-blur-xl border border-rose-500/40 rounded-3xl p-8 sm:p-12 text-center shadow-2xl space-y-5">
            <div className="w-16 h-16 rounded-2xl bg-rose-500/10 text-rose-400 flex items-center justify-center mx-auto border border-rose-500/30">
              <AlertTriangle className="w-8 h-8" />
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-white">
              Booking Cancelled
            </h2>
            <p className="text-sm text-slate-300 max-w-lg mx-auto leading-relaxed">
              This booking has been cancelled and the date reservation released.
            </p>
            <div className="pt-2">
              <Link
                href="/book"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-white text-gray-950 font-black rounded-xl text-sm"
              >
                Start New Booking
              </Link>
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* STATE 5: PENDING_PAYMENT (Awaiting payment & "I've Paid" click) */}
        {/* ========================================================================= */}
        {!isExpired && !isVerificationPending && !isConfirmed && !isCancelled && (
          <div className="space-y-6">
            {/* 10-Minute Timer Alert Banner */}
            <div className="bg-amber-950/40 border border-amber-500/30 rounded-2xl p-4 sm:p-5 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-300 flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-bold text-amber-200 uppercase tracking-wider block">
                    Temporary 10-Minute Hold
                  </span>
                  <span className="text-[11px] text-amber-300/80">
                    Your date is reserved. Please pay and click "I've Paid" before time expires.
                  </span>
                </div>
              </div>

              <div className="text-right shrink-0">
                <span className="text-2xl sm:text-3xl font-mono font-black text-amber-300">
                  {timeLeft !== null ? formatTimer(timeLeft) : '10:00'}
                </span>
                <span className="text-[10px] text-amber-400/80 block uppercase tracking-wider">Remaining</span>
              </div>
            </div>

            {/* Main Payment Card */}
            <div className="bg-[#0a051d]/75 backdrop-blur-xl border border-purple-500/25 rounded-3xl p-6 sm:p-8 shadow-[0_20px_50px_rgba(0,0,0,0.6)] space-y-6">
              {/* Header */}
              <div className="border-b border-white/10 pb-5 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="text-xs font-bold text-slate-400 block">Booking Reference</span>
                  <span className="text-lg font-mono font-black text-white">{booking.bookingCode}</span>
                </div>
                <div className="text-right">
                  <span className="text-xs text-slate-400 block">Total Amount</span>
                  <span className="text-2xl font-black text-emerald-400">₹{booking.amount}</span>
                </div>
              </div>

              {/* Booking Summary */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs bg-[#050212]/80 rounded-2xl p-4 border border-white/10">
                <div>
                  <span className="text-slate-400 block">Recipient:</span>
                  <span className="font-bold text-white text-sm">{booking.recipientName}</span>
                </div>
                <div>
                  <span className="text-slate-400 block">Birthday Date:</span>
                  <span className="font-bold text-white text-sm">{booking.birthdayDate}</span>
                </div>
              </div>

              {/* UPI QR Code Section */}
              <div className="text-center space-y-4 pt-2">
                <h3 className="text-sm font-black uppercase tracking-wider text-purple-300">
                  Scan QR Code to Pay via Any UPI App
                </h3>

                <div className="inline-block p-4 bg-white rounded-3xl shadow-2xl border-4 border-purple-500/30">
                  {paymentInfo?.upiQrCodeUrl ? (
                    <img
                      src={paymentInfo.upiQrCodeUrl}
                      alt="UPI QR Code"
                      className="w-56 h-56 sm:w-64 sm:h-64 object-contain mx-auto"
                    />
                  ) : (
                    <div className="w-56 h-56 flex items-center justify-center">
                      <Loader2 className="w-8 h-8 animate-spin text-purple-600" />
                    </div>
                  )}
                </div>

                {/* VPA Copy Option */}
                <div className="max-w-sm mx-auto">
                  <span className="text-xs text-slate-400 block mb-1.5 font-medium">
                    Or pay directly to UPI ID:
                  </span>
                  <div className="flex items-center gap-2 bg-[#050212] border border-white/15 rounded-xl p-1.5 pl-3">
                    <span className="font-mono text-xs text-white truncate flex-1 text-left">
                      {paymentInfo?.upiVpa}
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyVpa}
                      className="px-3 py-1.5 bg-white/10 hover:bg-white/20 active:scale-95 text-white rounded-lg text-xs font-bold transition-all flex items-center gap-1 cursor-pointer shrink-0"
                    >
                      {copiedVpa ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Mobile Direct Pay Button */}
                {paymentInfo?.upiIntentUri && (
                  <div className="pt-2 block sm:hidden">
                    <a
                      href={paymentInfo.upiIntentUri}
                      className="w-full py-3.5 px-4 bg-purple-600 hover:bg-purple-700 active:scale-[0.98] text-white font-bold text-xs rounded-xl flex items-center justify-center gap-2 transition-all"
                    >
                      <Smartphone className="w-4 h-4" />
                      <span>Open in GPay / PhonePe / Paytm</span>
                    </a>
                  </div>
                )}
              </div>

              {/* Instructions */}
              <div className="border-t border-white/10 pt-5 space-y-2 text-xs text-slate-300">
                <h4 className="font-bold text-white uppercase tracking-wider text-[11px]">
                  Payment Instructions:
                </h4>
                <ol className="list-decimal list-inside space-y-1 text-slate-400">
                  <li>Scan the QR code with any UPI app (GPay, PhonePe, Paytm, BHIM, etc.).</li>
                  <li>Verify the payee name and pay exactly ₹{booking.amount}.</li>
                  <li>After completing payment in your UPI app, click the button below.</li>
                </ol>
              </div>

              {error && (
                <div className="p-3.5 rounded-xl bg-rose-950/70 border border-rose-500/40 text-rose-300 text-xs flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 shrink-0 text-rose-400" />
                  <span>{error}</span>
                </div>
              )}

              {/* "I've Paid" Button */}
              <div className="pt-2">
                <button
                  type="button"
                  onClick={handleIvePaid}
                  disabled={submittingPaid || isExpired}
                  className="w-full py-4 sm:py-4.5 px-6 bg-white hover:bg-slate-100 active:scale-[0.99] text-gray-950 font-black text-base sm:text-lg rounded-2xl shadow-[0_12px_35px_rgba(0,0,0,0.75),0_0_30px_rgba(255,255,255,0.28)] hover:shadow-[0_16px_45px_rgba(0,0,0,0.85),0_0_45px_rgba(255,255,255,0.45)] transition-all flex items-center justify-center gap-2.5 disabled:opacity-50 disabled:cursor-not-allowed border border-white cursor-pointer min-h-[54px]"
                >
                  {submittingPaid ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin text-gray-950" />
                      <span>Recording Payment...</span>
                    </>
                  ) : (
                    <>
                      <CheckCircle2 className="w-5 h-5 text-gray-950" />
                      <span>I've Paid</span>
                    </>
                  )}
                </button>
                <p className="text-[11px] text-center text-slate-400 mt-2">
                  Clicking "I've Paid" securely locks your reservation for manual verification.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
