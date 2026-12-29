import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Store,
  MessageSquare,
  ShoppingBag,
  Heart,
  User,
  Settings,
  PlusCircle,
  Package,
  TrendingUp,
  Users,
  ShieldCheck,
  Tags,
  MapPin,
  BarChart3,
  IndianRupee,
  AlertTriangle,
} from 'lucide-react';
import { AppProvider, useApp } from '../context/AppContext';
import ToastContainer from '../components/common/ToastContainer';
import PublicLayout from '../components/layout/PublicLayout';
import DashboardLayout from '../components/layout/DashboardLayout';

// Public & Auth Pages
import HomePage from '../pages/public/HomePage';
import MarketplacePage from '../pages/public/MarketplacePage';
import FodderCategoriesPage from '../pages/public/FodderCategoriesPage';
import LivestockPage from '../pages/public/LivestockPage';
import HowItWorksPage from '../pages/public/HowItWorksPage';
import AboutPage from '../pages/public/AboutPage';
import ContactPage from '../pages/public/ContactPage';
import LoginPage from '../pages/auth/LoginPage';
import RegisterPage from '../pages/auth/RegisterPage';

// Shared Dashboard Pages
import UserProfilePage from '../pages/common/UserProfilePage';
import UserSettingsPage from '../pages/common/UserSettingsPage';

// Buyer Pages
import BuyerOverview from '../pages/buyer/BuyerOverview';
import BuyerOrders from '../pages/buyer/BuyerOrders';
import BuyerEnquiries from '../pages/buyer/BuyerEnquiries';
import BuyerSaved from '../pages/buyer/BuyerSaved';

// Seller Pages
import SellerOverview from '../pages/seller/SellerOverview';
import AddProductPage from '../pages/seller/AddProductPage';
import SellerListings from '../pages/seller/SellerListings';
import SellerOrders from '../pages/seller/SellerOrders';
import SellerEnquiries from '../pages/seller/SellerEnquiries';
import SellerSalesHistory from '../pages/seller/SellerSalesHistory';

// Admin Pages
import AdminOverview from '../pages/admin/AdminOverview';
import AdminSellers from '../pages/admin/AdminSellers';
import AdminBuyers from '../pages/admin/AdminBuyers';
import AdminProducts from '../pages/admin/AdminProducts';
import AdminCategories from '../pages/admin/AdminCategories';
import AdminOrders from '../pages/admin/AdminOrders';
import AdminLocations from '../pages/admin/AdminLocations';
import AdminReports from '../pages/admin/AdminReports';
import AdminComplaints from '../pages/admin/AdminComplaints';

const BUYER_NAV = [
  { to: '/buyer', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/buyer/marketplace', label: 'Explore Marketplace', icon: Store },
  { to: '/buyer/enquiries', label: 'My Enquiries', icon: MessageSquare },
  { to: '/buyer/orders', label: 'My Orders', icon: ShoppingBag },
  { to: '/buyer/saved', label: 'Saved Products', icon: Heart },
  { to: '/buyer/profile', label: 'Profile', icon: User },
  { to: '/buyer/settings', label: 'Settings', icon: Settings },
];

const SELLER_NAV = [
  { to: '/seller', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/seller/add-product', label: 'Add Product', icon: PlusCircle },
  { to: '/seller/listings', label: 'My Listings', icon: Package },
  { to: '/seller/orders', label: 'Orders Received', icon: ShoppingBag },
  { to: '/seller/enquiries', label: 'Buyer Enquiries', icon: MessageSquare },
  { to: '/seller/sales', label: 'Sales History', icon: TrendingUp },
  { to: '/seller/profile', label: 'Profile', icon: User },
  { to: '/seller/settings', label: 'Settings', icon: Settings },
];

const ADMIN_NAV = [
  { to: '/admin', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/admin/sellers', label: 'Seller Management', icon: Store },
  { to: '/admin/buyers', label: 'Buyer Management', icon: Users },
  { to: '/admin/products', label: 'Product Management', icon: Package },
  { to: '/admin/categories', label: 'Categories', icon: Tags },
  { to: '/admin/orders', label: 'Orders', icon: ShoppingBag },
  { to: '/admin/locations', label: 'Location Management', icon: MapPin },
  { to: '/admin/reports', label: 'Reports & Analytics', icon: BarChart3 },
  { to: '/admin/revenue', label: 'Revenue', icon: IndianRupee },
  { to: '/admin/complaints', label: 'Complaints', icon: AlertTriangle },
  { to: '/admin/settings', label: 'Settings', icon: Settings },
];

function ProtectedRole({ allowedRole, children }) {
  const { currentUser } = useApp();
  if (!currentUser) return <Navigate to="/login" replace />;
  if (currentUser.role !== allowedRole) {
    return <Navigate to={`/${currentUser.role}`} replace />;
  }
  return children;
}

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          {/* Public Routes */}
          <Route element={<PublicLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/marketplace" element={<MarketplacePage />} />
            <Route path="/fodder-categories" element={<FodderCategoriesPage />} />
            <Route path="/livestock" element={<LivestockPage />} />
            <Route path="/how-it-works" element={<HowItWorksPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
          </Route>

          {/* Buyer Dashboard */}
          <Route
            path="/buyer"
            element={
              <ProtectedRole allowedRole="buyer">
                <DashboardLayout navItems={BUYER_NAV} roleLabel="Buyer Portal" />
              </ProtectedRole>
            }
          >
            <Route index element={<BuyerOverview />} />
            <Route path="marketplace" element={<MarketplacePage />} />
            <Route path="enquiries" element={<BuyerEnquiries />} />
            <Route path="orders" element={<BuyerOrders />} />
            <Route path="saved" element={<BuyerSaved />} />
            <Route path="profile" element={<UserProfilePage />} />
            <Route path="settings" element={<UserSettingsPage />} />
          </Route>

          {/* Seller Dashboard */}
          <Route
            path="/seller"
            element={
              <ProtectedRole allowedRole="seller">
                <DashboardLayout navItems={SELLER_NAV} roleLabel="Seller Portal" />
              </ProtectedRole>
            }
          >
            <Route index element={<SellerOverview />} />
            <Route path="add-product" element={<AddProductPage />} />
            <Route path="listings" element={<SellerListings />} />
            <Route path="orders" element={<SellerOrders />} />
            <Route path="enquiries" element={<SellerEnquiries />} />
            <Route path="sales" element={<SellerSalesHistory />} />
            <Route path="profile" element={<UserProfilePage />} />
            <Route path="settings" element={<UserSettingsPage />} />
          </Route>

          {/* Admin Dashboard */}
          <Route
            path="/admin"
            element={
              <ProtectedRole allowedRole="admin">
                <DashboardLayout navItems={ADMIN_NAV} roleLabel="Admin Control Panel" />
              </ProtectedRole>
            }
          >
            <Route index element={<AdminOverview />} />
            <Route path="sellers" element={<AdminSellers />} />
            <Route path="buyers" element={<AdminBuyers />} />
            <Route path="products" element={<AdminProducts />} />
            <Route path="categories" element={<AdminCategories />} />
            <Route path="orders" element={<AdminOrders />} />
            <Route path="locations" element={<AdminLocations />} />
            <Route path="reports" element={<AdminReports title="Reports & Analytics" />} />
            <Route path="revenue" element={<AdminReports title="Revenue & GMV Breakdown" />} />
            <Route path="complaints" element={<AdminComplaints />} />
            <Route path="settings" element={<UserSettingsPage />} />
          </Route>

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <ToastContainer />
      </BrowserRouter>
    </AppProvider>
  );
}
