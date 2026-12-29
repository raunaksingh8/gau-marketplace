import React, { useState, useEffect } from 'react';
import {
  MapPin,
  Phone,
  MessageCircle,
  Truck,
  Heart,
  ShoppingBag,
  Send,
  Calendar,
  ShieldCheck,
  Navigation,
} from 'lucide-react';
import Modal from '../common/Modal';
import ImageWithFallback from '../common/ImageWithFallback';
import { useApp } from '../../context/AppContext';
import { calculateDistanceKm, formatCurrency, formatDate } from '../../utils/formatters';

export default function ProductDetailModal({
  product,
  isOpen,
  onClose,
  onOpenOrder,
  onOpenEnquiry,
}) {
  const { wishlist, toggleWishlist, userDistrict, addToast, t } = useApp();
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    setActiveImage(0);
  }, [product?.id]);

  if (!product) return null;

  const isSaved = wishlist.includes(product.id);
  const distanceKm = calculateDistanceKm(
    userDistrict,
    product.district,
    product.id.charCodeAt(product.id.length - 1)
  );
  const outOfStock = product.availableQuantity <= 0;
  const images = product.images?.length ? product.images : [''];

  const handleContactSeller = () => {
    navigator.clipboard?.writeText(product.sellerMobile);
    addToast(`Seller contact ${product.sellerMobile} copied! Call ${product.sellerName} directly.`, 'info');
  };

  const whatsappUrl = `https://wa.me/${product.sellerMobile.replace(/\D/g, '')}?text=${encodeURIComponent(
    `Namaste ${product.sellerName}, I am interested in your "${product.name}" listed on GAU Marketplace at ${formatCurrency(product.price)}/${product.unit}.`
  )}`;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={product.name}
      maxWidth="max-w-3xl"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Image Gallery */}
        <div>
          <div className="rounded-xl overflow-hidden bg-stone-100 h-64 mb-3 border border-stone-200">
            <ImageWithFallback
              src={images[activeImage]}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>
          {images.length > 1 && (
            <div className="flex gap-2">
              {images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImage(idx)}
                  className={`w-16 h-16 rounded-lg overflow-hidden border-2 transition-all ${
                    activeImage === idx
                      ? 'border-[#2E7D32] scale-105'
                      : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <ImageWithFallback
                    src={img}
                    alt={`${product.name} ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Details */}
        <div className="flex flex-col">
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-[#2E7D32] text-xs font-semibold">
              {product.category}
            </span>
            <span className="inline-flex items-center gap-1 text-xs font-medium text-[#5C6B5E]">
              <Navigation className="w-3.5 h-3.5 text-[#2E7D32]" />
              {distanceKm} km from {userDistrict}
            </span>
          </div>

          <div className="flex items-baseline gap-2 mb-3">
            <span className="text-3xl font-extrabold text-[#133C24] font-display">
              {formatCurrency(product.price)}
            </span>
            <span className="text-sm text-[#5C6B5E]">/ {product.unit}</span>
          </div>

          <p className="text-sm text-[#5C6B5E] leading-relaxed mb-4">
            {product.description}
          </p>

          {/* Livestock specific details */}
          {product.type === 'livestock' && product.livestockDetails && (
            <div className="mb-4 p-3.5 rounded-xl bg-[#FAF8F4] border border-stone-200 space-y-1.5 text-xs">
              <p className="font-bold text-[#133C24] uppercase tracking-wider text-[11px] mb-1">
                Livestock Health &amp; Breed Profile
              </p>
              <div className="grid grid-cols-2 gap-2">
                <p><span className="text-[#5C6B5E]">Animal:</span> <strong>{product.livestockDetails.animalType}</strong></p>
                <p><span className="text-[#5C6B5E]">Breed:</span> <strong>{product.livestockDetails.breed}</strong></p>
                <p><span className="text-[#5C6B5E]">Age:</span> <strong>{product.livestockDetails.age}</strong></p>
                <p><span className="text-[#5C6B5E]">Gender:</span> <strong>{product.livestockDetails.gender}</strong></p>
              </div>
              <p className="pt-1 text-emerald-800">
                <ShieldCheck className="w-3.5 h-3.5 inline mr-1" />
                {product.livestockDetails.healthDetails}
              </p>
            </div>
          )}

          {/* Metadata grid */}
          <div className="space-y-2 text-xs text-[#1A241B] bg-stone-50 p-3.5 rounded-xl border border-stone-100 mb-4">
            <div className="flex items-center justify-between">
              <span className="text-[#5C6B5E]">Available Stock:</span>
              <span className="font-bold">
                {product.availableQuantity} {product.unit}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[#5C6B5E]">Delivery Option:</span>
              <span className="font-semibold inline-flex items-center gap-1">
                <Truck className="w-3.5 h-3.5 text-[#2E7D32]" />
                {product.deliveryAvailable ? t.common.deliveryYes : t.common.pickupOnly}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[#5C6B5E]">Available From:</span>
              <span className="font-medium inline-flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-[#2E7D32]" />
                {formatDate(product.availabilityDate)}
              </span>
            </div>
            <div className="pt-2 border-t border-stone-200/70">
              <p className="font-semibold text-[#133C24]">{product.sellerName}</p>
              <p className="text-[#5C6B5E] flex items-center gap-1 mt-0.5">
                <MapPin className="w-3.5 h-3.5 text-[#2E7D32]" />
                {product.pickupLocation}
              </p>
              <p className="text-[#5C6B5E] flex items-center gap-1 mt-0.5">
                <Phone className="w-3.5 h-3.5 text-[#2E7D32]" />
                {product.sellerMobile}
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-2 gap-2.5 mt-auto">
            <button
              disabled={outOfStock}
              onClick={() => {
                onClose();
                onOpenOrder(product);
              }}
              className="col-span-2 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#2E7D32] hover:bg-[#256628] disabled:bg-stone-300 text-white text-sm font-semibold transition-colors"
            >
              <ShoppingBag className="w-4 h-4" />
              {outOfStock ? t.common.outOfStock : t.common.placeOrder}
            </button>

            <button
              onClick={() => {
                onClose();
                onOpenEnquiry(product);
              }}
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-[#133C24] hover:bg-[#0B2616] text-white text-xs font-semibold transition-colors"
            >
              <Send className="w-3.5 h-3.5" />
              {t.common.sendEnquiry}
            </button>

            <button
              onClick={() => toggleWishlist(product.id)}
              className={`inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-semibold transition-colors ${
                isSaved
                  ? 'bg-rose-50 border-rose-200 text-rose-700'
                  : 'border-stone-200 text-[#133C24] hover:bg-stone-50'
              }`}
            >
              <Heart className={`w-3.5 h-3.5 ${isSaved ? 'fill-current' : ''}`} />
              {isSaved ? t.common.saved : t.common.addToWishlist}
            </button>

            <button
              onClick={handleContactSeller}
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl border border-stone-200 hover:bg-stone-50 text-xs font-semibold text-[#133C24]"
            >
              <Phone className="w-3.5 h-3.5 text-[#2E7D32]" />
              {t.common.contactSeller}
            </button>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-50 border border-emerald-200 hover:bg-emerald-100 text-xs font-semibold text-emerald-800"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              {t.common.whatsappSeller}
            </a>
          </div>
        </div>
      </div>
    </Modal>
  );
}
