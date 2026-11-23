
# HappyBirthdayBeta — The Digital Birthday Billboard 🎂🔥

A complete, production-ready birthday dedication web platform built with **₹0 initial investment**. Friends can dedicate a public digital billboard spot to playfully roast, celebrate, and tease their friends on their birthday with custom roast headlines, photo galleries, and viral WhatsApp sharing.

---

## 🌟 Key Features

### 1. Customer Experience & Journey
- **Visit:** High-energy homepage featuring **Today's Birthday Wall of Honor**, spotlighting **Rank #1 (Golden Crown)** and **Ranks #2–#5** cards.
- **Create:** Intuitive mobile-first creation studio (`/book`) with:
  - Live date availability indicator (tracks active 5-slot daily capacity in real-time).
  - Ready-made hilarious roast headline templates or custom roast titles.
  - Character counter for personalized messages.
  - Multi-photo upload (up to 4 images with preview and remove controls).
  - Anonymous dedication toggle ("A Secret Admirer").
- **Live Preview:** Side-by-side (desktop) and tabbed (mobile) live billboard preview that updates in real time as the user types.
- **Pay:** Direct bank-to-bank UPI payment without payment gateway intermediaries:
  - Generates dynamic scannable QR code (`upi://pay`).
  - Mobile "Tap to Pay via UPI App" intent launcher (Google Pay, PhonePe, Paytm, BHIM).
  - 10-minute slot reservation countdown hold with real-time expiry.
  - 12-digit transaction reference (UTR) submission and duplicate payment prevention.
  - Optional payment screenshot upload.
- **Publish & Viral Sharing:** Unique permanent shareable URL (`/d/[slug]`) with:
  - Animated multi-cannon confetti explosion on page load.
  - One-click WhatsApp sharing with pre-filled message and link.
  - Native Web Share API + copy link with visual feedback.
  - Community safety reporting modal.
- **Wall of Fame Archive (`/archive`):** Searchable and filterable archive of past billboard celebrations by recipient name, sender, or date.
- **Supporting Pages:** Complete `/faq`, `/contact`, `/content-guidelines`, `/terms`, `/privacy`, and `/refund-policy`.

---

### 2. Business Logic & Billboard Ranking Engine
- **Capacity:** Maximum 5 dedications per calendar date (fully configurable in Admin).
- **First-Come-First-Served:** Verified bookings secure ranks in order of clearance.
- **#1 Crown Spotlight:** Rank 1 gets the prime golden spotlight card on the homepage.
- **Automatic Cascade Promotion:** If a reservation expires, is rejected, or cancelled, subsequent bookings automatically move up in ranking.
- **Ranking Lock:** Rankings lock at 00:00 when the birthday date begins.
- **Dual Verification Gate:** Requires both **Payment Verification** (UTR checked against bank credits) and **Content Approval** before publishing.

---

### 3. Master Admin Dashboard (`/admin`)
- **Protected Authentication:** Secure JWT cookie session with bcrypt password hashing.
- **KPI Metrics:** Total Revenue (₹), Total Bookings, Pending Payment Reviews, Pending Content Approvals, Active Live Slots, and Flagged Reports.
- **Bookings Management:** Filter by date, status (`PENDING_APPROVAL`, `APPROVED`, `PENDING_PAYMENT`, `EXPIRED`, `CANCELLED`), or search by name, UTR, or booking code.
  - One-click **Verify Payment** / **Reject Payment**.
  - One-click **Approve Content** / **Reject Content** (with feedback reason).
  - Manual **Rank Adjustment** (1–5) and **Cancel / Release Slot**.
- **Live Billboard Slots:** Real-time view of today's active slots and rankings.
- **Site Settings & Customization:** Modify pricing (₹), slot capacity, reservation timeout (mins), UPI VPA address, payee name, QR code, headlines, announcement banner, and archive toggle **without touching any source code**.
- **Reported Content Moderation:** Review flagged dedications, dismiss reports, or immediately unpublish and takedown violating content.

---

## 🛠️ Technology Stack (₹0 Cost Architecture)

| Layer | Technology | Free Tier / ₹0 Cost Justification |
| :--- | :--- | :--- |
| **Framework** | **Next.js 14 (App Router) + TypeScript** | React Server Components, API route handlers, full-stack in one codebase. |
| **Styling** | **Tailwind CSS + Lucide Icons + Canvas Confetti** | Mobile-first responsive UI with zero external UI subscription fees. |
| **Database** | **SQLite with Prisma ORM** (swappable to PostgreSQL) | Zero setup fee, runs out of the box locally or with persistent volume; easily switch to Neon/Supabase free-tier PostgreSQL via `DATABASE_URL`. |
| **Authentication** | **HTTP-Only JWT Cookie + Bcrypt** | No third-party SaaS limits (Clerk/Auth0 paywalls avoided). |
| **Payment Flow** | **Dynamic UPI QR (`upi://pay`)** | 0% gateway fees, 100% direct bank-to-bank settlement. |

---

## 🚀 Quick Start Guide

### 1. Requirements
- Node.js 18+ (tested on Node v20/v24)
- npm or yarn

### 2. Installation
```bash
# Clone or navigate to the project directory
cd birthday-billboard

# Install dependencies
npm install

# Initialize database schema
npx prisma db push

# Seed default settings, admin user, and sample live data
node scripts/seed.js
```

### 3. Running Locally
```bash
# Start development server
npm run dev

# Or build and run production server
npm run build
npm run start
```
Open **[http://localhost:3000](http://localhost:3000)** in your browser!

### 4. Default Admin Credentials
- **URL:** [http://localhost:3000/admin/login](http://localhost:3000/admin/login)
- **Username:** `admin`
- **Password:** `Admin@12345`

*(You can change the credentials, display name, and password anytime directly in the database or via script)*.

---

## 💳 UPI Provider Guidelines & Best Practices

1. **Personal UPI (P2P):**
   - Personal UPI IDs (e.g. `yourname@okhdfcbank`) work directly, but Indian banks cap daily P2P transactions to ~10–20 per day.
2. **Recommended Free Business UPI (P2M):**
   - Set up a free **Google Pay for Business**, **PhonePe for Business**, or **Paytm for Business** account.
   - Cost: **₹0 setup fee, 0% MDR**.
   - Benefits: Unlimited daily transactions, branded payee name on QR, and instant audio/push notifications for verified credits.
3. **Updating Payment Details:**
   - Go to `/admin` -> **Site Settings & Pricing / UPI Config** -> Enter your VPA ID (e.g., `mybusiness@upi`) and Payee Name -> Click **Save All Settings**.

---

## 🧪 Automated End-to-End Test Suite

Run the comprehensive test script to verify all 12 key completion criteria:
```bash
node scripts/test-flows.js
```

Tests cover:
1. Homepage & live billboard rendering
2. Date slot availability calculation
3. Booking creation with 10-minute reservation hold
4. Dynamic QR code & UPI intent generation
5. UTR submission & status transition
6. Duplicate UTR protection
7. Admin authentication & session security
8. Admin payment verification
9. Admin content approval & publication
10. Public dedication page with confetti & WhatsApp viral share tools
11. Community safety reporting
12. Dynamic admin settings modification without code changes

---

## 🌐 Free Zero-Cost Deployment Options

1. **Render.com / Railway / Fly.io (Free Tier):**
   - Push repository to GitHub.
   - Create a Web Service pointing to `npm run build` and `npm run start`.
   - Set environment variables (`DATABASE_URL`, `JWT_SECRET`, `NEXT_PUBLIC_APP_URL`).
2. **Vercel + Supabase / Neon (Free Tier):**
   - Create a free PostgreSQL database on Neon.tech or Supabase.com.
   - Change `provider = "postgresql"` in `prisma/schema.prisma`.
   - Deploy to Vercel with zero server costs!
