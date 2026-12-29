import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import StatusBadge from '../../components/common/StatusBadge';
import { ORDER_STATUSES } from '../../utils/constants';
import { formatCurrency, formatDate } from '../../utils/formatters';

export default function AdminOrders() {
  const { orders, updateOrderStatus } = useApp();
  const [statusFilter, setStatusFilter] = useState('All');

  const filtered = orders.filter((o) =>
    statusFilter === 'All' ? true : o.status === statusFilter
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-[#133C24] font-display">All Marketplace Orders</h2>
          <p className="text-sm text-[#5C6B5E]">
            Monitor order fulfillment across Bihar ({filtered.length} orders).
          </p>
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-3.5 py-2 rounded-xl border border-stone-200 bg-white text-sm font-medium"
        >
          <option value="All">All Statuses</option>
          {ORDER_STATUSES.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </div>

      <div className="gau-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-[#FAF8F4] border-b border-stone-200 text-xs text-[#5C6B5E] uppercase">
              <tr>
                <th className="text-left px-5 py-3.5 font-semibold">Order</th>
                <th className="text-left px-5 py-3.5 font-semibold">Buyer</th>
                <th className="text-left px-5 py-3.5 font-semibold">Seller</th>
                <th className="text-left px-5 py-3.5 font-semibold">Product</th>
                <th className="text-left px-5 py-3.5 font-semibold">Total</th>
                <th className="text-left px-5 py-3.5 font-semibold">Status</th>
                <th className="text-right px-5 py-3.5 font-semibold">Override</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {filtered.map((o) => (
                <tr key={o.id} className="hover:bg-stone-50/70">
                  <td className="px-5 py-3 font-mono text-xs">
                    {o.id}
                    <div className="text-[11px] font-sans text-[#5C6B5E]">{formatDate(o.orderDate)}</div>
                  </td>
                  <td className="px-5 py-3 text-xs">
                    <p className="font-semibold text-[#133C24]">{o.buyerName}</p>
                    <p className="text-[#5C6B5E]">{o.buyerDistrict}</p>
                  </td>
                  <td className="px-5 py-3 text-xs">
                    <p className="font-semibold text-[#133C24]">{o.sellerName}</p>
                    <p className="text-[#5C6B5E]">{o.sellerDistrict}</p>
                  </td>
                  <td className="px-5 py-3 text-xs">
                    <p className="font-medium">{o.productName}</p>
                    <p className="text-[#5C6B5E]">{o.quantity} {o.unit}</p>
                  </td>
                  <td className="px-5 py-3 font-bold text-[#2E7D32]">
                    {formatCurrency(o.totalAmount)}
                  </td>
                  <td className="px-5 py-3"><StatusBadge status={o.status} /></td>
                  <td className="px-5 py-3 text-right">
                    <select
                      value={o.status}
                      onChange={(e) => updateOrderStatus(o.id, e.target.value)}
                      className="px-2 py-1 rounded-lg border border-stone-200 bg-white text-xs font-medium"
                    >
                      {ORDER_STATUSES.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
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
