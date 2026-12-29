import React from 'react';
import { useApp } from '../../context/AppContext';
import StatusBadge from '../../components/common/StatusBadge';
import EmptyState from '../../components/common/EmptyState';
import { ORDER_STATUSES } from '../../utils/constants';
import { formatCurrency, formatDate } from '../../utils/formatters';

export default function SellerOrders() {
  const { currentUser, orders, updateOrderStatus } = useApp();
  const myOrders = orders.filter((o) => o.sellerId === currentUser?.id);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-[#133C24] font-display">Orders Received</h2>
        <p className="text-sm text-[#5C6B5E]">
          Review buyer details and update fulfillment statuses in real time.
        </p>
      </div>

      {myOrders.length === 0 ? (
        <EmptyState
          title="No orders received yet"
          description="Orders placed by buyers for your listings will appear here."
        />
      ) : (
        <div className="gau-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-[#FAF8F4] border-b border-stone-200 text-xs text-[#5C6B5E] uppercase">
                <tr>
                  <th className="text-left px-5 py-3.5 font-semibold">Order</th>
                  <th className="text-left px-5 py-3.5 font-semibold">Buyer Info</th>
                  <th className="text-left px-5 py-3.5 font-semibold">Product &amp; Qty</th>
                  <th className="text-left px-5 py-3.5 font-semibold">Amount</th>
                  <th className="text-left px-5 py-3.5 font-semibold">Status</th>
                  <th className="text-right px-5 py-3.5 font-semibold">Update Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {myOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-stone-50/70">
                    <td className="px-5 py-3.5 font-mono text-xs font-semibold text-[#133C24]">
                      {order.id}
                      <div className="text-[11px] font-sans font-normal text-[#5C6B5E]">
                        {formatDate(order.orderDate)}
                      </div>
                    </td>
                    <td className="px-5 py-3.5">
                      <p className="font-semibold text-[#133C24]">{order.buyerName}</p>
                      <p className="text-xs text-[#5C6B5E]">
                        {order.buyerMobile} • {order.buyerDistrict}
                      </p>
                    </td>
                    <td className="px-5 py-3.5">
                      <p className="font-medium text-[#1A241B]">{order.productName}</p>
                      <p className="text-xs text-[#5C6B5E]">
                        {order.quantity} {order.unit} ({order.deliveryMode})
                      </p>
                    </td>
                    <td className="px-5 py-3.5 font-bold text-[#2E7D32]">
                      {formatCurrency(order.totalAmount)}
                    </td>
                    <td className="px-5 py-3.5">
                      <StatusBadge status={order.status} />
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      <select
                        value={order.status}
                        onChange={(e) => updateOrderStatus(order.id, e.target.value)}
                        className="px-2.5 py-1.5 rounded-lg border border-stone-200 bg-white text-xs font-semibold text-[#133C24] focus:outline-none focus:ring-2 focus:ring-[#2E7D32]"
                      >
                        {ORDER_STATUSES.map((st) => (
                          <option key={st} value={st}>{st}</option>
                        ))}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
