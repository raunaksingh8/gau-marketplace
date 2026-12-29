import React, { useState, useEffect } from 'react';
import { Send } from 'lucide-react';
import Modal from '../common/Modal';
import { useApp } from '../../context/AppContext';

export default function EnquiryModal({ product, isOpen, onClose }) {
  const { currentUser, sendEnquiry } = useApp();
  const [requestedQty, setRequestedQty] = useState(10);
  const [message, setMessage] = useState('');
  const [buyerName, setBuyerName] = useState('');
  const [buyerMobile, setBuyerMobile] = useState('');

  useEffect(() => {
    if (product) {
      setRequestedQty(product.type === 'livestock' ? 1 : 10);
      setMessage(`Namaste ${product.sellerName}, please share bulk rate and transport availability for ${product.name}.`);
      setBuyerName(currentUser?.name || '');
      setBuyerMobile(currentUser?.mobile || '');
    }
  }, [product, currentUser]);

  if (!product) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    sendEnquiry({
      productId: product.id,
      productName: product.name,
      sellerId: product.sellerId,
      sellerName: product.sellerName,
      requestedQty,
      unit: product.unit,
      message,
      buyerName,
      buyerMobile,
    });
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Send Enquiry to Seller">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="p-3.5 rounded-xl bg-[#FAF8F4] border border-stone-200">
          <p className="font-bold text-[#133C24] text-sm">{product.name}</p>
          <p className="text-xs text-[#5C6B5E]">
            Seller: {product.sellerName} ({product.district})
          </p>
        </div>

        {!currentUser && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#133C24] mb-1">Your Name *</label>
              <input
                type="text"
                required
                value={buyerName}
                onChange={(e) => setBuyerName(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl border border-stone-300 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#133C24] mb-1">Mobile *</label>
              <input
                type="tel"
                required
                value={buyerMobile}
                onChange={(e) => setBuyerMobile(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl border border-stone-300 text-sm"
              />
            </div>
          </div>
        )}

        <div>
          <label className="block text-xs font-semibold text-[#133C24] mb-1">
            Required Quantity ({product.unit})
          </label>
          <input
            type="number"
            min={1}
            required
            value={requestedQty}
            onChange={(e) => setRequestedQty(e.target.value)}
            className="w-full px-3.5 py-2 rounded-xl border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#2E7D32]"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#133C24] mb-1">
            Message / Questions *
          </label>
          <textarea
            rows={4}
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#2E7D32]"
          />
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
            className="inline-flex items-center gap-2 px-5 py-2 rounded-xl bg-[#133C24] hover:bg-[#0B2616] text-white text-sm font-semibold"
          >
            <Send className="w-4 h-4" />
            Send Enquiry
          </button>
        </div>
      </form>
    </Modal>
  );
}
