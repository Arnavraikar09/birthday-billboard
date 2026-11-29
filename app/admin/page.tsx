'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  Shield,
  LogOut,
  IndianRupee,
  Calendar,
  CheckCircle2,
  Clock,
  AlertTriangle,
  Search,
  Filter,
  Eye,
  Check,
  X,
  Settings,
  Sparkles,
  ExternalLink,
  ChevronDown,
  Loader2,
  RefreshCw,
  Mail,
  User,
  Edit3,
  Trash2,
  AlertCircle,
} from 'lucide-react';

export default function AdminDashboardPage() {
  const router = useRouter();

  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<any>(null);
  const [activeTab, setActiveTab] = useState<'bookings' | 'live' | 'settings'>('bookings');

  // Stats & Today's Dedication
  const [stats, setStats] = useState<any>(null);
  const [todayDedication, setTodayDedication] = useState<any>(null);

  // Bookings list state
  const [bookings, setBookings] = useState<any[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [dateFilter, setDateFilter] = useState('');
  const [loadingBookings, setLoadingBookings] = useState(false);

  // Modal / Detail state
  const [selectedBooking, setSelectedBooking] = useState<any | null>(null);
  const [editRecipientName, setEditRecipientName] = useState('');
  const [editMessage, setEditMessage] = useState('');
  const [savingEdit, setSavingEdit] = useState(false);

  // Confirmation modal state
  const [confirmAction, setConfirmAction] = useState<{
    type: 'VERIFY' | 'CANCEL';
    booking: any;
  } | null>(null);
  const [actionProcessing, setActionProcessing] = useState(false);

  // Settings state
  const [settings, setSettings] = useState<any[]>([]);
  const [savingSettings, setSavingSettings] = useState(false);
  const [settingsSavedMsg, setSettingsSavedMsg] = useState('');

  // Action status message
  const [actionMsg, setActionMsg] = useState<{ text: string; type: 'success' | 'error' } | null>(null);

  // Check auth session
  useEffect(() => {
    fetch('/api/admin/me')
      .then((res) => {
        if (!res.ok) {
          router.push('/admin/login');
          return null;
        }
        return res.json();
      })
      .then((data) => {
        if (data?.authenticated) {
          setUser(data.user);
          loadAllData();
        }
      })
      .catch(() => router.push('/admin/login'));
  }, []);

  const loadAllData = async () => {
    setLoading(true);
    await Promise.all([loadStats(), loadBookings(), loadSettings()]);
    setLoading(false);
  };

  const loadStats = async () => {
    try {
      const res = await fetch('/api/admin/stats');
      if (res.ok) {
        const data = await res.json();
        setStats(data.stats);
        setTodayDedication(data.todayDedication);
      }
    } catch (e) {
      console.error(e);
    }
  };

  const loadBookings = async () => {
    setLoadingBookings(true);
    try {
      const query = new URLSearchParams();
      if (statusFilter && statusFilter !== 'ALL') query.set('status', statusFilter);
      if (dateFilter) query.set('date', dateFilter);
      if (searchQuery) query.set('search', searchQuery);

      const res = await fetch(`/api/admin/bookings?${query.toString()}`);
      if (res.ok) {
        const data = await res.json();
        setBookings(data.bookings || []);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoadingBookings(false);
    }
  };

  const loadSettings = async () => {
    try {
      const res = await fetch('/api/admin/settings');
      if (res.ok) {
        const data = await res.json();
        setSettings(data.settings || []);
      }
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    if (user) {
      loadBookings();
    }
  }, [statusFilter, dateFilter]);

  const handleLogout = async () => {
    await fetch('/api/admin/logout', { method: 'POST' });
    router.push('/admin/login');
  };

  // Payment Verification action
  const handleVerifyPayment = async (booking: any) => {
    setActionProcessing(true);
    try {
      const res = await fetch(`/api/admin/bookings/${booking.id}/verify-payment`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
      });
      if (res.ok) {
        setActionMsg({
          text: `Payment for ${booking.bookingCode} verified successfully! Booking confirmed.`,
          type: 'success',
        });
        setConfirmAction(null);
        if (selectedBooking?.id === booking.id) {
          setSelectedBooking(null);
        }
        await loadAllData();
      } else {
        const err = await res.json();
        setActionMsg({ text: err.error || 'Failed to verify payment', type: 'error' });
      }
    } catch (e) {
      setActionMsg({ text: 'Failed to verify payment', type: 'error' });
    } finally {
      setActionProcessing(false);
    }
  };

  // Cancel Booking action
  const handleCancelBooking = async (booking: any) => {
    setActionProcessing(true);
    try {
      const res = await fetch(`/api/admin/bookings/${booking.id}/cancel`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ reason: 'Admin cancelled and released date' }),
      });
      if (res.ok) {
        setActionMsg({
          text: `Booking ${booking.bookingCode} cancelled. Date ${booking.birthdayDate} is now released!`,
          type: 'success',
        });
        setConfirmAction(null);
        if (selectedBooking?.id === booking.id) {
          setSelectedBooking(null);
        }
        await loadAllData();
      } else {
        const err = await res.json();
        setActionMsg({ text: err.error || 'Failed to cancel booking', type: 'error' });
      }
    } catch (e) {
      setActionMsg({ text: 'Failed to cancel booking', type: 'error' });
    } finally {
      setActionProcessing(false);
    }
  };

  // Save content edits (typos / inappropriate language)
  const handleSaveContentEdit = async () => {
    if (!selectedBooking) return;
    setSavingEdit(true);
    try {
      const res = await fetch(`/api/admin/bookings/${selectedBooking.id}/approve-content`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'EDIT',
          recipientName: editRecipientName,
          message: editMessage,
        }),
      });
      if (res.ok) {
        const data = await res.json();
        setActionMsg({ text: 'Dedication details updated successfully!', type: 'success' });
        setSelectedBooking(data.booking);
        loadBookings();
      } else {
        const err = await res.json();
        setActionMsg({ text: err.error || 'Failed to update dedication', type: 'error' });
      }
    } catch (e) {
      setActionMsg({ text: 'Failed to save edits', type: 'error' });
    } finally {
      setSavingEdit(false);
    }
  };

  // Open detail modal
  const openDetailModal = (booking: any) => {
    setSelectedBooking(booking);
    setEditRecipientName(booking.recipientName || '');
    setEditMessage(booking.message || '');
  };

  // Save Settings
  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingSettings(true);
    setSettingsSavedMsg('');

    try {
      const res = await fetch('/api/admin/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ settings }),
      });
      if (res.ok) {
        setSettingsSavedMsg('All settings saved successfully!');
        setTimeout(() => setSettingsSavedMsg(''), 4000);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setSavingSettings(false);
    }
  };

  const updateSettingState = (key: string, value: string) => {
    setSettings((prev) =>
      prev.map((s) => (s.key === key ? { ...s, value } : s))
    );
  };

  // Bookings awaiting verification
  const pendingVerificationBookings = bookings.filter(
    (b) => b.status === 'PENDING_VERIFICATION' || b.paymentStatus === 'SUBMITTED'
  );

  if (loading && !user) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center p-6 text-center">
        <Loader2 className="w-10 h-10 border-4 border-amber-400 border-t-transparent rounded-full animate-spin mb-4" />
        <p className="text-sm text-gray-400">Verifying admin session...</p>
      </div>
    );
  }

  return (
    <div className="relative text-white min-h-screen py-8">
      {/* Hardware-accelerated fixed background */}
      <div
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none -z-10 billboard-stage-bg transform-gpu"
      >
        <div className="absolute inset-0 grain-overlay" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Top Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-gray-800">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-amber-500/10 text-amber-400 flex items-center justify-center border border-amber-500/20 font-black">
              <Shield className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-black text-white">Billboard Master Control</h1>
              <p className="text-xs text-gray-400">
                Logged in as <strong className="text-white">{user?.name}</strong> (@{user?.username})
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 self-start sm:self-auto">
            <button
              onClick={loadAllData}
              className="p-2.5 bg-gray-900 hover:bg-gray-800 border border-gray-700 text-gray-300 rounded-xl text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
              title="Refresh data"
            >
              <RefreshCw className="w-4 h-4" />
              <span className="hidden sm:inline">Refresh</span>
            </button>
            <Link
              href="/"
              target="_blank"
              className="p-2.5 bg-gray-900 hover:bg-gray-800 border border-gray-700 text-amber-400 rounded-xl text-xs flex items-center gap-1.5 transition-colors"
            >
              <ExternalLink className="w-4 h-4" />
              <span className="hidden sm:inline">View Billboard</span>
            </Link>
            <button
              onClick={handleLogout}
              className="px-3.5 py-2.5 bg-rose-950/60 hover:bg-rose-900 border border-rose-800 text-rose-300 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              Sign Out
            </button>
          </div>
        </div>

        {/* Action Notification Toast */}
        {actionMsg && (
          <div
            className={`p-4 rounded-2xl border text-xs flex items-center justify-between ${
              actionMsg.type === 'success'
                ? 'bg-emerald-950/80 border-emerald-800 text-emerald-300'
                : 'bg-rose-950/80 border-rose-800 text-rose-300'
            }`}
          >
            <span>{actionMsg.text}</span>
            <button onClick={() => setActionMsg(null)} className="p-1 hover:text-white cursor-pointer">
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* 6 Core Dashboard KPIs */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
          {/* Total Bookings */}
          <div className="bg-[#121522] border border-gray-800 rounded-2xl p-4 card-shadow">
            <div className="text-[10px] font-bold uppercase text-gray-400 mb-1 flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-blue-400" />
              Total Bookings
            </div>
            <div className="text-2xl font-black text-white">
              {stats?.totalBookings ?? 0}
            </div>
            <p className="text-[10px] text-gray-500 mt-1">All database records</p>
          </div>

          {/* Pending Payment Reservations */}
          <div className="bg-[#121522] border border-gray-800 rounded-2xl p-4 card-shadow">
            <div className="text-[10px] font-bold uppercase text-gray-400 mb-1 flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-blue-400" />
              Pending Payment
            </div>
            <div className="text-2xl font-black text-blue-400">
              {stats?.pendingPaymentCount ?? 0}
            </div>
            <p className="text-[10px] text-gray-500 mt-1">10-min active holds</p>
          </div>

          {/* Payments Awaiting Verification */}
          <div className={`bg-[#121522] border rounded-2xl p-4 card-shadow ${
            (stats?.pendingVerificationCount ?? 0) > 0
              ? 'border-amber-500/60 bg-amber-950/15 ring-1 ring-amber-500/30'
              : 'border-gray-800'
          }`}>
            <div className="text-[10px] font-bold uppercase text-amber-400 mb-1 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5 text-amber-400" />
              Verify Payments
            </div>
            <div className="text-2xl font-black text-amber-400">
              {stats?.pendingVerificationCount ?? 0}
            </div>
            <p className="text-[10px] text-amber-300/80 mt-1">Action required</p>
          </div>

          {/* Confirmed Bookings */}
          <div className="bg-[#121522] border border-gray-800 rounded-2xl p-4 card-shadow">
            <div className="text-[10px] font-bold uppercase text-gray-400 mb-1 flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              Confirmed
            </div>
            <div className="text-2xl font-black text-emerald-400">
              {stats?.confirmedCount ?? 0}
            </div>
            <p className="text-[10px] text-gray-500 mt-1">Verified payments</p>
          </div>

          {/* Published Dedications */}
          <div className="bg-[#121522] border border-gray-800 rounded-2xl p-4 card-shadow">
            <div className="text-[10px] font-bold uppercase text-gray-400 mb-1 flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-purple-400" />
              Published
            </div>
            <div className="text-2xl font-black text-purple-400">
              {stats?.publishedCount ?? 0}
            </div>
            <p className="text-[10px] text-gray-500 mt-1">Live on billboard</p>
          </div>

          {/* Cancelled or Expired */}
          <div className="bg-[#121522] border border-gray-800 rounded-2xl p-4 card-shadow">
            <div className="text-[10px] font-bold uppercase text-gray-400 mb-1 flex items-center gap-1">
              <X className="w-3.5 h-3.5 text-gray-400" />
              Cancelled / Expired
            </div>
            <div className="text-2xl font-black text-gray-400">
              {stats?.cancelledOrExpiredCount ?? 0}
            </div>
            <p className="text-[10px] text-gray-500 mt-1">Released slots</p>
          </div>
        </div>

        {/* PROMINENT ACTION QUEUE: Payments Awaiting Verification */}
        {pendingVerificationBookings.length > 0 && (
          <div className="bg-amber-950/20 border-2 border-amber-500/40 rounded-3xl p-5 sm:p-6 card-shadow space-y-4">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div className="flex items-center gap-2.5">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-amber-500"></span>
                </span>
                <h2 className="text-base sm:text-lg font-black text-amber-300">
                  Payments Awaiting Verification ({pendingVerificationBookings.length})
                </h2>
              </div>
              <p className="text-xs text-amber-200/80">
                Customer clicked "I've Paid". Verify ₹75 in bank account/email then confirm.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {pendingVerificationBookings.map((b) => (
                <div
                  key={b.id}
                  className="bg-[#121522] border border-amber-500/30 rounded-2xl p-4 space-y-3 shadow-lg"
                >
                  <div className="flex items-center justify-between border-b border-gray-800 pb-2">
                    <span className="font-mono font-black text-amber-300 text-xs">
                      {b.bookingCode}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 text-[10px] font-bold border border-amber-500/30">
                      ₹{b.amount || 75}
                    </span>
                  </div>

                  <div className="space-y-1 text-xs">
                    <div>
                      <span className="text-gray-400 text-[11px]">Recipient: </span>
                      <strong className="text-white text-sm">{b.recipientName}</strong>
                    </div>
                    <div>
                      <span className="text-gray-400 text-[11px]">Selected Date: </span>
                      <strong className="text-amber-300 font-mono">
                        {new Date(b.birthdayDate).toLocaleDateString('en-IN', {
                          day: 'numeric',
                          month: 'short',
                          year: 'numeric',
                        })}
                      </strong>
                    </div>
                    <div>
                      <span className="text-gray-400 text-[11px]">Customer Email: </span>
                      <span className="text-white font-mono text-[11px]">
                        {b.customerEmail || 'Not provided'}
                      </span>
                    </div>
                    <div>
                      <span className="text-gray-400 text-[11px]">Sender: </span>
                      <span className="text-gray-300">
                        {b.isAnonymous ? 'Anonymous' : b.senderName || 'Friend'}
                      </span>
                    </div>
                    {b.paymentSubmittedAt && (
                      <div className="text-[10px] text-gray-400 pt-1">
                        Submitted: {new Date(b.paymentSubmittedAt).toLocaleTimeString('en-IN', {
                          hour: '2-digit',
                          minute: '2-digit',
                          day: 'numeric',
                          month: 'short',
                        })}
                      </div>
                    )}
                  </div>

                  <div className="p-2.5 bg-gray-900/60 rounded-xl border border-gray-800">
                    <div className="text-[10px] text-gray-400 uppercase font-bold tracking-wider mb-0.5">
                      Dedication Message:
                    </div>
                    <p className="text-xs text-gray-200 italic line-clamp-3">"{b.message}"</p>
                  </div>

                  {/* Verification Actions */}
                  <div className="flex items-center gap-2 pt-1">
                    <button
                      onClick={() => setConfirmAction({ type: 'VERIFY', booking: b })}
                      className="flex-1 py-2 px-3 bg-emerald-600 hover:bg-emerald-500 active:scale-[0.98] text-white font-black rounded-xl text-xs flex items-center justify-center gap-1.5 transition-all shadow-md cursor-pointer"
                    >
                      <Check className="w-4 h-4" />
                      Verify Payment
                    </button>
                    <button
                      onClick={() => setConfirmAction({ type: 'CANCEL', booking: b })}
                      className="py-2 px-3 bg-rose-950 hover:bg-rose-900 border border-rose-800 active:scale-[0.98] text-rose-300 hover:text-white font-bold rounded-xl text-xs flex items-center justify-center gap-1 transition-all cursor-pointer"
                      title="Cancel and release date"
                    >
                      <X className="w-4 h-4" />
                      Cancel
                    </button>
                    <button
                      onClick={() => openDetailModal(b)}
                      className="p-2 bg-gray-900 hover:bg-gray-800 border border-gray-700 text-gray-300 rounded-xl cursor-pointer"
                      title="Inspect full details"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Navigation Tabs */}
        <div className="flex border-b border-gray-800 space-x-2 sm:space-x-4 overflow-x-auto">
          <button
            onClick={() => setActiveTab('bookings')}
            className={`py-3 px-4 text-xs font-bold border-b-2 transition-all whitespace-nowrap cursor-pointer ${
              activeTab === 'bookings'
                ? 'border-amber-400 text-amber-400'
                : 'border-transparent text-gray-400 hover:text-white'
            }`}
          >
            All Bookings ({bookings.length})
          </button>
          <button
            onClick={() => setActiveTab('live')}
            className={`py-3 px-4 text-xs font-bold border-b-2 transition-all whitespace-nowrap cursor-pointer ${
              activeTab === 'live'
                ? 'border-amber-400 text-amber-400'
                : 'border-transparent text-gray-400 hover:text-white'
            }`}
          >
            Today's Public Billboard
          </button>
          <button
            onClick={() => setActiveTab('settings')}
            className={`py-3 px-4 text-xs font-bold border-b-2 transition-all whitespace-nowrap cursor-pointer ${
              activeTab === 'settings'
                ? 'border-amber-400 text-amber-400'
                : 'border-transparent text-gray-400 hover:text-white'
            }`}
          >
            Pricing & UPI Settings
          </button>
        </div>

        {/* TAB 1: ALL BOOKINGS */}
        {activeTab === 'bookings' && (
          <div className="space-y-6">
            {/* Filters Bar */}
            <div className="flex flex-col md:flex-row gap-3 bg-[#121522] border border-gray-800 rounded-2xl p-4">
              <div className="flex-1 relative">
                <Search className="w-4 h-4 text-gray-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search by recipient name, email, booking code (BDAY-XXXXX)..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && loadBookings()}
                  className="w-full bg-gray-900 border border-gray-700 rounded-xl pl-10 pr-4 py-2 text-xs text-white focus:outline-none focus:border-amber-400"
                />
              </div>

              <div className="flex items-center gap-2">
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="bg-gray-900 border border-gray-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none cursor-pointer"
                >
                  <option value="ALL">All Statuses</option>
                  <option value="PENDING_VERIFICATION">Pending Verification</option>
                  <option value="CONFIRMED">Confirmed</option>
                  <option value="PUBLISHED">Published</option>
                  <option value="PENDING_PAYMENT">Pending Payment (10-min)</option>
                  <option value="EXPIRED">Expired</option>
                  <option value="CANCELLED">Cancelled</option>
                </select>

                <input
                  type="date"
                  value={dateFilter}
                  onChange={(e) => setDateFilter(e.target.value)}
                  className="bg-gray-900 border border-gray-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none cursor-pointer"
                />

                {(dateFilter || searchQuery || statusFilter !== 'ALL') && (
                  <button
                    onClick={() => {
                      setDateFilter('');
                      setSearchQuery('');
                      setStatusFilter('ALL');
                    }}
                    className="px-3 py-2 bg-gray-800 hover:bg-gray-700 rounded-xl text-xs text-gray-300 cursor-pointer"
                  >
                    Reset
                  </button>
                )}
              </div>
            </div>

            {/* Bookings Table */}
            {loadingBookings ? (
              <div className="py-16 text-center">
                <Loader2 className="w-8 h-8 animate-spin mx-auto text-amber-400 mb-2" />
                <p className="text-xs text-gray-400">Loading bookings...</p>
              </div>
            ) : bookings.length === 0 ? (
              <div className="py-16 text-center bg-[#121522] border border-gray-800 rounded-2xl p-8">
                <p className="text-sm text-gray-400">No bookings match the current filter.</p>
              </div>
            ) : (
              <div className="overflow-x-auto bg-[#121522] border border-gray-800 rounded-2xl">
                <table className="w-full text-left text-xs text-gray-300">
                  <thead className="bg-gray-900/80 text-[10px] uppercase font-bold text-gray-400 border-b border-gray-800 tracking-wider">
                    <tr>
                      <th className="py-3 px-4">Booking ID</th>
                      <th className="py-3 px-4">Birthday Date</th>
                      <th className="py-3 px-4">Recipient & Message</th>
                      <th className="py-3 px-4">Customer Email</th>
                      <th className="py-3 px-4">Status</th>
                      <th className="py-3 px-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-800/80">
                    {bookings.map((b) => (
                      <tr key={b.id} className="hover:bg-gray-900/40 transition-colors">
                        {/* Booking Code */}
                        <td className="py-3 px-4 whitespace-nowrap">
                          <span className="font-mono font-bold text-amber-300 block">
                            {b.bookingCode}
                          </span>
                          <span className="text-[10px] text-gray-400">
                            ₹{b.amount || 75}
                          </span>
                        </td>

                        {/* Birthday date */}
                        <td className="py-3 px-4 whitespace-nowrap">
                          <span className="font-bold text-white block">
                            {new Date(b.birthdayDate).toLocaleDateString('en-IN', {
                              day: 'numeric',
                              month: 'short',
                              year: 'numeric',
                            })}
                          </span>
                          <span className="text-[10px] text-gray-500 font-mono">
                            {b.birthdayDate}
                          </span>
                        </td>

                        {/* Recipient info & Message */}
                        <td className="py-3 px-4 max-w-xs">
                          <div className="font-bold text-white line-clamp-1">{b.recipientName}</div>
                          <div className="text-[11px] text-gray-400 line-clamp-2 italic mt-0.5">
                            "{b.message}"
                          </div>
                        </td>

                        {/* Customer Email & Sender */}
                        <td className="py-3 px-4 whitespace-nowrap">
                          <span className="text-white block font-mono text-[11px]">
                            {b.customerEmail || '—'}
                          </span>
                          <span className="text-[10px] text-gray-400">
                            Wished by: {b.isAnonymous ? 'Anonymous' : b.senderName || 'Friend'}
                          </span>
                        </td>

                        {/* Status Badges */}
                        <td className="py-3 px-4 whitespace-nowrap">
                          <div className="space-y-1">
                            <span
                              className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                                b.status === 'CONFIRMED'
                                  ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                                  : b.status === 'PUBLISHED'
                                  ? 'bg-purple-500/20 text-purple-300 border border-purple-500/40'
                                  : b.status === 'PENDING_VERIFICATION'
                                  ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 animate-pulse'
                                  : b.status === 'PENDING_PAYMENT'
                                  ? 'bg-blue-500/20 text-blue-300 border border-blue-500/40'
                                  : 'bg-rose-500/20 text-rose-400 border border-rose-500/40'
                              }`}
                            >
                              {b.status.replace('_', ' ')}
                            </span>
                            <div className="text-[9px] text-gray-500">
                              Payment: {b.paymentStatus}
                            </div>
                          </div>
                        </td>

                        {/* Action buttons */}
                        <td className="py-3 px-4 whitespace-nowrap text-right space-x-1.5">
                          {/* Inspect / Edit */}
                          <button
                            onClick={() => openDetailModal(b)}
                            className="px-2.5 py-1 bg-gray-800 hover:bg-gray-700 text-gray-200 rounded-lg text-[11px] font-semibold cursor-pointer"
                          >
                            Details & Edit
                          </button>

                          {/* Quick Verify */}
                          {b.status === 'PENDING_VERIFICATION' && (
                            <button
                              onClick={() => setConfirmAction({ type: 'VERIFY', booking: b })}
                              className="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-lg text-[11px] cursor-pointer"
                            >
                              Verify
                            </button>
                          )}

                          {/* Quick Cancel */}
                          {b.status !== 'CANCELLED' && b.status !== 'EXPIRED' && (
                            <button
                              onClick={() => setConfirmAction({ type: 'CANCEL', booking: b })}
                              className="px-2 py-1 text-rose-400 hover:text-rose-300 rounded-lg text-[11px] cursor-pointer"
                            >
                              Cancel
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* TAB 2: TODAY'S PUBLIC BILLBOARD */}
        {activeTab === 'live' && (
          <div className="space-y-6">
            <div className="bg-[#121522] border border-gray-800 rounded-3xl p-6 sm:p-8 card-shadow space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="text-xl font-black text-white">Today's Public Billboard Dedication</h3>
                  <p className="text-xs text-gray-400 mt-1">
                    Scheduled according to Indian Standard Time (IST). Verified booking for today's date automatically appears on the main homepage.
                  </p>
                </div>
                <Link
                  href="/"
                  target="_blank"
                  className="px-4 py-2.5 bg-amber-400 hover:bg-amber-300 text-gray-950 font-black rounded-xl text-xs flex items-center gap-2 transition-all self-start sm:self-auto"
                >
                  <ExternalLink className="w-4 h-4" />
                  Open Live Homepage
                </Link>
              </div>

              {todayDedication ? (
                <div className="bg-gray-900 border border-gray-700 rounded-2xl p-6 space-y-4">
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <span className="px-3 py-1 bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 rounded-full text-xs font-bold">
                      Status: {todayDedication.status}
                    </span>
                    <span className="font-mono text-xs text-amber-300 font-bold">
                      {todayDedication.bookingCode}
                    </span>
                  </div>

                  <div>
                    <span className="text-xs text-gray-400 uppercase tracking-wider block">Recipient</span>
                    <h4 className="text-2xl font-black text-white">{todayDedication.recipientName}</h4>
                  </div>

                  <div>
                    <span className="text-xs text-gray-400 uppercase tracking-wider block">Birthday Message</span>
                    <blockquote className="text-sm text-gray-200 italic mt-1 bg-gray-950/50 p-4 rounded-xl border border-gray-800">
                      "{todayDedication.message}"
                    </blockquote>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 text-xs border-t border-gray-800">
                    <div>
                      <span className="text-gray-400 block text-[11px]">Wished By</span>
                      <strong className="text-white">
                        {todayDedication.isAnonymous ? 'Anonymous' : todayDedication.senderName || 'Friend'}
                      </strong>
                    </div>
                    <div>
                      <span className="text-gray-400 block text-[11px]">Customer Email</span>
                      <strong className="text-white font-mono">{todayDedication.customerEmail}</strong>
                    </div>
                    <div>
                      <span className="text-gray-400 block text-[11px]">Date (IST)</span>
                      <strong className="text-white">{todayDedication.birthdayDate}</strong>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 pt-3">
                    <button
                      onClick={() => openDetailModal(todayDedication)}
                      className="px-4 py-2 bg-gray-800 hover:bg-gray-700 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                    >
                      <Edit3 className="w-4 h-4" />
                      Edit Message / Content
                    </button>
                    <button
                      onClick={() => setConfirmAction({ type: 'CANCEL', booking: todayDedication })}
                      className="px-4 py-2 bg-rose-950 hover:bg-rose-900 border border-rose-800 text-rose-300 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                      Takedown Dedication
                    </button>
                  </div>
                </div>
              ) : (
                <div className="p-8 text-center bg-gray-900/50 rounded-2xl border border-gray-800 text-gray-400 text-xs">
                  No confirmed dedication for today's date in IST. The default billboard placeholder is active.
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 3: PRICING & UPI SETTINGS */}
        {activeTab === 'settings' && (
          <div className="bg-[#121522] border border-gray-800 rounded-3xl p-6 sm:p-8 card-shadow">
            <div className="mb-6">
              <h3 className="text-xl font-bold text-white">Platform Settings & UPI Configuration</h3>
              <p className="text-xs text-gray-400 mt-1">
                Configure UPI payment receiver address and display settings.
              </p>
            </div>

            {settingsSavedMsg && (
              <div className="mb-6 p-4 rounded-xl bg-emerald-950/80 border border-emerald-800 text-emerald-300 text-xs flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>{settingsSavedMsg}</span>
              </div>
            )}

            <form onSubmit={handleSaveSettings} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Pricing */}
                <div>
                  <label className="text-xs font-bold text-gray-300 block mb-1">
                    Price Per Dedication (INR)
                  </label>
                  <input
                    type="number"
                    value={settings.find((s) => s.key === 'price_inr')?.value || '75'}
                    onChange={(e) => updateSettingState('price_inr', e.target.value)}
                    className="w-full bg-gray-900 border border-gray-700 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-amber-400"
                  />
                  <p className="text-[10px] text-gray-400 mt-1">Standard price is ₹75 per date.</p>
                </div>

                {/* Reservation timeout */}
                <div>
                  <label className="text-xs font-bold text-gray-300 block mb-1">
                    Reservation Timeout (Minutes)
                  </label>
                  <input
                    type="number"
                    value={settings.find((s) => s.key === 'reservation_timeout_minutes')?.value || '10'}
                    onChange={(e) => updateSettingState('reservation_timeout_minutes', e.target.value)}
                    className="w-full bg-gray-900 border border-gray-700 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-amber-400"
                  />
                  <p className="text-[10px] text-gray-400 mt-1">10-minute temporary reservation window.</p>
                </div>

                {/* UPI VPA ID */}
                <div>
                  <label className="text-xs font-bold text-gray-300 block mb-1">
                    UPI VPA ID (Payee UPI Address)
                  </label>
                  <input
                    type="text"
                    value={settings.find((s) => s.key === 'upi_vpa')?.value || ''}
                    onChange={(e) => updateSettingState('upi_vpa', e.target.value)}
                    placeholder="example@upi"
                    className="w-full bg-gray-900 border border-gray-700 rounded-xl px-4 py-2.5 text-xs text-white font-mono focus:outline-none focus:border-amber-400"
                  />
                  <p className="text-[10px] text-gray-400 mt-1">UPI ID encoded into dynamic QR code.</p>
                </div>

                {/* UPI Payee Name */}
                <div>
                  <label className="text-xs font-bold text-gray-300 block mb-1">
                    UPI Payee Display Name
                  </label>
                  <input
                    type="text"
                    value={settings.find((s) => s.key === 'upi_payee_name')?.value || ''}
                    onChange={(e) => updateSettingState('upi_payee_name', e.target.value)}
                    className="w-full bg-gray-900 border border-gray-700 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-amber-400"
                  />
                </div>
              </div>

              {/* UPI Instructions Text */}
              <div>
                <label className="text-xs font-bold text-gray-300 block mb-1">
                  UPI Payment Instructions Text
                </label>
                <textarea
                  rows={3}
                  value={settings.find((s) => s.key === 'upi_instructions')?.value || ''}
                  onChange={(e) => updateSettingState('upi_instructions', e.target.value)}
                  className="w-full bg-gray-900 border border-gray-700 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-amber-400 resize-none"
                />
              </div>

              <div className="pt-4 border-t border-gray-800">
                <button
                  type="submit"
                  disabled={savingSettings}
                  className="px-6 py-3 bg-amber-500 hover:bg-amber-400 text-gray-950 font-black rounded-xl text-xs flex items-center gap-2 transition-all cursor-pointer"
                >
                  {savingSettings ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Save Settings'}
                </button>
              </div>
            </form>
          </div>
        )}
      </div>

      {/* DETAIL / EDIT MODAL */}
      {selectedBooking && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#121522] border border-gray-700 rounded-3xl max-w-2xl w-full p-6 sm:p-8 space-y-6 shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-gray-800 pb-4">
              <div>
                <span className="font-mono text-xs font-bold text-amber-300 block">
                  {selectedBooking.bookingCode}
                </span>
                <h3 className="text-lg font-black text-white">Booking Inspection & Content Moderation</h3>
              </div>
              <button
                onClick={() => setSelectedBooking(null)}
                className="p-1.5 text-gray-400 hover:text-white rounded-lg bg-gray-900"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Read-Only Status & Timestamps */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs bg-gray-900/60 p-4 rounded-2xl border border-gray-800">
              <div>
                <span className="text-gray-400 block text-[10px] uppercase">Booking Status</span>
                <strong className="text-white">{selectedBooking.status}</strong>
              </div>
              <div>
                <span className="text-gray-400 block text-[10px] uppercase">Payment Status</span>
                <strong className="text-white">{selectedBooking.paymentStatus}</strong>
              </div>
              <div>
                <span className="text-gray-400 block text-[10px] uppercase">Amount</span>
                <strong className="text-emerald-400">₹{selectedBooking.amount || 75}</strong>
              </div>
              <div>
                <span className="text-gray-400 block text-[10px] uppercase">Birthday Date</span>
                <strong className="text-amber-300 font-mono">{selectedBooking.birthdayDate}</strong>
              </div>
              <div className="col-span-2">
                <span className="text-gray-400 block text-[10px] uppercase">Customer Email</span>
                <strong className="text-white font-mono">{selectedBooking.customerEmail || 'None'}</strong>
              </div>
              <div className="col-span-2">
                <span className="text-gray-400 block text-[10px] uppercase">Sender / Anonymous</span>
                <strong className="text-white">
                  {selectedBooking.isAnonymous ? 'Anonymous' : selectedBooking.senderName || 'Friend'}
                </strong>
              </div>
            </div>

            {/* Editable Content */}
            <div className="space-y-4">
              <div>
                <label className="text-xs font-bold text-gray-300 block mb-1">
                  Recipient Name (Edit typos)
                </label>
                <input
                  type="text"
                  value={editRecipientName}
                  onChange={(e) => setEditRecipientName(e.target.value)}
                  maxLength={70}
                  className="w-full bg-gray-900 border border-gray-700 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-amber-400"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-gray-300 block mb-1">
                  Dedication Message (Moderate / Clean inappropriate language)
                </label>
                <textarea
                  rows={4}
                  value={editMessage}
                  onChange={(e) => setEditMessage(e.target.value)}
                  maxLength={400}
                  className="w-full bg-gray-900 border border-gray-700 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-amber-400 resize-none"
                />
                <div className="text-[10px] text-gray-400 text-right mt-1">
                  {editMessage.length}/400 characters
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  onClick={handleSaveContentEdit}
                  disabled={savingEdit}
                  className="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-gray-950 font-bold rounded-xl text-xs flex items-center gap-2 cursor-pointer"
                >
                  {savingEdit ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Edit3 className="w-3.5 h-3.5" />}
                  Save Edits
                </button>
              </div>
            </div>

            {/* Primary Action Buttons */}
            <div className="pt-4 border-t border-gray-800 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                {selectedBooking.status === 'PENDING_VERIFICATION' && (
                  <button
                    onClick={() => {
                      setConfirmAction({ type: 'VERIFY', booking: selectedBooking });
                    }}
                    className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-black rounded-xl text-xs flex items-center gap-1.5 cursor-pointer"
                  >
                    <Check className="w-4 h-4" />
                    Verify Payment
                  </button>
                )}
                {selectedBooking.status !== 'CANCELLED' && selectedBooking.status !== 'EXPIRED' && (
                  <button
                    onClick={() => {
                      setConfirmAction({ type: 'CANCEL', booking: selectedBooking });
                    }}
                    className="px-4 py-2 bg-rose-950 hover:bg-rose-900 border border-rose-800 text-rose-300 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                    Cancel Booking & Release Date
                  </button>
                )}
              </div>
              <button
                onClick={() => setSelectedBooking(null)}
                className="px-4 py-2 bg-gray-800 hover:bg-gray-700 text-gray-300 rounded-xl text-xs font-semibold cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* CONFIRMATION DIALOG */}
      {confirmAction && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#121522] border border-gray-700 rounded-2xl max-w-md w-full p-6 space-y-4 shadow-2xl">
            <div className="flex items-center gap-3">
              <div className={`p-2.5 rounded-xl ${
                confirmAction.type === 'VERIFY'
                  ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                  : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
              }`}>
                {confirmAction.type === 'VERIFY' ? (
                  <CheckCircle2 className="w-6 h-6" />
                ) : (
                  <AlertTriangle className="w-6 h-6" />
                )}
              </div>
              <div>
                <h4 className="text-base font-bold text-white">
                  {confirmAction.type === 'VERIFY' ? 'Confirm Payment Verification' : 'Cancel Booking'}
                </h4>
                <p className="text-xs text-gray-400 font-mono">
                  {confirmAction.booking.bookingCode}
                </p>
              </div>
            </div>

            <p className="text-xs text-gray-300 leading-relaxed">
              {confirmAction.type === 'VERIFY'
                ? `Did you verify the incoming payment of ₹75 for ${confirmAction.booking.recipientName}'s birthday on ${confirmAction.booking.birthdayDate}? Marking this verified will confirm the booking.`
                : `Are you sure you want to cancel this booking for ${confirmAction.booking.recipientName}? This will reject the payment and IMMEDIATELY release ${confirmAction.booking.birthdayDate} for other customers.`}
            </p>

            <div className="flex items-center justify-end gap-2.5 pt-2 border-t border-gray-800">
              <button
                onClick={() => setConfirmAction(null)}
                disabled={actionProcessing}
                className="px-4 py-2 bg-gray-800 hover:bg-gray-700 text-gray-300 rounded-xl text-xs font-semibold cursor-pointer"
              >
                Go Back
              </button>
              {confirmAction.type === 'VERIFY' ? (
                <button
                  onClick={() => handleVerifyPayment(confirmAction.booking)}
                  disabled={actionProcessing}
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl text-xs flex items-center gap-1.5 cursor-pointer"
                >
                  {actionProcessing && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                  Confirm Verified
                </button>
              ) : (
                <button
                  onClick={() => handleCancelBooking(confirmAction.booking)}
                  disabled={actionProcessing}
                  className="px-4 py-2 bg-rose-600 hover:bg-rose-500 text-white font-bold rounded-xl text-xs flex items-center gap-1.5 cursor-pointer"
                >
                  {actionProcessing && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                  Yes, Cancel & Release
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
