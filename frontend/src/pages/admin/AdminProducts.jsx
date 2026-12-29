import React, { useState } from 'react';
import { CheckCircle, XCircle, Edit3, Power, Trash2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import StatusBadge from '../../components/common/StatusBadge';
import Modal from '../../components/common/Modal';
import { formatCurrency } from '../../utils/formatters';

export default function AdminProducts() {
  const { products, updateProduct, deleteProduct } = useApp();
  const [search, setSearch] = useState('');
  const [editing, setEditing] = useState(null);
  const [editPrice, setEditPrice] = useState('');
  const [editQty, setEditQty] = useState('');

  const filtered = products.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.district.toLowerCase().includes(search.toLowerCase()) ||
      p.category.toLowerCase().includes(search.toLowerCase())
  );

  const openEdit = (p) => {
    setEditing(p);
    setEditPrice(String(p.price));
    setEditQty(String(p.availableQuantity));
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!editing) return;
    updateProduct(editing.id, {
      price: Number(editPrice),
      availableQuantity: Number(editQty),
    });
    setEditing(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-[#133C24] font-display">Product Management</h2>
          <p className="text-sm text-[#5C6B5E]">
            Approve, reject, edit, or deactivate marketplace listings ({filtered.length}).
          </p>
        </div>
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search product, category, district..."
          className="px-3.5 py-2 rounded-xl border border-stone-200 bg-white text-sm w-full sm:w-64"
        />
      </div>

      <div className="gau-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-[#FAF8F4] border-b border-stone-200 text-xs text-[#5C6B5E] uppercase">
              <tr>
                <th className="text-left px-5 py-3.5 font-semibold">Product</th>
                <th className="text-left px-5 py-3.5 font-semibold">Seller &amp; District</th>
                <th className="text-left px-5 py-3.5 font-semibold">Price / Stock</th>
                <th className="text-left px-5 py-3.5 font-semibold">Approval / Active</th>
                <th className="text-right px-5 py-3.5 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {filtered.map((p) => (
                <tr key={p.id} className="hover:bg-stone-50/70">
                  <td className="px-5 py-3.5">
                    <p className="font-semibold text-[#133C24]">{p.name}</p>
                    <p className="text-xs text-[#5C6B5E]">{p.category}</p>
                  </td>
                  <td className="px-5 py-3.5 text-xs">
                    <p className="font-medium text-[#1A241B]">{p.sellerName}</p>
                    <p className="text-[#5C6B5E]">{p.district}</p>
                  </td>
                  <td className="px-5 py-3.5 text-xs">
                    <p className="font-bold text-[#2E7D32]">{formatCurrency(p.price)} / {p.unit}</p>
                    <p className="text-[#5C6B5E]">{p.availableQuantity} {p.unit} left</p>
                  </td>
                  <td className="px-5 py-3.5">
                    <div className="flex flex-wrap gap-1">
                      <StatusBadge status={p.approvalStatus} />
                      <StatusBadge status={p.isActive ? 'Active' : 'Inactive'} />
                    </div>
                  </td>
                  <td className="px-5 py-3.5 text-right">
                    <div className="inline-flex items-center gap-1">
                      <button
                        onClick={() => updateProduct(p.id, { approvalStatus: 'Approved', isActive: true })}
                        className="p-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-700"
                        title="Approve"
                      >
                        <CheckCircle className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => updateProduct(p.id, { approvalStatus: 'Rejected' })}
                        className="p-1.5 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-700"
                        title="Reject"
                      >
                        <XCircle className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => openEdit(p)}
                        className="p-1.5 rounded-lg border border-stone-200 hover:bg-stone-100 text-[#133C24]"
                        title="Edit"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => updateProduct(p.id, { isActive: !p.isActive })}
                        className="p-1.5 rounded-lg border border-stone-200 hover:bg-stone-100 text-stone-700"
                        title="Toggle Active"
                      >
                        <Power className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => deleteProduct(p.id)}
                        className="p-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700"
                        title="Delete"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Modal isOpen={Boolean(editing)} onClose={() => setEditing(null)} title="Edit Listing">
        <form onSubmit={handleSave} className="space-y-4">
          <p className="text-sm font-bold text-[#133C24]">{editing?.name}</p>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold mb-1">Price (₹)</label>
              <input
                type="number"
                required
                value={editPrice}
                onChange={(e) => setEditPrice(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-stone-300 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Available Qty</label>
              <input
                type="number"
                required
                value={editQty}
                onChange={(e) => setEditQty(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-stone-300 text-sm"
              />
            </div>
          </div>
          <div className="flex justify-end gap-2">
            <button type="button" onClick={() => setEditing(null)} className="px-4 py-2 rounded-xl border text-sm">
              Cancel
            </button>
            <button type="submit" className="px-5 py-2 rounded-xl bg-[#2E7D32] text-white text-sm font-semibold">
              Save
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
