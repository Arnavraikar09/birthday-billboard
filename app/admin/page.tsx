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
  Flame,
  Award,
  Flag,
  Sparkles,
  ExternalLink,
  ChevronDown,
  Loader2,
  RefreshCw,
} from 'lucide-react';

export default function AdminDashboardPage() {
  const router = useRouter();

  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<any>(null);
  const [activeTab, setActiveTab] = useState<'bookings' | 'live' | 'settings' | 'reports'>('bookings');

  // Stats
  const [stats, setStats] = useState<any>(null);

  // Bookings list state
  const [bookings, setBookings] = useState<any[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [dateFilter, setDateFilter] = useState('');
  const [loadingBookings, setLoadingBookings] = useState(false);

  // Settings state
  const [settings, setSettings] = useState<any[]>([]);
  const [savingSettings, setSavingSettings] = useState(false);
  const [settingsSavedMsg, setSettingsSavedMsg] = useState('');

  // Reports state
  const [reports, setReports] = useState<any[]>([]);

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
    await Promise.all([loadStats(), loadBookings(), loadSettings(), loadReports()]);
    setLoading(false);
  };

  const loadStats = async () => {
    try {
      const res = await fetch('/api/admin/stats');
      if (res.ok) {
        const data = await res.json();
        setStats(data);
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

  const loadReports = async () => {
    try {
      const res = await fetch('/api/admin/reports');
      if (res.ok) {
        const data = await res.json();
        setReports(data.reports || []);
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
  const handleVerifyPayment = async (id: string, action: 'VERIFY' | 'REJECT') => {
    try {
      const res = await fetch(`/api/admin/bookings/${id}/verify-payment`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action }),
      });
      if (res.ok) {
        setActionMsg({ text: `Payment ${action.toLowerCase()}ed successfully!`, type: 'success' });
        loadAllData();
      }
    } catch (e) {
      setActionMsg({ text: 'Failed to update payment status', type: 'error' });
    }
  };

  // Content Approval action
  const handleApproveContent = async (id: string, action: 'APPROVE' | 'REJECT') => {
    let notes = '';
    if (action === 'REJECT') {
      notes = prompt('Please enter the rejection reason for this content:') || 'Guideline violation';
    }

    try {
      const res = await fetch(`/api/admin/bookings/${id}/approve-content`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action, notes }),
      });
      if (res.ok) {
        setActionMsg({ text: `Content ${action.toLowerCase()}d successfully!`, type: 'success' });
        loadAllData();
      }
    } catch (e) {
      setActionMsg({ text: 'Failed to update content approval', type: 'error' });
    }
  };

  // Cancel Booking action
  const handleCancelBooking = async (id: string) => {
    if (!confirm('Are you sure you want to cancel this booking? This will release the slot and promote lower rankings.')) {
      return;
    }
    try {
      const res = await fetch(`/api/admin/bookings/${id}/cancel`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ reason: 'Admin cancelled' }),
      });
      if (res.ok) {
        setActionMsg({ text: 'Booking cancelled and slot released!', type: 'success' });
        loadAllData();
      }
    } catch (e) {
      setActionMsg({ text: 'Failed to cancel booking', type: 'error' });
    }
  };

  // Manual Rank change
  const handleChangeRank = async (id: string, currentRank: number) => {
    const newRank = prompt('Enter new rank (1-5):', String(currentRank || 1));
    if (!newRank) return;

    try {
      const res = await fetch(`/api/admin/bookings/${id}/ranking`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ranking: parseInt(newRank, 10) }),
      });
      if (res.ok) {
        setActionMsg({ text: 'Rank updated!', type: 'success' });
        loadAllData();
      }
    } catch (e) {
      setActionMsg({ text: 'Failed to update rank', type: 'error' });
    }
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

  // Report actions
  const handleReportAction = async (reportId: string, action: 'DISMISS' | 'UNPUBLISH_BOOKING') => {
    try {
      const res = await fetch('/api/admin/reports', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ reportId, action }),
      });
      if (res.ok) {
        setActionMsg({ text: 'Report updated successfully', type: 'success' });
        loadReports();
        loadBookings();
      }
    } catch (e) {
      console.error(e);
    }
  };

  if (loading && !user) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center p-6 text-center">
        <Loader2 className="w-10 h-10 border-4 border-amber-400 border-t-transparent rounded-full animate-spin mb-4" />
        <p className="text-sm text-gray-400">Verifying admin session...</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Top Bar */}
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
            className="p-2.5 bg-gray-900 hover:bg-gray-800 border border-gray-700 text-gray-300 rounded-xl text-xs flex items-center gap-1.5 transition-colors"
            title="Refresh data"
          >
            <RefreshCw className="w-4 h-4" />
            <span className="hidden sm:inline">Refresh</span>
          </button>
          <button
            onClick={handleLogout}
            className="px-3.5 py-2.5 bg-rose-950/60 hover:bg-rose-900 border border-rose-800 text-rose-300 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors"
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
          <button onClick={() => setActionMsg(null)} className="p-1 hover:text-white">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* KPI Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        {/* Revenue */}
        <div className="bg-[#121522] border border-gray-800 rounded-2xl p-4 card-shadow">
          <div className="text-[11px] font-bold uppercase text-gray-400 mb-1 flex items-center gap-1">
            <IndianRupee className="w-3.5 h-3.5 text-emerald-400" />
            Total Revenue
          </div>
          <div className="text-2xl font-black text-emerald-400">
            ₹{stats?.totalRevenue ?? 0}
          </div>
          <p className="text-[10px] text-gray-400 mt-1">Verified UPI collections</p>
        </div>

        {/* Pending Payment Reviews */}
        <div className="bg-[#121522] border border-gray-800 rounded-2xl p-4 card-shadow">
          <div className="text-[11px] font-bold uppercase text-gray-400 mb-1 flex items-center gap-1">
            <Clock className="w-3.5 h-3.5 text-amber-400" />
            Verify Payments
          </div>
          <div className="text-2xl font-black text-amber-400">
            {stats?.pendingPaymentReview ?? 0}
          </div>
          <p className="text-[10px] text-gray-400 mt-1">UTRs awaiting review</p>
        </div>

        {/* Pending Content Approvals */}
        <div className="bg-[#121522] border border-gray-800 rounded-2xl p-4 card-shadow">
          <div className="text-[11px] font-bold uppercase text-gray-400 mb-1 flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-rose-400" />
            Content Reviews
          </div>
          <div className="text-2xl font-black text-rose-400">
            {stats?.pendingContentApproval ?? 0}
          </div>
          <p className="text-[10px] text-gray-400 mt-1">Dedications to moderate</p>
        </div>

        {/* Live Approved */}
        <div className="bg-[#121522] border border-gray-800 rounded-2xl p-4 card-shadow">
          <div className="text-[11px] font-bold uppercase text-gray-400 mb-1 flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5 text-purple-400" />
            Approved & Live
          </div>
          <div className="text-2xl font-black text-purple-400">
            {stats?.approvedCount ?? 0}
          </div>
          <p className="text-[10px] text-gray-400 mt-1">Published dedications</p>
        </div>

        {/* Pending Reports */}
        <div className="bg-[#121522] border border-gray-800 rounded-2xl p-4 card-shadow col-span-2 lg:col-span-1">
          <div className="text-[11px] font-bold uppercase text-gray-400 mb-1 flex items-center gap-1">
            <Flag className="w-3.5 h-3.5 text-rose-400" />
            Flagged Reports
          </div>
          <div className="text-2xl font-black text-white">
            {stats?.pendingReportsCount ?? 0}
          </div>
          <p className="text-[10px] text-gray-400 mt-1">Community takedown flags</p>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex border-b border-gray-800 space-x-2 sm:space-x-4 overflow-x-auto">
        <button
          onClick={() => setActiveTab('bookings')}
          className={`py-3 px-4 text-xs font-bold border-b-2 transition-all whitespace-nowrap ${
            activeTab === 'bookings'
              ? 'border-amber-400 text-amber-400'
              : 'border-transparent text-gray-400 hover:text-white'
          }`}
        >
          Bookings & Payments ({bookings.length})
        </button>
        <button
          onClick={() => setActiveTab('live')}
          className={`py-3 px-4 text-xs font-bold border-b-2 transition-all whitespace-nowrap ${
            activeTab === 'live'
              ? 'border-amber-400 text-amber-400'
              : 'border-transparent text-gray-400 hover:text-white'
          }`}
        >
          Today's Billboard Live Slots
        </button>
        <button
          onClick={() => setActiveTab('settings')}
          className={`py-3 px-4 text-xs font-bold border-b-2 transition-all whitespace-nowrap ${
            activeTab === 'settings'
              ? 'border-amber-400 text-amber-400'
              : 'border-transparent text-gray-400 hover:text-white'
          }`}
        >
          Site Settings & Pricing / UPI Config
        </button>
        <button
          onClick={() => setActiveTab('reports')}
          className={`py-3 px-4 text-xs font-bold border-b-2 transition-all whitespace-nowrap ${
            activeTab === 'reports'
              ? 'border-amber-400 text-amber-400'
              : 'border-transparent text-gray-400 hover:text-white'
          }`}
        >
          Reported Content ({reports.filter((r) => r.status === 'PENDING').length})
        </button>
      </div>

      {/* TAB 1: BOOKINGS & PAYMENTS */}
      {activeTab === 'bookings' && (
        <div className="space-y-6">
          {/* Filters Bar */}
          <div className="flex flex-col md:flex-row gap-3 bg-[#121522] border border-gray-800 rounded-2xl p-4">
            <div className="flex-1 relative">
              <Search className="w-4 h-4 text-gray-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search by recipient name, code (BDAY-XXXXX), or UTR..."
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
                <option value="PENDING_APPROVAL">Pending Review (Paid)</option>
                <option value="PENDING_PAYMENT">Pending Payment</option>
                <option value="APPROVED">Approved / Live</option>
                <option value="REJECTED">Rejected</option>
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
                  className="px-3 py-2 bg-gray-800 hover:bg-gray-700 rounded-xl text-xs text-gray-300"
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
                    <th className="py-3 px-4">Booking</th>
                    <th className="py-3 px-4">Birthday</th>
                    <th className="py-3 px-4">Recipient & Message</th>
                    <th className="py-3 px-4">Payment & UTR</th>
                    <th className="py-3 px-4">Rank / Status</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-800/80">
                  {bookings.map((b) => (
                    <tr key={b.id} className="hover:bg-gray-900/40 transition-colors">
                      {/* Code & sender */}
                      <td className="py-3 px-4 whitespace-nowrap">
                        <span className="font-mono font-bold text-amber-300 block">
                          {b.bookingCode}
                        </span>
                        <span className="text-[10px] text-gray-400">
                          {b.isAnonymous ? 'Anon' : b.senderName || 'Friend'}
                        </span>
                      </td>

                      {/* Birthday date */}
                      <td className="py-3 px-4 whitespace-nowrap">
                        <span className="font-bold text-white block">
                          {new Date(b.birthdayDate).toLocaleDateString('en-IN', {
                            day: 'numeric',
                            month: 'short',
                          })}
                        </span>
                        <span className="text-[10px] text-gray-400">₹{b.amount}</span>
                      </td>

                      {/* Recipient info & photos */}
                      <td className="py-3 px-4 max-w-xs">
                        <div className="font-bold text-white line-clamp-1">{b.recipientName}</div>
                        <div className="text-[10px] font-semibold text-rose-300 line-clamp-1">
                          {b.customHeading || b.headingTemplate}
                        </div>
                        <div className="text-[11px] text-gray-400 line-clamp-2 italic mt-0.5">
                          "{b.message}"
                        </div>
                        {b.photos?.length > 0 && (
                          <div className="flex gap-1 mt-1.5">
                            {b.photos.map((p: string, i: number) => (
                              <a
                                key={i}
                                href={p}
                                target="_blank"
                                rel="noreferrer"
                                className="w-7 h-7 rounded border border-gray-700 overflow-hidden hover:opacity-80"
                              >
                                <img src={p} alt="" className="w-full h-full object-cover" />
                              </a>
                            ))}
                          </div>
                        )}
                      </td>

                      {/* Payment & UTR */}
                      <td className="py-3 px-4 whitespace-nowrap">
                        {b.paymentUtr ? (
                          <div>
                            <span className="text-[10px] font-mono font-bold text-white block">
                              UTR: {b.paymentUtr}
                            </span>
                            <span
                              className={`inline-block px-2 py-0.5 rounded text-[10px] font-bold mt-1 ${
                                b.paymentStatus === 'VERIFIED'
                                  ? 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                                  : b.paymentStatus === 'SUBMITTED'
                                  ? 'bg-amber-950 text-amber-300 border border-amber-800'
                                  : 'bg-rose-950 text-rose-400'
                              }`}
                            >
                              {b.paymentStatus}
                            </span>
                          </div>
                        ) : (
                          <span className="text-[10px] text-gray-500 italic">No UTR yet</span>
                        )}

                        {b.paymentScreenshot && (
                          <a
                            href={b.paymentScreenshot}
                            target="_blank"
                            rel="noreferrer"
                            className="text-[10px] text-amber-400 underline block mt-1"
                          >
                            View Screenshot
                          </a>
                        )}
                      </td>

                      {/* Rank & Status */}
                      <td className="py-3 px-4 whitespace-nowrap">
                        <div className="flex items-center gap-1.5 mb-1">
                          <span className="font-bold text-white">
                            {b.ranking ? `Rank #${b.ranking}` : 'No rank'}
                          </span>
                          <button
                            onClick={() => handleChangeRank(b.id, b.ranking || 1)}
                            className="text-[9px] text-gray-400 hover:text-amber-300 underline"
                          >
                            Edit
                          </button>
                        </div>
                        <span
                          className={`inline-block px-2 py-0.5 rounded-full text-[9px] font-bold ${
                            b.status === 'APPROVED'
                              ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                              : b.status === 'PENDING_APPROVAL'
                              ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                              : b.status === 'PENDING_PAYMENT'
                              ? 'bg-blue-500/20 text-blue-300 border border-blue-500/40'
                              : 'bg-rose-500/20 text-rose-400'
                          }`}
                        >
                          {b.status}
                        </span>
                      </td>

                      {/* Action buttons */}
                      <td className="py-3 px-4 whitespace-nowrap text-right space-x-1.5">
                        {/* Verify Payment button */}
                        {b.paymentStatus === 'SUBMITTED' && (
                          <button
                            onClick={() => handleVerifyPayment(b.id, 'VERIFY')}
                            className="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-lg text-[10px]"
                            title="Confirm payment received in bank"
                          >
                            Verify Pay
                          </button>
                        )}

                        {/* Content approval button */}
                        {b.approvalStatus === 'PENDING' && (
                          <button
                            onClick={() => handleApproveContent(b.id, 'APPROVE')}
                            className="px-2.5 py-1 bg-amber-500 hover:bg-amber-400 text-gray-950 font-bold rounded-lg text-[10px]"
                          >
                            Approve Content
                          </button>
                        )}

                        {/* Direct link if approved */}
                        {b.status === 'APPROVED' && (
                          <Link
                            href={`/d/${b.slug}`}
                            target="_blank"
                            className="p-1.5 text-gray-400 hover:text-amber-400 inline-block"
                            title="View Public Page"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                          </Link>
                        )}

                        {/* Reject content */}
                        {b.status !== 'REJECTED' && b.status !== 'CANCELLED' && (
                          <button
                            onClick={() => handleApproveContent(b.id, 'REJECT')}
                            className="p-1.5 text-gray-400 hover:text-rose-400 inline-block"
                            title="Reject Content"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        )}

                        {/* Cancel booking */}
                        {b.status !== 'CANCELLED' && (
                          <button
                            onClick={() => handleCancelBooking(b.id)}
                            className="text-[10px] text-rose-400 hover:underline inline-block ml-1"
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

      {/* TAB 2: TODAY'S BILLBOARD LIVE SLOTS */}
      {activeTab === 'live' && (
        <div className="space-y-6">
          <div className="bg-[#121522] border border-gray-800 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-white mb-2">Live Billboard Slots for Today</h3>
            <p className="text-xs text-gray-400 mb-6">
              Shows active dedications holding spots #1 through #5 on today's homepage billboard.
            </p>

            {stats?.todaySlots?.length === 0 ? (
              <p className="text-xs text-gray-400 italic">No bookings registered for today yet.</p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {stats?.todaySlots?.map((slot: any) => (
                  <div
                    key={slot.id}
                    className="bg-gray-900 border border-gray-700 rounded-2xl p-4 card-shadow space-y-3"
                  >
                    <div className="flex items-center justify-between">
                      <span className="px-2.5 py-1 rounded bg-amber-400 text-gray-950 font-black text-xs">
                        #{slot.ranking || 1} Slot
                      </span>
                      <span className="text-[10px] font-mono text-gray-400">{slot.bookingCode}</span>
                    </div>
                    <div>
                      <h4 className="text-base font-bold text-white">{slot.recipientName}</h4>
                      <p className="text-xs text-rose-300 font-semibold">{slot.headingTemplate}</p>
                    </div>
                    <p className="text-xs text-gray-300 italic line-clamp-2">"{slot.message}"</p>
                    <div className="pt-2 border-t border-gray-800 flex items-center justify-between text-xs">
                      <span className="text-[11px] text-gray-400">{slot.status}</span>
                      <Link
                        href={`/d/${slot.slug}`}
                        target="_blank"
                        className="text-amber-400 font-bold hover:underline"
                      >
                        Open Billboard
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 3: SITE SETTINGS & PRICING / UPI CONFIG */}
      {activeTab === 'settings' && (
        <div className="bg-[#121522] border border-gray-800 rounded-3xl p-6 sm:p-8 card-shadow">
          <div className="mb-6">
            <h3 className="text-xl font-bold text-white">Platform Settings & UPI Configuration</h3>
            <p className="text-xs text-gray-400 mt-1">
              Changes saved here take effect immediately across all customer pages without modifying code.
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
                  value={settings.find((s) => s.key === 'price_inr')?.value || '99'}
                  onChange={(e) => updateSettingState('price_inr', e.target.value)}
                  className="w-full bg-gray-900 border border-gray-700 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-amber-400"
                />
                <p className="text-[10px] text-gray-400 mt-1">Amount charged per billboard slot.</p>
              </div>

              {/* Slots per day */}
              <div>
                <label className="text-xs font-bold text-gray-300 block mb-1">
                  Maximum Slots Per Day
                </label>
                <input
                  type="number"
                  value={settings.find((s) => s.key === 'max_slots_per_day')?.value || '5'}
                  onChange={(e) => updateSettingState('max_slots_per_day', e.target.value)}
                  className="w-full bg-gray-900 border border-gray-700 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-amber-400"
                />
                <p className="text-[10px] text-gray-400 mt-1">Standard limit is 5 slots per calendar date.</p>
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
                <p className="text-[10px] text-gray-400 mt-1">Minutes user has to enter UTR before slot expires.</p>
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
                  placeholder="roastandtoast@upi"
                  className="w-full bg-gray-900 border border-gray-700 rounded-xl px-4 py-2.5 text-xs text-white font-mono focus:outline-none focus:border-amber-400"
                />
                <p className="text-[10px] text-gray-400 mt-1">Your merchant or business UPI ID.</p>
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

              {/* Optional Custom QR image */}
              <div>
                <label className="text-xs font-bold text-gray-300 block mb-1">
                  Custom Static QR Image URL (Optional)
                </label>
                <input
                  type="text"
                  value={settings.find((s) => s.key === 'upi_qr_image')?.value || ''}
                  onChange={(e) => updateSettingState('upi_qr_image', e.target.value)}
                  placeholder="Leave blank to use automatic dynamic QR"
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

            {/* Homepage Headlines */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-gray-300 block mb-1">
                  Homepage Main Headline
                </label>
                <input
                  type="text"
                  value={settings.find((s) => s.key === 'hero_headline')?.value || ''}
                  onChange={(e) => updateSettingState('hero_headline', e.target.value)}
                  className="w-full bg-gray-900 border border-gray-700 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-amber-400"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-gray-300 block mb-1">
                  Announcement Banner Text
                </label>
                <input
                  type="text"
                  value={settings.find((s) => s.key === 'announcement_banner')?.value || ''}
                  onChange={(e) => updateSettingState('announcement_banner', e.target.value)}
                  className="w-full bg-gray-900 border border-gray-700 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-amber-400"
                />
              </div>
            </div>

            {/* Toggles */}
            <div className="flex flex-wrap gap-6 pt-2">
              <label className="flex items-center gap-2 cursor-pointer text-xs text-gray-300 font-medium">
                <input
                  type="checkbox"
                  checked={settings.find((s) => s.key === 'archive_enabled')?.value === 'true'}
                  onChange={(e) => updateSettingState('archive_enabled', String(e.target.checked))}
                  className="w-4 h-4 rounded text-amber-500 bg-gray-900 border-gray-700"
                />
                Public Archive Enabled
              </label>

              <label className="flex items-center gap-2 cursor-pointer text-xs text-gray-300 font-medium">
                <input
                  type="checkbox"
                  checked={settings.find((s) => s.key === 'announcement_banner_enabled')?.value === 'true'}
                  onChange={(e) => updateSettingState('announcement_banner_enabled', String(e.target.checked))}
                  className="w-4 h-4 rounded text-amber-500 bg-gray-900 border-gray-700"
                />
                Show Announcement Banner
              </label>

              <label className="flex items-center gap-2 cursor-pointer text-xs text-gray-300 font-medium">
                <input
                  type="checkbox"
                  checked={settings.find((s) => s.key === 'auto_publish_on_date')?.value === 'true'}
                  onChange={(e) => updateSettingState('auto_publish_on_date', String(e.target.checked))}
                  className="w-4 h-4 rounded text-amber-500 bg-gray-900 border-gray-700"
                />
                Auto-Publish On Birthday Date
              </label>
            </div>

            <div className="pt-4 border-t border-gray-800">
              <button
                type="submit"
                disabled={savingSettings}
                className="px-6 py-3 bg-amber-500 hover:bg-amber-400 text-gray-950 font-black rounded-xl text-xs flex items-center gap-2 transition-all"
              >
                {savingSettings ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Save All Settings'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* TAB 4: REPORTED CONTENT */}
      {activeTab === 'reports' && (
        <div className="space-y-4">
          <div className="bg-[#121522] border border-gray-800 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-white mb-1">Community Takedown Reports</h3>
            <p className="text-xs text-gray-400 mb-6">
              Review flagged dedications submitted by visitors or subjects.
            </p>

            {reports.length === 0 ? (
              <p className="text-xs text-gray-400 italic">No reports submitted yet.</p>
            ) : (
              <div className="space-y-3">
                {reports.map((r) => (
                  <div
                    key={r.id}
                    className="bg-gray-900 border border-gray-800 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 text-[10px] font-bold">
                          {r.reason}
                        </span>
                        <span className="text-[10px] text-gray-400">
                          Status: <strong className="text-white">{r.status}</strong>
                        </span>
                      </div>
                      <h4 className="text-sm font-bold text-white">
                        Dedication for: {r.booking?.recipientName} ({r.booking?.bookingCode})
                      </h4>
                      {r.details && (
                        <p className="text-xs text-gray-400 italic">"{r.details}"</p>
                      )}
                    </div>

                    {r.status === 'PENDING' && (
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleReportAction(r.id, 'DISMISS')}
                          className="px-3 py-1.5 bg-gray-800 hover:bg-gray-700 text-xs font-semibold text-gray-300 rounded-lg"
                        >
                          Dismiss
                        </button>
                        <button
                          onClick={() => handleReportAction(r.id, 'UNPUBLISH_BOOKING')}
                          className="px-3 py-1.5 bg-rose-600 hover:bg-rose-500 text-xs font-bold text-white rounded-lg"
                        >
                          Takedown & Unpublish
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
