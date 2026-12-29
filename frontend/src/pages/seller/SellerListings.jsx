import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  PlusCircle,
  Edit3,
  Trash2,
  Power,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import StatusBadge from '../../components/common/StatusBadge';
import Modal from '../../components/common/Modal';
import EmptyState from '../../components/common/EmptyState';
import ImageWithFallback from '../../components/common/ImageWithFallback';
import { formatCurrency } from '../../utils/formatters';

export default function SellerListings() {
  const { currentUser, products, updateProduct, deleteProduct } = useApp();
  const [editing, setEditing] = useState(null);
  const [editPrice, setEditPrice] = useState('');
  const [editQty, setEditQty] = useState('');
  const [editName, setEditName] = useState('');

  const myListings = products.filter((p) => p.sellerId === currentUser?.id);

  const openEditModal = (product) => {
    setEditing(product);
    setEditName(product.name);
    setEditPrice(String(product.price));
    setEditQty(String(product.availableQuantity));
  };

  const handleSaveEdit = (e) => {
    e.preventDefault();
    if (!editing) return;
    updateProduct(editing.id, {
      name: editName.trim(),
      price: Number(editPrice),
      availableQuantity: Number(editQty),
    });
    setEditing(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-[#133C24] font-display">My Listings</h2>
          <p className="text-sm text-[#5C6B5E]">
            Manage stock, pricing, and active status for your products ({myListings.length}).
          </p>
        </div>
        <Link
          to="/seller/add-product"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#2E7D32] hover:bg-[#256628] text-white text-sm font-semibold self-start"
        >
          <PlusCircle className="w-4 h-4" />
          Add New Listing
        </Link>
      </div>

      {myListings.length === 0 ? (
        <EmptyState
          title="No products listed yet"
          description="Create your first fodder or livestock listing to start receiving orders from Bihar buyers."
          action={
            <Link
              to="/seller/add-product"
              className="px-4 py-2 rounded-xl bg-[#2E7D32] text-white text-sm font-semibold"
            >
              Add Product
            </Link>
          }
        />
      ) : (
        <div className="gau-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-[#FAF8F4] border-b border-stone-200 text-xs text-[#5C6B5E] uppercase">
                <tr>
                  <th className="text-left px-5 py-3.5 font-semibold">Product</th>
                  <th className="text-left px-5 py-3.5 font-semibold">Category</th>
                  <th className="text-left px-5 py-3.5 font-semibold">Price</th>
                  <th className="text-left px-5 py-3.5 font-semibold">Stock</th>
                  <th className="text-left px-5 py-3.5 font-semibold">Status</th>
                  <th className="text-right px-5 py-3.5 font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {myListings.map((item) => (
                  <tr key={item.id} className="hover:bg-stone-50/70">
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        <ImageWithFallback
                          src={item.images?.[0]}
                          alt={item.name}
                          className="w-11 h-11 rounded-lg object-cover border border-stone-200 shrink-0"
                        />
                        <div>
                          <p className="font-semibold text-[#133C24]">{item.name}</p>
                          <p className="text-xs text-[#5C6B5E]">{item.district}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-3.5 text-xs font-medium text-[#5C6B5E]">
                      {item.category}
                    </td>
                    <td className="px-5 py-3.5 font-bold text-[#2E7D32]">
                      {formatCurrency(item.price)} / {item.unit}
                    </td>
                    <td className="px-5 py-3.5 font-medium text-[#133C24]">
                      {item.availableQuantity} {item.unit}
                    </td>
                    <td className="px-5 py-3.5">
                      <div className="flex flex-col gap-1 items-start">
                        <StatusBadge status={item.isActive ? 'Active' : 'Inactive'} />
                        <span className="text-[11px] text-[#5C6B5E]">
                          Admin: {item.approvalStatus}
                        </span>
                      </div>
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          onClick={() => openEditModal(item)}
                          className="p-2 rounded-lg border border-stone-200 hover:bg-stone-100 text-[#133C24]"
                          title="Edit Price / Stock"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() =>
                            updateProduct(item.id, { isActive: !item.isActive })
                          }
                          className={`p-2 rounded-lg border ${
                            item.isActive
                              ? 'border-amber-200 bg-amber-50 text-amber-700'
                              : 'border-emerald-200 bg-emerald-50 text-emerald-700'
                          }`}
                          title={item.isActive ? 'Deactivate' : 'Activate'}
                        >
                          <Power className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => deleteProduct(item.id)}
                          className="p-2 rounded-lg border border-rose-200 bg-rose-50 hover:bg-rose-100 text-rose-700"
                          title="Delete Listing"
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
      )}

      {/* Edit Modal */}
      <Modal
        isOpen={Boolean(editing)}
        onClose={() => setEditing(null)}
        title="Update Listing Price & Stock"
      >
        <form onSubmit={handleSaveEdit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-[#133C24] mb-1">
              Product Name
            </label>
            <input
              type="text"
              required
              value={editName}
              onChange={(e) => setEditName(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl border border-stone-300 text-sm"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#133C24] mb-1">
                Price (₹ / {editing?.unit})
              </label>
              <input
                type="number"
                min={1}
                required
                value={editPrice}
                onChange={(e) => setEditPrice(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl border border-stone-300 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#133C24] mb-1">
                Available Stock ({editing?.unit})
              </label>
              <input
                type="number"
                min={0}
                required
                value={editQty}
                onChange={(e) => setEditQty(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl border border-stone-300 text-sm"
              />
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setEditing(null)}
              className="px-4 py-2 rounded-xl border border-stone-200 text-sm font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-[#2E7D32] text-white text-sm font-semibold"
            >
              Save Changes
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
