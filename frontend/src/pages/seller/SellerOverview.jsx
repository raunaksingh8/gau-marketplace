import React from 'react';
import { Link } from 'react-router-dom';
import {
  Package,
  CheckCircle,
  ShoppingBag,
  MessageSquare,
  IndianRupee,
  PlusCircle,
  ArrowRight,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import StatCard from '../../components/common/StatCard';
import StatusBadge from '../../components/common/StatusBadge';
import { formatCurrency, formatDate } from '../../utils/formatters';

export default function SellerOverview() {
  const { currentUser, products, orders, enquiries } = useApp();

  const myListings = products.filter((p) => p.sellerId === currentUser?.id);
  const activeListings = myListings.filter((p) => p.isActive);
  const myOrders = orders.filter((o) => o.sellerId === currentUser?.id);
  const myEnquiries = enquiries.filter((e) => e.sellerId === currentUser?.id);
  const pendingEnquiries = myEnquiries.filter((e) => e.status === 'Pending');
  const totalSales = myOrders
    .filter((o) => o.status !== 'Cancelled')
    .reduce((sum, o) => sum + o.totalAmount, 0);

  return (
    <div className="space-y-7">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-[#133C24] font-display">
            Seller Hub — {currentUser?.name}
          </h2>
          <p className="text-sm text-[#5C6B5E]">
            {currentUser?.sellerType || 'Verified Seller'} • {currentUser?.district}
          </p>
        </div>
        <Link
          to="/seller/add-product"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#2E7D32] hover:bg-[#256628] text-white text-sm font-semibold shadow-xs self-start"
        >
          <PlusCircle className="w-4 h-4" />
          Add New Product
        </Link>
      </div>

      {/* 5 KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <StatCard
          title="Total Listings"
          value={myListings.length}
          icon={Package}
          accent="forest"
        />
        <StatCard
          title="Active Listings"
          value={activeListings.length}
          icon={CheckCircle}
          accent="green"
        />
        <StatCard
          title="Total Orders"
          value={myOrders.length}
          icon={ShoppingBag}
          accent="sky"
        />
        <StatCard
          title="Pending Enquiries"
          value={pendingEnquiries.length}
          icon={MessageSquare}
          accent="amber"
        />
        <StatCard
          title="Total Sales"
          value={formatCurrency(totalSales)}
          icon={IndianRupee}
          accent="green"
        />
      </div>

      {/* Recent Orders */}
      <div className="gau-card p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-[#133C24] text-base">Recent Orders Received</h3>
          <Link
            to="/seller/orders"
            className="text-xs font-semibold text-[#2E7D32] hover:underline inline-flex items-center gap-1"
          >
            Manage Orders <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs text-[#5C6B5E] border-b border-stone-200">
                <th className="pb-2.5 font-semibold">Order</th>
                <th className="pb-2.5 font-semibold">Buyer</th>
                <th className="pb-2.5 font-semibold">Product</th>
                <th className="pb-2.5 font-semibold">Amount</th>
                <th className="pb-2.5 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {myOrders.slice(0, 5).map((order) => (
                <tr key={order.id}>
                  <td className="py-3 font-mono text-xs">{order.id}</td>
                  <td className="py-3">
                    <p className="font-medium text-[#133C24]">{order.buyerName}</p>
                    <p className="text-[11px] text-[#5C6B5E]">{order.buyerDistrict}</p>
                  </td>
                  <td className="py-3">
                    <p className="text-[#1A241B] line-clamp-1">{order.productName}</p>
                    <p className="text-[11px] text-[#5C6B5E]">
                      {order.quantity} {order.unit} • {formatDate(order.orderDate)}
                    </p>
                  </td>
                  <td className="py-3 font-bold text-[#133C24]">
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
                    No orders received yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
