import React, { useState } from 'react';
import { Heart } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import ProductCard from '../../components/marketplace/ProductCard';
import ProductDetailModal from '../../components/marketplace/ProductDetailModal';
import OrderModal from '../../components/marketplace/OrderModal';
import EnquiryModal from '../../components/marketplace/EnquiryModal';
import EmptyState from '../../components/common/EmptyState';

export default function BuyerSaved() {
  const { products, wishlist } = useApp();
  const [detailProduct, setDetailProduct] = useState(null);
  const [orderProduct, setOrderProduct] = useState(null);
  const [enquiryProduct, setEnquiryProduct] = useState(null);

  const savedProducts = products.filter((p) => wishlist.includes(p.id));

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-[#133C24] font-display">Saved Products</h2>
        <p className="text-sm text-[#5C6B5E]">
          Your shortlisted fodder and livestock listings ({savedProducts.length}).
        </p>
      </div>

      {savedProducts.length === 0 ? (
        <EmptyState
          icon={Heart}
          title="Your wishlist is empty"
          description="Click the heart icon on any product card in the marketplace to save it here."
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {savedProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onViewDetails={setDetailProduct}
              onPlaceOrder={setOrderProduct}
            />
          ))}
        </div>
      )}

      <ProductDetailModal
        product={detailProduct}
        isOpen={Boolean(detailProduct)}
        onClose={() => setDetailProduct(null)}
        onOpenOrder={setOrderProduct}
        onOpenEnquiry={setEnquiryProduct}
      />
      <OrderModal
        product={orderProduct}
        isOpen={Boolean(orderProduct)}
        onClose={() => setOrderProduct(null)}
      />
      <EnquiryModal
        product={enquiryProduct}
        isOpen={Boolean(enquiryProduct)}
        onClose={() => setEnquiryProduct(null)}
      />
    </div>
  );
}
