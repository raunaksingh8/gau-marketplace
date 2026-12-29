import React from 'react';
import { Wheat } from 'lucide-react';
import { PRODUCT_CATEGORIES } from '../../utils/constants';
import { useApp } from '../../context/AppContext';
import { formatCurrency } from '../../utils/formatters';

export default function AdminCategories() {
  const { products, orders } = useApp();

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-[#133C24] font-display">Product Categories</h2>
        <p className="text-sm text-[#5C6B5E]">
          Overview of fodder &amp; livestock categories, active listings, and order volume.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {PRODUCT_CATEGORIES.map((cat) => {
          const catProducts = products.filter((p) => p.category === cat.name);
          const catRevenue = orders
            .filter((o) => o.category === cat.name && o.status !== 'Cancelled')
            .reduce((s, o) => s + o.totalAmount, 0);

          return (
            <div key={cat.id} className="gau-card p-5 space-y-2.5">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 text-[#2E7D32] flex items-center justify-center">
                <Wheat className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-[#133C24]">{cat.name}</h3>
                <p className="text-xs text-[#2E7D32]">{cat.hiName}</p>
              </div>
              <p className="text-xs text-[#5C6B5E] line-clamp-2">{cat.description}</p>
              <div className="pt-2 border-t border-stone-100 flex justify-between text-xs">
                <span className="text-[#5C6B5E]">{catProducts.length} listings</span>
                <span className="font-bold text-[#133C24]">{formatCurrency(catRevenue)}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
