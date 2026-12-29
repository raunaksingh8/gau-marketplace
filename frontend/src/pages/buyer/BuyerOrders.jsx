import React, { useState } from 'react';
import { Eye, CheckCircle2, XCircle } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import StatusBadge from '../../components/common/StatusBadge';
import Modal from '../../components/common/Modal';
import EmptyState from '../../components/common/EmptyState';
import { formatCurrency, formatDate } from '../../utils/formatters';
import { ORDER_STATUSES } from '../../utils/constants';

export default function BuyerOrders() {
  const { currentUser, orders, updateOrderStatus } = useApp();
  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedOrder, setSelectedOrder] = useState(null);

  const myOrders = orders
    .filter((o) => o.buyerId === currentUser?.id)
    .filter((o) => (statusFilter === 'All' ? true : o.status === statusFilter));

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-[#133C24] font-display">My Orders</h2>
          <p className="text-sm text-[#5C6B5E]">
            Track fodder and livestock orders from confirmation to delivery.
          </p>
        </div>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-3.5 py-2 rounded-xl border border-stone-200 bg-white text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#2E7D32]"
        >
          <option value="All">All Statuses</option>
          {ORDER_STATUSES.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </div>

      {myOrders.length === 0 ? (
        <EmptyState
          title="No orders match this filter"
          description="Place a fodder or livestock order from the marketplace to track it here."
        />
      ) : (
        <div className="gau-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-[#FAF8F4] border-b border-stone-200 text-xs text-[#5C6B5E] uppercase">
                <tr>
                  <th className="text-left px-5 py-3.5 font-semibold">Order ID</th>
                  <th className="text-left px-5 py-3.5 font-semibold">Product</th>
                  <th className="text-left px-5 py-3.5 font-semibold">Seller</th>
                  <th className="text-left px-5 py-3.5 font-semibold">Qty &amp; Total</th>
                  <th className="text-left px-5 py-3.5 font-semibold">Status</th>
                  <th className="text-right px-5 py-3.5 font-semibold">Actions</th>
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
                      <p className="font-semibold text-[#133C24]">{order.productName}</p>
                      <p className="text-xs text-[#5C6B5E]">{order.deliveryMode}</p>
                    </td>
                    <td className="px-5 py-3.5">
                      <p className="text-sm text-[#1A241B]">{order.sellerName}</p>
                      <p className="text-xs text-[#5C6B5E]">{order.sellerDistrict}</p>
                    </td>
                    <td className="px-5 py-3.5">
                      <p className="font-bold text-[#133C24]">{formatCurrency(order.totalAmount)}</p>
                      <p className="text-xs text-[#5C6B5E]">
                        {order.quantity} {order.unit}
                      </p>
                    </td>
                    <td className="px-5 py-3.5">
                      <StatusBadge status={order.status} />
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          onClick={() => setSelectedOrder(order)}
                          className="p-2 rounded-lg border border-stone-200 hover:bg-stone-100 text-[#133C24]"
                          title="View Details"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        {['Out for Delivery', 'Ready for Pickup'].includes(order.status) && (
                          <button
                            onClick={() => updateOrderStatus(order.id, 'Delivered')}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-xs font-semibold"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            Mark Received
                          </button>
                        )}
                        {order.status === 'Pending' && (
                          <button
                            onClick={() => updateOrderStatus(order.id, 'Cancelled')}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-semibold"
                          >
                            <XCircle className="w-3.5 h-3.5" />
                            Cancel
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Order Detail Modal */}
      <Modal
        isOpen={Boolean(selectedOrder)}
        onClose={() => setSelectedOrder(null)}
        title={`Order Details — ${selectedOrder?.id || ''}`}
      >
        {selectedOrder && (
          <div className="space-y-4 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-[#5C6B5E]">Current Status</span>
              <StatusBadge status={selectedOrder.status} />
            </div>
            <div className="p-4 rounded-xl bg-[#FAF8F4] border border-stone-200 space-y-2">
              <p><strong>Product:</strong> {selectedOrder.productName}</p>
              <p><strong>Seller:</strong> {selectedOrder.sellerName} ({selectedOrder.sellerDistrict})</p>
              <p><strong>Quantity:</strong> {selectedOrder.quantity} {selectedOrder.unit} @ {formatCurrency(selectedOrder.unitPrice)}</p>
              <p><strong>Total Amount:</strong> {formatCurrency(selectedOrder.totalAmount)}</p>
              <p><strong>Fulfillment:</strong> {selectedOrder.deliveryMode} — {selectedOrder.deliveryAddress}</p>
              <p><strong>Order Date:</strong> {formatDate(selectedOrder.orderDate)}</p>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
