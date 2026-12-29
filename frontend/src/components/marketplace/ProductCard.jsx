import React from 'react';
import {
  MapPin,
  Heart,
  Truck,
  PackageCheck,
  Navigation,
  ShoppingBag,
  Eye,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { calculateDistanceKm, formatCurrency } from '../../utils/formatters';
import ImageWithFallback from '../common/ImageWithFallback';

export default function ProductCard({
  product,
  onViewDetails,
  onPlaceOrder,
  compact = false,
}) {
  const { wishlist, toggleWishlist, userDistrict, t } = useApp();
  const isSaved = wishlist.includes(product.id);
  const distanceKm = calculateDistanceKm(
    userDistrict,
    product.district,
    product.id.charCodeAt(product.id.length - 1)
  );
  const outOfStock = product.availableQuantity <= 0;

  return (
    <div className="gau-card gau-card-hover overflow-hidden flex flex-col h-full">
      {/* Image */}
      <div className="relative h-48 bg-stone-100 overflow-hidden group">
        <ImageWithFallback
          src={product.images?.[0]}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />

        {/* Top badges */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
          <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-white/95 text-[#133C24] shadow-xs">
            {product.category}
          </span>
          <button
            onClick={(e) => {
              e.stopPropagation();
              toggleWishlist(product.id);
            }}
            className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors shadow-xs ${
              isSaved
                ? 'bg-rose-500 text-white'
                : 'bg-white/90 text-stone-600 hover:text-rose-500'
            }`}
            title={isSaved ? t.common.saved : t.common.addToWishlist}
          >
            <Heart className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
          </button>
        </div>

        {/* Bottom location & distance */}
        <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-white text-xs">
          <span className="inline-flex items-center gap-1 font-medium drop-shadow-xs">
            <MapPin className="w-3.5 h-3.5 text-emerald-300" />
            {product.district}
          </span>
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-black/50 backdrop-blur-xs text-[11px] font-medium">
            <Navigation className="w-3 h-3 text-emerald-300" />
            {distanceKm} {t.common.kmAway}
          </span>
        </div>
      </div>

      {/* Body */}
      <div className="p-4 flex-1 flex flex-col">
        <div className="flex items-start justify-between gap-2 mb-1.5">
          <h3
            onClick={() => onViewDetails?.(product)}
            className="font-bold text-[#133C24] text-base leading-snug line-clamp-2 cursor-pointer hover:text-[#2E7D32] transition-colors"
          >
            {product.name}
          </h3>
        </div>

        <p className="text-xs text-[#5C6B5E] mb-3">
          By <span className="font-medium text-[#1A241B]">{product.sellerName}</span>
        </p>

        {/* Price */}
        <div className="flex items-baseline gap-1.5 mb-3">
          <span className="text-xl font-extrabold text-[#2E7D32] font-display">
            {formatCurrency(product.price)}
          </span>
          <span className="text-xs font-medium text-[#5C6B5E]">
            / {product.unit}
          </span>
        </div>

        {/* Meta pills */}
        {!compact && (
          <div className="flex flex-wrap gap-1.5 mb-4">
            <span
              className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-medium ${
                outOfStock
                  ? 'bg-rose-50 text-rose-700'
                  : 'bg-emerald-50 text-emerald-700'
              }`}
            >
              <PackageCheck className="w-3 h-3" />
              {outOfStock
                ? t.common.outOfStock
                : `${product.availableQuantity} ${product.unit} ${t.common.available}`}
            </span>
            <span
              className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-medium ${
                product.deliveryAvailable
                  ? 'bg-sky-50 text-sky-700'
                  : 'bg-stone-100 text-stone-600'
              }`}
            >
              <Truck className="w-3 h-3" />
              {product.deliveryAvailable ? t.common.deliveryYes : t.common.pickupOnly}
            </span>
          </div>
        )}

        {/* Actions */}
        <div className="mt-auto pt-3 border-t border-stone-100 grid grid-cols-2 gap-2">
          <button
            onClick={() => onViewDetails?.(product)}
            className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl border border-stone-200 hover:border-[#2E7D32] hover:text-[#2E7D32] text-xs font-semibold text-[#133C24] transition-colors"
          >
            <Eye className="w-3.5 h-3.5" />
            Details
          </button>
          <button
            disabled={outOfStock}
            onClick={() => onPlaceOrder?.(product)}
            className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-[#2E7D32] hover:bg-[#256628] disabled:bg-stone-300 disabled:cursor-not-allowed text-white text-xs font-semibold transition-colors"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            {t.common.placeOrder}
          </button>
        </div>
      </div>
    </div>
  );
}
