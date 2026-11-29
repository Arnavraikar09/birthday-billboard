'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Calendar, CheckCircle2, Clock, AlertCircle, Sparkles, ArrowRight, Loader2, Shield } from 'lucide-react';

export interface DateOption {
  date: string;
  relativeLabel: string;
  formattedDate: string;
  dayOfWeek: string;
  status: 'AVAILABLE' | 'TEMPORARILY_RESERVED' | 'PENDING_VERIFICATION' | 'CONFIRMED';
  statusLabel: string;
  isAvailable: boolean;
}

interface DateAvailabilityPickerProps {
  onDateSelected?: (date: string) => void;
  selectedDate?: string;
  isInlineForm?: boolean;
}

export default function DateAvailabilityPicker({
  onDateSelected,
  selectedDate: initialSelectedDate,
  isInlineForm = false,
}: DateAvailabilityPickerProps) {
  const router = useRouter();
  const [dates, setDates] = useState<DateOption[]>([]);
  const [selectedDate, setSelectedDate] = useState<string>(initialSelectedDate || '');
  const [loading, setLoading] = useState(true);
  const [checking, setChecking] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error' | 'info'; text: string } | null>(null);

  const fetchDates = async () => {
    try {
      const res = await fetch('/api/bookings');
      const data = await res.json();
      if (data.dates && Array.isArray(data.dates)) {
        setDates(data.dates);
        // Default to first available date if none selected
        if (!selectedDate && !initialSelectedDate) {
          const firstAvailable = data.dates.find((d: DateOption) => d.isAvailable);
          if (firstAvailable) {
            setSelectedDate(firstAvailable.date);
            onDateSelected?.(firstAvailable.date);
          } else if (data.dates[0]) {
            setSelectedDate(data.dates[0].date);
            onDateSelected?.(data.dates[0].date);
          }
        }
      }
    } catch (err) {
      console.error('Failed to load dates:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDates();
  }, []);

  const handleSelect = (dateOption: DateOption) => {
    setSelectedDate(dateOption.date);
    setMessage(null);
    onDateSelected?.(dateOption.date);
  };

  const handleCheckAvailability = async (e?: React.MouseEvent) => {
    e?.preventDefault();
    if (!selectedDate) {
      setMessage({ type: 'error', text: 'Please select a date to check.' });
      return;
    }

    setChecking(true);
    setMessage(null);

    try {
      const res = await fetch(`/api/bookings?date=${selectedDate}`);
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Failed to check date.');
      }

      if (data.isAvailable) {
        setMessage({
          type: 'success',
          text: `Great news! ${data.relativeLabel} (${data.formattedDate}) is available for dedication takeover.`,
        });
        if (!isInlineForm) {
          // Proceed to dedication form with date selected
          router.push(`/book?date=${selectedDate}`);
        }
      } else {
        setMessage({
          type: 'error',
          text: `Sorry, ${data.relativeLabel} (${data.formattedDate}) is currently ${data.statusLabel.toLowerCase()}. Please check the other date.`,
        });
        // Refresh full dates list to reflect latest database state
        await fetchDates();
      }
    } catch (err: any) {
      setMessage({ type: 'error', text: err.message || 'Error checking availability.' });
    } finally {
      setChecking(false);
    }
  };

  const getStatusBadge = (status: DateOption['status'], statusLabel: string) => {
    switch (status) {
      case 'AVAILABLE':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
            <CheckCircle2 className="w-3 h-3 text-emerald-400" />
            Available
          </span>
        );
      case 'TEMPORARILY_RESERVED':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
            <Clock className="w-3 h-3 text-amber-400" />
            Temporarily Reserved
          </span>
        );
      case 'PENDING_VERIFICATION':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-purple-500/20 text-purple-300 border border-purple-500/30">
            <Clock className="w-3 h-3 text-purple-300" />
            Verification Pending
          </span>
        );
      case 'CONFIRMED':
      default:
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-rose-500/20 text-rose-300 border border-rose-500/30">
            <AlertCircle className="w-3 h-3 text-rose-400" />
            Confirmed / Booked
          </span>
        );
    }
  };

  if (loading) {
    return (
      <div className="w-full p-6 flex flex-col items-center justify-center gap-2 text-slate-400">
        <Loader2 className="w-6 h-6 animate-spin text-purple-400" />
        <span className="text-xs">Loading available billboard dates (IST)...</span>
      </div>
    );
  }

  return (
    <div className="w-full space-y-4">
      {/* Date Options Header */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-bold uppercase tracking-wider text-purple-300 flex items-center gap-1.5">
          <Calendar className="w-3.5 h-3.5" />
          Bookable Billboard Dates (IST)
        </span>
        <span className="text-xs font-semibold text-slate-400">
          Price: <strong className="text-white">₹75</strong>
        </span>
      </div>

      {/* Date Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {dates.map((d) => {
          const isSelected = selectedDate === d.date;
          return (
            <button
              key={d.date}
              type="button"
              onClick={() => handleSelect(d)}
              className={`p-4 rounded-2xl border text-left transition-all cursor-pointer relative overflow-hidden flex flex-col justify-between min-h-[105px] ${
                isSelected
                  ? 'bg-purple-950/40 border-purple-400/80 shadow-[0_0_20px_rgba(168,85,247,0.25)] ring-1 ring-purple-400/60'
                  : 'bg-white/[0.03] border-white/10 hover:border-white/20 hover:bg-white/[0.06]'
              }`}
            >
              <div className="flex items-start justify-between gap-2 w-full">
                <div>
                  <span className="text-xs font-bold text-slate-300 block">{d.relativeLabel}</span>
                  <span className="text-sm sm:text-base font-extrabold text-white block mt-0.5">
                    {d.formattedDate}
                  </span>
                  <span className="text-[11px] text-slate-400 font-medium">{d.dayOfWeek}</span>
                </div>
                {getStatusBadge(d.status, d.statusLabel)}
              </div>

              {isSelected && (
                <div className="mt-2 flex items-center gap-1 text-[11px] font-bold text-purple-300">
                  <CheckCircle2 className="w-3.5 h-3.5 text-purple-400" />
                  <span>Selected Date</span>
                </div>
              )}
            </button>
          );
        })}
      </div>

      {/* Availability Status Message */}
      {message && (
        <div
          className={`p-3.5 rounded-xl border text-xs leading-relaxed flex items-start gap-2.5 ${
            message.type === 'success'
              ? 'bg-emerald-950/40 border-emerald-500/30 text-emerald-200'
              : message.type === 'error'
              ? 'bg-rose-950/40 border-rose-500/30 text-rose-200'
              : 'bg-purple-950/40 border-purple-500/30 text-purple-200'
          }`}
        >
          {message.type === 'success' ? (
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
          ) : (
            <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
          )}
          <span>{message.text}</span>
        </div>
      )}

      {/* Check Availability CTA Button (If on Homepage or Standalone) */}
      {!isInlineForm && (
        <div className="pt-1">
          <button
            type="button"
            onClick={handleCheckAvailability}
            disabled={checking || !selectedDate}
            className="w-full py-3.5 px-6 rounded-xl font-black text-sm bg-white hover:bg-slate-100 active:scale-[0.99] text-gray-950 flex items-center justify-center gap-2 shadow-lg transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {checking ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin text-gray-950" />
                <span>Checking Database...</span>
              </>
            ) : (
              <>
                <span>Check Availability & Proceed</span>
                <ArrowRight className="w-4 h-4 text-gray-950" />
              </>
            )}
          </button>
        </div>
      )}
    </div>
  );
}
