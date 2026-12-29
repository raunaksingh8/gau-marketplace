import React from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { useApp } from '../../context/AppContext';
import { formatCurrency, formatDate } from '../../utils/formatters';
import StatusBadge from '../../components/common/StatusBadge';

export default function SellerSalesHistory() {
  const { currentUser, orders } = useApp();
  const completedSales = orders.filter(
    (o) => o.sellerId === currentUser?.id && o.status !== 'Cancelled'
  );

  const revenueByProduct = Object.values(
    completedSales.reduce((acc, o) => {
      const key = o.category;
      if (!acc[key]) acc[key] = { category: key, revenue: 0 };
      acc[key].revenue += o.totalAmount;
      return acc;
    }, {})
  );

  const totalRevenue = completedSales.reduce((s, o) => s + o.totalAmount, 0);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-[#133C24] font-display">Sales History</h2>
          <p className="text-sm text-[#5C6B5E]">
            Cumulative revenue: <strong className="text-[#2E7D32]">{formatCurrency(totalRevenue)}</strong> across {completedSales.length} orders
          </p>
        </div>
      </div>

      {revenueByProduct.length > 0 && (
        <div className="gau-card p-6">
          <h3 className="font-bold text-[#133C24] mb-4">Revenue by Product Category</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={revenueByProduct}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E7E5E4" />
                <XAxis dataKey="category" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip formatter={(val) => formatCurrency(val)} />
                <Bar dataKey="revenue" fill="#2E7D32" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      <div className="gau-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-[#FAF8F4] border-b border-stone-200 text-xs text-[#5C6B5E] uppercase">
              <tr>
                <th className="text-left px-5 py-3.5 font-semibold">Order ID</th>
                <th className="text-left px-5 py-3.5 font-semibold">Date</th>
                <th className="text-left px-5 py-3.5 font-semibold">Product</th>
                <th className="text-left px-5 py-3.5 font-semibold">Buyer</th>
                <th className="text-left px-5 py-3.5 font-semibold">Amount</th>
                <th className="text-left px-5 py-3.5 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {completedSales.map((o) => (
                <tr key={o.id}>
                  <td className="px-5 py-3 font-mono text-xs">{o.id}</td>
                  <td className="px-5 py-3 text-xs text-[#5C6B5E]">{formatDate(o.orderDate)}</td>
                  <td className="px-5 py-3 font-medium text-[#133C24]">{o.productName}</td>
                  <td className="px-5 py-3 text-xs">{o.buyerName} ({o.buyerDistrict})</td>
                  <td className="px-5 py-3 font-bold text-[#2E7D32]">{formatCurrency(o.totalAmount)}</td>
                  <td className="px-5 py-3"><StatusBadge status={o.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
