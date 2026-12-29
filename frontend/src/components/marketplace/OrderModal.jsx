import React, { useState, useEffect } from 'react';
import { ShoppingBag, Truck, MapPin } from 'lucide-react';
import Modal from '../common/Modal';
import { useApp } from '../../context/AppContext';
import { formatCurrency } from '../../utils/formatters';

export default function OrderModal({ product, isOpen, onClose }) {
  const { currentUser, userDistrict, placeOrder } = useApp();
  const [quantity, setQuantity] = useState(1);
  const [deliveryMode, setDeliveryMode] = useState('Delivery');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [buyerName, setBuyerName] = useState('');
  const [buyerMobile, setBuyerMobile] = useState('');

  useEffect(() => {
    if (product) {
      setQuantity(product.type === 'livestock' ? 1 : Math.min(5, product.availableQuantity));
      setDeliveryMode(product.deliveryAvailable ? 'Delivery' : 'Pickup');
      setDeliveryAddress(
        currentUser?.village
          ? `${currentUser.village}, ${currentUser.district}`
          : `${userDistrict}, Bihar`
      );
      setBuyerName(currentUser?.name || '');
      setBuyerMobile(currentUser?.mobile || '');
    }
  }, [product, currentUser, userDistrict]);

  if (!product) return null;

  const total = Number(quantity || 0) * product.price;

  const handleSubmit = (e) => {
    e.preventDefault();
    const res = placeOrder({
      productId: product.id,
      quantity: Number(quantity),
      deliveryMode,
      deliveryAddress,
      buyerName,
      buyerMobile,
    });
    if (res) onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Place Order">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="p-3.5 rounded-xl bg-[#FAF8F4] border border-stone-200 flex items-center justify-between gap-3">
          <div>
            <p className="font-bold text-[#133C24] text-sm">{product.name}</p>
            <p className="text-xs text-[#5C6B5E]">
              {product.sellerName} • {product.district}
            </p>
          </div>
          <div className="text-right">
            <p className="font-bold text-[#2E7D32]">{formatCurrency(product.price)}</p>
            <p className="text-[11px] text-[#5C6B5E]">per {product.unit}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-[#133C24] mb-1">
              Quantity ({product.unit}) *
            </label>
            <input
              type="number"
              min={1}
              max={product.availableQuantity}
              required
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#2E7D32]"
            />
            <p className="text-[11px] text-[#5C6B5E] mt-1">
              Max available: {product.availableQuantity} {product.unit}
            </p>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#133C24] mb-1">
              Fulfillment Mode
            </label>
            <select
              value={deliveryMode}
              onChange={(e) => setDeliveryMode(e.target.value)}
              disabled={!product.deliveryAvailable}
              className="w-full px-3.5 py-2 rounded-xl border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#2E7D32] disabled:bg-stone-100"
            >
              {product.deliveryAvailable && <option value="Delivery">Home / Farm Delivery</option>}
              <option value="Pickup">Self Pickup from Seller</option>
            </select>
          </div>
        </div>

        {!currentUser && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#133C24] mb-1">
                Your Name *
              </label>
              <input
                type="text"
                required
                value={buyerName}
                onChange={(e) => setBuyerName(e.target.value)}
                placeholder="e.g. Amitabh Rai"
                className="w-full px-3.5 py-2 rounded-xl border border-stone-300 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#133C24] mb-1">
                Mobile Number *
              </label>
              <input
                type="tel"
                required
                value={buyerMobile}
                onChange={(e) => setBuyerMobile(e.target.value)}
                placeholder="+91 98350 XXXXX"
                className="w-full px-3.5 py-2 rounded-xl border border-stone-300 text-sm"
              />
            </div>
          </div>
        )}

        <div>
          <label className="block text-xs font-semibold text-[#133C24] mb-1">
            {deliveryMode === 'Delivery' ? 'Delivery Address *' : 'Pickup Location'}
          </label>
          <div className="relative">
            <MapPin className="w-4 h-4 text-[#5C6B5E] absolute left-3 top-2.5" />
            <input
              type="text"
              required
              value={deliveryMode === 'Pickup' ? product.pickupLocation : deliveryAddress}
              readOnly={deliveryMode === 'Pickup'}
              onChange={(e) => setDeliveryAddress(e.target.value)}
              className="w-full pl-9 pr-3.5 py-2 rounded-xl border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#2E7D32]"
            />
          </div>
        </div>

        <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm text-emerald-900 font-medium">
            <Truck className="w-4 h-4 text-[#2E7D32]" />
            <span>Estimated Order Total</span>
          </div>
          <span className="text-xl font-extrabold text-[#133C24] font-display">
            {formatCurrency(total)}
          </span>
        </div>

        <div className="flex justify-end gap-2.5 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl border border-stone-200 text-sm font-semibold text-stone-700 hover:bg-stone-50"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="inline-flex items-center gap-2 px-5 py-2 rounded-xl bg-[#2E7D32] hover:bg-[#256628] text-white text-sm font-semibold"
          >
            <ShoppingBag className="w-4 h-4" />
            Confirm Order
          </button>
        </div>
      </form>
    </Modal>
  );
}
