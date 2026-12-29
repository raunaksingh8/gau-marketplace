import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ShoppingBag,
  Clock,
  MessageSquare,
  Heart,
  MapPin,
  Navigation,
  ArrowRight,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import StatCard from '../../components/common/StatCard';
import StatusBadge from '../../components/common/StatusBadge';
import ProductCard from '../../components/marketplace/ProductCard';
import ProductDetailModal from '../../components/marketplace/ProductDetailModal';
import OrderModal from '../../components/marketplace/OrderModal';
import EnquiryModal from '../../components/marketplace/EnquiryModal';
import { calculateDistanceKm, formatCurrency, formatDate } from '../../utils/formatters';

export default function BuyerOverview() {
  const { currentUser, orders, enquiries, wishlist, products, users, userDistrict } = useApp();
  const [detailProduct, setDetailProduct] = useState(null);
  const [orderProduct, setOrderProduct] = useState(null);
  const [enquiryProduct, setEnquiryProduct] = useState(null);

  const myOrders = orders.filter((o) => o.buyerId === currentUser?.id);
  const activeOrders = myOrders.filter(
    (o) => !['Delivered', 'Cancelled'].includes(o.status)
  );
  const myEnquiries = enquiries.filter((e) => e.buyerId === currentUser?.id);
  const pendingEnquiries = myEnquiries.filter((e) => e.status === 'Pending');

  const recommended = products
    .filter((p) => p.isActive && p.approvalStatus === 'Approved')
    .slice(0, 3);

  const nearbySellers = users
    .filter((u) => u.role === 'seller' && u.status === 'Active')
    .map((s) => ({
      ...s,
      distanceKm: calculateDistanceKm(userDistrict, s.district, s.name.length),
    }))
    .sort((a, b) => a.distanceKm - b.distanceKm)
    .slice(0, 3);

  return (
    <div className="space-y-7">
      <div>
        <h2 className="text-2xl font-bold text-[#133C24] font-display">
          Namaste, {currentUser?.name}
        </h2>
        <p className="text-sm text-[#5C6B5E]">
          Here is your fodder procurement summary for <strong>{userDistrict}</strong>.
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Orders"
          value={myOrders.length}
          subtitle="All-time bookings"
          icon={ShoppingBag}
          accent="green"
        />
        <StatCard
          title="Active Orders"
          value={activeOrders.length}
          subtitle="In progress / transit"
          icon={Clock}
          accent="amber"
        />
        <StatCard
          title="Pending Enquiries"
          value={pendingEnquiries.length}
          subtitle={`${myEnquiries.length} total sent`}
          icon={MessageSquare}
          accent="sky"
        />
        <StatCard
          title="Saved Products"
          value={wishlist.length}
          subtitle="In your wishlist"
          icon={Heart}
          accent="rose"
        />
      </div>

      {/* Recent Orders + Nearby Sellers */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 gau-card p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-[#133C24] text-base">Recent Orders</h3>
            <Link
              to="/buyer/orders"
              className="text-xs font-semibold text-[#2E7D32] hover:underline inline-flex items-center gap-1"
            >
              View All <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs text-[#5C6B5E] border-b border-stone-200">
                  <th className="pb-2.5 font-semibold">Order ID</th>
                  <th className="pb-2.5 font-semibold">Product</th>
                  <th className="pb-2.5 font-semibold">Qty</th>
                  <th className="pb-2.5 font-semibold">Amount</th>
                  <th className="pb-2.5 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {myOrders.slice(0, 5).map((order) => (
                  <tr key={order.id} className="hover:bg-stone-50/60">
                    <td className="py-3 font-mono text-xs text-[#133C24]">{order.id}</td>
                    <td className="py-3">
                      <p className="font-medium text-[#133C24] line-clamp-1">{order.productName}</p>
                      <p className="text-[11px] text-[#5C6B5E]">{formatDate(order.orderDate)}</p>
                    </td>
                    <td className="py-3 text-xs">
                      {order.quantity} {order.unit}
                    </td>
                    <td className="py-3 font-semibold text-[#133C24]">
                      {formatCurrency(order.totalAmount)}
                    </td>
                    <td className="py-3">
                      <StatusBadge status={order.status} />
                    </td>
                  </tr>
                ))}
                {myOrders.length === 0 && (
                  <tr>
                    <td colSpan={5} className="py-6 text-center text-xs text-[#5C6B5E]">
                      No orders placed yet. Explore the marketplace to get started.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Nearby Sellers */}
        <div className="gau-card p-5">
          <h3 className="font-bold text-[#133C24] text-base mb-4">
            Nearby Verified Sellers
          </h3>
          <div className="space-y-3">
            {nearbySellers.map((seller) => (
              <div
                key={seller.id}
                className="p-3.5 rounded-xl bg-[#FAF8F4] border border-stone-200/80"
              >
                <div className="flex items-center justify-between gap-2 mb-1">
                  <p className="font-bold text-sm text-[#133C24] truncate">{seller.name}</p>
                  <span className="text-[11px] font-semibold text-[#2E7D32] inline-flex items-center gap-1 shrink-0">
                    <Navigation className="w-3 h-3" />
                    {seller.distanceKm} km
                  </span>
                </div>
                <p className="text-xs text-[#5C6B5E] flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-[#2E7D32]" />
                  {seller.village}, {seller.district}
                </p>
                <p className="text-[11px] text-[#5C6B5E] mt-1">{seller.sellerType}</p>
              </div>
            ))}
          </div>
          <Link
            to="/buyer/marketplace"
            className="mt-4 block text-center py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-[#2E7D32] text-xs font-semibold transition-colors"
          >
            Explore All Sellers
          </Link>
        </div>
      </div>

      {/* Recommended Products */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-[#133C24] text-lg font-display">
            Recommended For Your Farm
          </h3>
          <Link
            to="/buyer/marketplace"
            className="text-xs font-semibold text-[#2E7D32] hover:underline"
          >
            Browse Marketplace →
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {recommended.map((p) => (
            <ProductCard
              key={p.id}
              product={p}
              onViewDetails={setDetailProduct}
              onPlaceOrder={setOrderProduct}
            />
          ))}
        </div>
      </div>

      <ProductDetailModal
        product={detailProduct}
        isOpen={Boolean(detailProduct)}
        onClose={() => setDetailProduct(null)}
        onOpenOrder={setOrderProduct}
        onOpenEnquiry={setEnquiryProduct}
      />
      <OrderModal
        product={orderProduct}
        isOpen={Boolean(orderProduct)}
        onClose={() => setOrderProduct(null)}
      />
      <EnquiryModal
        product={enquiryProduct}
        isOpen={Boolean(enquiryProduct)}
        onClose={() => setEnquiryProduct(null)}
      />
    </div>
  );
}
