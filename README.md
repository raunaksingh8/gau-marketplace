# GAU Marketplace

**Swasth Pashu, Khushal Kisan**

A modern, responsive React + Vite digital marketplace for buying and selling animal fodder, agricultural residue, and verified livestock across Bihar.

---

## Project Overview

**GAU Marketplace** connects dairy farmers, gaushalas, and livestock owners directly with fodder growers, Farmer Producer Organizations (FPOs), and agricultural residue suppliers. The platform enables transparent per-unit pricing, district- and distance-based seller matching, enquiry negotiation, and end-to-end order tracking in a bilingual (English & Hindi) interface.

> **Current Phase:** Frontend-only interactive prototype powered by realistic mock data and browser `localStorage` persistence.

---

## Key Features

- **Public Marketplace & Landing Experience:** Hero search with district selector, 8 fodder/livestock categories, featured listings, nearby verified sellers, and informational pages.
- **Smart Filtering & Distance Matching:** Filter by search query, category, Bihar district, max price, distance radius (`10 km`, `20 km`, `50 km`, or custom km), stock/delivery availability, and sort by nearest distance or price.
- **Bilingual Support:** Instant English / Hindi (`हिंदी`) language switcher, structured for adding regional languages (e.g., Bhojpuri, Maithili).
- **Interactive Workflows:** Wishlist saving, product image gallery, WhatsApp/contact seller actions, enquiry submission & seller replies, and full order lifecycle tracking (`Pending` → `Confirmed` → `Processing` → `Ready for Pickup` → `Out for Delivery` → `Delivered` / `Cancelled`).
- **Demo Persistence & Reset:** All changes persist in `localStorage` with a one-click **Reset Demo Data** option.

---

## User Modules

### 1. Buyer Module (`/buyer`)
- **Overview:** KPI cards (Total Orders, Active Orders, Pending Enquiries, Saved Products), recent orders, nearby sellers, and recommended listings.
- **Explore Marketplace:** Full search, distance matching, and comparison.
- **My Enquiries & My Orders:** Track sent enquiries, seller replies, and order statuses with simulated cancellation/receipt actions.
- **Saved Products, Profile & Settings:** Manage wishlist, farm/herd details, and language/notification preferences.

### 2. Seller Module (`/seller`)
- **Overview:** KPI cards (Total Listings, Active Listings, Total Orders, Pending Enquiries, Total Sales).
- **Add Product:** Complete fodder & conditional livestock listing form (Animal Type, Breed, Age, Gender, Health Details) with image upload previews.
- **My Listings:** Edit prices/stock, toggle active/inactive status, or delete listings.
- **Orders Received, Buyer Enquiries & Sales History:** Update order statuses, reply to buyer enquiries, and view category revenue charts.

### 3. Admin Module (`/admin`)
- **Dashboard Analytics:** KPIs and Recharts visualizations (monthly orders, monthly revenue, buyer vs. seller distribution, district-wise listings, category distribution).
- **Seller & Buyer Management:** Verify, approve, reject, block, or activate user accounts.
- **Product, Category, Order & Location Management:** Moderate listings, override order statuses, and inspect district-level trade across 10 Bihar districts.
- **Reports, Revenue & Complaints:** District-wise GMV tables/charts and complaint ticket status management (`Open`, `In Progress`, `Resolved`).

---

## Technology Stack

- **Frontend Framework:** React 18 + Vite 6 (JavaScript)
- **Routing:** React Router DOM v7
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Icons:** Lucide React
- **Animations:** Framer Motion
- **Charts:** Recharts
- **State & Persistence:** React Context API + `localStorage`

---

## Project Directory Structure

```text
Gau/
├── .gitignore
├── README.md
└── frontend/
    ├── index.html
    ├── package.json
    ├── package-lock.json
    ├── vite.config.js
    └── src/
        ├── components/
        │   ├── common/          # Modal, StatCard, StatusBadge, ToastContainer, EmptyState, ImageWithFallback
        │   ├── layout/          # Navbar, Footer, PublicLayout, DashboardLayout
        │   └── marketplace/     # ProductCard, ProductDetailModal, OrderModal, EnquiryModal
        ├── context/             # AppContext.jsx (global state & CRUD actions)
        ├── data/                # mockUsers.js, mockProducts.js, mockOrders.js, mockEnquiries.js, mockComplaints.js
        ├── pages/
        │   ├── admin/           # AdminOverview, AdminSellers, AdminBuyers, AdminProducts, AdminCategories, AdminOrders, AdminLocations, AdminReports, AdminComplaints
        │   ├── auth/            # LoginPage, RegisterPage
        │   ├── buyer/           # BuyerOverview, BuyerOrders, BuyerEnquiries, BuyerSaved
        │   ├── common/          # UserProfilePage, UserSettingsPage
        │   ├── public/          # HomePage, MarketplacePage, FodderCategoriesPage, LivestockPage, HowItWorksPage, AboutPage, ContactPage
        │   └── seller/          # SellerOverview, AddProductPage, SellerListings, SellerOrders, SellerEnquiries, SellerSalesHistory
        ├── routes/              # App.jsx (public & role-protected routes)
        ├── services/            # mockAuth.js, mockStorage.js
        ├── styles/              # index.css (Tailwind v4 theme tokens)
        ├── utils/               # constants.js, formatters.js, translations/ (en.js, hi.js)
        └── main.jsx
```

---

## Installation & Running Locally

### Prerequisites
- Node.js v18+ (tested on Node v22.12.0)
- npm v9+

### Installation
```bash
cd frontend
npm install
```

### Development Server
```bash
npm run dev
```
Open the local URL printed by Vite (typically `http://localhost:5173`).

### Production Build
```bash
npm run build
```
Preview the production build locally:
```bash
npm run preview
```

---

## Demo Login Credentials

Use the role-selection screen at `/login` or sign in manually with these frontend-only demo accounts:

| Role | Email | Password |
| :--- | :--- | :--- |
| **Buyer** | `buyer@gau.in` | `buyer123` |
| **Seller** | `seller@gau.in` | `seller123` |
| **Admin** | `admin@gau.in` | `admin123` |

---

## Current Architecture & Future Backend Scope

- **Current Architecture:** All data mutations (listings, orders, enquiries, user approvals, complaints) are handled in `AppContext.jsx` and persisted via `src/services/mockStorage.js` in browser `localStorage`.
- **Future Backend Integration Scope:**
  - Replace `mockStorage.js` and `mockAuth.js` with REST/GraphQL API clients and JWT/OTP authentication.
  - Connect to a relational database (PostgreSQL / Supabase) for users, listings, orders, and audit logs.
  - Integrate cloud object storage (S3 / Cloudinary) for product/livestock photos and videos.
  - Add real-time GPS distance calculation, payment gateway (UPI/Razorpay), and WhatsApp Business API notifications.
