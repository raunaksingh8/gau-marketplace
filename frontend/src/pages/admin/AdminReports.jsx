import React from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';
import { useApp } from '../../context/AppContext';
import { BIHAR_DISTRICTS } from '../../utils/constants';
import { formatCurrency } from '../../utils/formatters';

export default function AdminReports({ title = 'Reports & Analytics' }) {
  const { orders, products } = useApp();

  const districtReport = BIHAR_DISTRICTS.map((d) => {
    const distOrders = orders.filter(
      (o) => o.sellerDistrict === d.name && o.status !== 'Cancelled'
    );
    return {
      district: d.name,
      orders: distOrders.length,
      revenue: distOrders.reduce((s, o) => s + o.totalAmount, 0),
      listings: products.filter((p) => p.district === d.name).length,
    };
  });

  const totalRevenue = districtReport.reduce((s, r) => s + r.revenue, 0);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-[#133C24] font-display">{title}</h2>
        <p className="text-sm text-[#5C6B5E]">
          District-wise revenue, order volume, and marketplace performance across Bihar. Total GMV:{' '}
          <strong className="text-[#2E7D32]">{formatCurrency(totalRevenue)}</strong>
        </p>
      </div>

      <div className="gau-card p-6">
        <h3 className="font-bold text-[#133C24] mb-4">District-wise Revenue (INR)</h3>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={districtReport}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E7E5E4" />
              <XAxis dataKey="district" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip formatter={(val) => formatCurrency(val)} />
              <Bar dataKey="revenue" fill="#2E7D32" radius={[8, 8, 0, 0]} name="Revenue" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="gau-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-[#FAF8F4] border-b border-stone-200 text-xs text-[#5C6B5E] uppercase">
              <tr>
                <th className="text-left px-5 py-3.5 font-semibold">District</th>
                <th className="text-left px-5 py-3.5 font-semibold">Active Listings</th>
                <th className="text-left px-5 py-3.5 font-semibold">Completed / Active Orders</th>
                <th className="text-left px-5 py-3.5 font-semibold">Total Revenue</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {districtReport.map((row) => (
                <tr key={row.district}>
                  <td className="px-5 py-3 font-semibold text-[#133C24]">{row.district}</td>
                  <td className="px-5 py-3">{row.listings}</td>
                  <td className="px-5 py-3">{row.orders}</td>
                  <td className="px-5 py-3 font-bold text-[#2E7D32]">
                    {formatCurrency(row.revenue)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
