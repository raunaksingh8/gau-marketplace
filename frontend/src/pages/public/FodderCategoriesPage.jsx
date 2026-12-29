import React from 'react';
import { Link } from 'react-router-dom';
import { Wheat, ArrowRight } from 'lucide-react';
import { PRODUCT_CATEGORIES } from '../../utils/constants';
import { useApp } from '../../context/AppContext';

export default function FodderCategoriesPage() {
  const { products, language } = useApp();
  const fodderCats = PRODUCT_CATEGORIES.filter((c) => c.type === 'fodder');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="max-w-2xl mb-10">
        <span className="text-xs font-bold uppercase tracking-wider text-[#2E7D32]">
          Fodder &amp; Agri-Residue Directory
        </span>
        <h1 className="text-3xl sm:text-4xl font-bold text-[#133C24] font-display mt-1 mb-3">
          Animal Fodder Categories
        </h1>
        <p className="text-sm sm:text-base text-[#5C6B5E]">
          Explore dry roughage, fresh green fodder, fermented maize silage, hydroponic sprouts, and protein concentrates sourced directly from Bihar farmers.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {fodderCats.map((cat) => {
          const matching = products.filter(
            (p) => p.category === cat.name && p.isActive && p.approvalStatus === 'Approved'
          );
          const minPrice = matching.length
            ? Math.min(...matching.map((m) => m.price))
            : null;

          return (
            <div key={cat.id} className="gau-card gau-card-hover p-6 flex flex-col">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-[#2E7D32] flex items-center justify-center">
                  <Wheat className="w-6 h-6" />
                </div>
                <span className="px-3 py-1 rounded-full bg-[#FAF8F4] border border-stone-200 text-xs font-semibold text-[#133C24]">
                  {matching.length} Active Listings
                </span>
              </div>

              <h2 className="text-xl font-bold text-[#133C24] font-display">
                {language === 'hi' ? cat.hiName : cat.name}
              </h2>
              <p className="text-xs font-medium text-[#2E7D32] mb-2">{cat.hiName}</p>
              <p className="text-sm text-[#5C6B5E] leading-relaxed flex-1 mb-5">
                {cat.description}
              </p>

              <div className="pt-4 border-t border-stone-100 flex items-center justify-between">
                <span className="text-xs text-[#5C6B5E]">
                  {minPrice ? `Starts from ₹${minPrice}` : 'Check availability'}
                </span>
                <Link
                  to={`/marketplace?category=${encodeURIComponent(cat.name)}`}
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#2E7D32] hover:underline"
                >
                  Browse <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
