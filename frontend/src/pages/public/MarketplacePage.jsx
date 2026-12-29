import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Search,
  SlidersHorizontal,
  RotateCcw,
  Navigation,
  MapPin,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import {
  BIHAR_DISTRICTS,
  PRODUCT_CATEGORIES,
  DISTANCE_OPTIONS,
} from '../../utils/constants';
import { calculateDistanceKm } from '../../utils/formatters';
import ProductCard from '../../components/marketplace/ProductCard';
import ProductDetailModal from '../../components/marketplace/ProductDetailModal';
import OrderModal from '../../components/marketplace/OrderModal';
import EnquiryModal from '../../components/marketplace/EnquiryModal';
import EmptyState from '../../components/common/EmptyState';

export default function MarketplacePage({ forcedType = null }) {
  const { products, userDistrict, setUserDistrict } = useApp();
  const [searchParams] = useSearchParams();

  const [search, setSearch] = useState(searchParams.get('q') || '');
  const [category, setCategory] = useState(searchParams.get('category') || 'All');
  const [districtFilter, setDistrictFilter] = useState(
    searchParams.get('district') || 'All'
  );
  const [maxPrice, setMaxPrice] = useState('');
  const [distanceLimit, setDistanceLimit] = useState(500);
  const [customDistance, setCustomDistance] = useState('');
  const [availability, setAvailability] = useState('all'); // all | inStock | delivery
  const [sortBy, setSortBy] = useState('distance'); // distance | priceAsc | priceDesc

  const [detailProduct, setDetailProduct] = useState(null);
  const [orderProduct, setOrderProduct] = useState(null);
  const [enquiryProduct, setEnquiryProduct] = useState(null);

  useEffect(() => {
    const q = searchParams.get('q');
    const cat = searchParams.get('category');
    const dist = searchParams.get('district');
    if (q !== null) setSearch(q);
    if (cat !== null) setCategory(cat);
    if (dist !== null) setDistrictFilter(dist);
  }, [searchParams]);

  const effectiveDistance = customDistance
    ? Number(customDistance)
    : Number(distanceLimit);

  const filteredProducts = useMemo(() => {
    return products
      .filter((p) => p.isActive && p.approvalStatus === 'Approved')
      .filter((p) => (forcedType ? p.type === forcedType : true))
      .map((p) => ({
        ...p,
        distanceKm: calculateDistanceKm(
          userDistrict,
          p.district,
          p.id.charCodeAt(p.id.length - 1)
        ),
      }))
      .filter((p) => {
        if (search.trim()) {
          const q = search.toLowerCase();
          const match =
            p.name.toLowerCase().includes(q) ||
            p.category.toLowerCase().includes(q) ||
            p.district.toLowerCase().includes(q) ||
            p.sellerName.toLowerCase().includes(q);
          if (!match) return false;
        }
        if (category !== 'All' && p.category !== category) return false;
        if (districtFilter !== 'All' && p.district !== districtFilter) return false;
        if (maxPrice && p.price > Number(maxPrice)) return false;
        if (effectiveDistance < 500 && p.distanceKm > effectiveDistance) return false;
        if (availability === 'inStock' && p.availableQuantity <= 0) return false;
        if (availability === 'delivery' && !p.deliveryAvailable) return false;
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'priceAsc') return a.price - b.price;
        if (sortBy === 'priceDesc') return b.price - a.price;
        return a.distanceKm - b.distanceKm;
      });
  }, [
    products,
    forcedType,
    userDistrict,
    search,
    category,
    districtFilter,
    maxPrice,
    effectiveDistance,
    availability,
    sortBy,
  ]);

  const resetFilters = () => {
    setSearch('');
    setCategory('All');
    setDistrictFilter('All');
    setMaxPrice('');
    setDistanceLimit(500);
    setCustomDistance('');
    setAvailability('all');
    setSortBy('distance');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#133C24] font-display">
            {forcedType === 'livestock'
              ? 'Verified Livestock Marketplace'
              : 'GAU Fodder & Livestock Marketplace'}
          </h1>
          <p className="text-sm text-[#5C6B5E] mt-1">
            Comparing distance from <strong>{userDistrict}</strong> • {filteredProducts.length} listings found
          </p>
        </div>

        {/* My District Selector */}
        <div className="flex items-center gap-2 bg-white px-3.5 py-2 rounded-xl border border-stone-200 shadow-xs self-start">
          <MapPin className="w-4 h-4 text-[#2E7D32]" />
          <span className="text-xs font-medium text-[#5C6B5E]">My Location:</span>
          <select
            value={userDistrict}
            onChange={(e) => setUserDistrict(e.target.value)}
            className="text-sm font-bold text-[#133C24] bg-transparent focus:outline-none cursor-pointer"
          >
            {BIHAR_DISTRICTS.map((d) => (
              <option key={d.name} value={d.name}>
                {d.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Filter Panel */}
      <div className="gau-card p-5 mb-7 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm font-bold text-[#133C24]">
            <SlidersHorizontal className="w-4 h-4 text-[#2E7D32]" />
            <span>Search &amp; Smart Filters</span>
          </div>
          <button
            onClick={resetFilters}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2E7D32] hover:underline"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset Filters
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {/* Search */}
          <div className="relative">
            <Search className="w-4 h-4 text-stone-400 absolute left-3 top-3" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search bhusa, silage, cow..."
              className="w-full pl-9 pr-3 py-2 rounded-xl border border-stone-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#2E7D32]"
            />
          </div>

          {/* Category */}
          {!forcedType && (
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="px-3 py-2 rounded-xl border border-stone-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#2E7D32]"
            >
              <option value="All">All Categories</option>
              {PRODUCT_CATEGORIES.map((c) => (
                <option key={c.id} value={c.name}>
                  {c.name}
                </option>
              ))}
            </select>
          )}

          {/* District */}
          <select
            value={districtFilter}
            onChange={(e) => setDistrictFilter(e.target.value)}
            className="px-3 py-2 rounded-xl border border-stone-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#2E7D32]"
          >
            <option value="All">All Bihar Districts</option>
            {BIHAR_DISTRICTS.map((d) => (
              <option key={d.name} value={d.name}>
                {d.name}
              </option>
            ))}
          </select>

          {/* Max Price */}
          <input
            type="number"
            min={0}
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            placeholder="Max Price (₹)"
            className="px-3 py-2 rounded-xl border border-stone-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#2E7D32]"
          />

          {/* Distance */}
          <select
            value={distanceLimit}
            onChange={(e) => {
              setDistanceLimit(Number(e.target.value));
              setCustomDistance('');
            }}
            className="px-3 py-2 rounded-xl border border-stone-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#2E7D32]"
          >
            {DISTANCE_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>

          {/* Custom Distance */}
          <div className="relative">
            <Navigation className="w-4 h-4 text-stone-400 absolute left-3 top-3" />
            <input
              type="number"
              min={1}
              max={500}
              value={customDistance}
              onChange={(e) => setCustomDistance(e.target.value)}
              placeholder="Custom distance (km)"
              className="w-full pl-9 pr-3 py-2 rounded-xl border border-stone-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#2E7D32]"
            />
          </div>

          {/* Availability */}
          <select
            value={availability}
            onChange={(e) => setAvailability(e.target.value)}
            className="px-3 py-2 rounded-xl border border-stone-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#2E7D32]"
          >
            <option value="all">All Availability</option>
            <option value="inStock">In Stock Only</option>
            <option value="delivery">Delivery Available</option>
          </select>

          {/* Sort */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-3 py-2 rounded-xl border border-stone-200 text-sm bg-white font-medium focus:outline-none focus:ring-2 focus:ring-[#2E7D32]"
          >
            <option value="distance">Sort: Nearest First</option>
            <option value="priceAsc">Sort: Price Low to High</option>
            <option value="priceDesc">Sort: Price High to Low</option>
          </select>
        </div>
      </div>

      {/* Results Grid */}
      {filteredProducts.length === 0 ? (
        <EmptyState
          title="No matching listings found"
          description="Try increasing your distance radius, clearing the max price filter, or switching to another Bihar district."
          action={
            <button
              onClick={resetFilters}
              className="px-4 py-2 rounded-xl bg-[#2E7D32] text-white text-sm font-semibold"
            >
              Reset All Filters
            </button>
          }
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onViewDetails={setDetailProduct}
              onPlaceOrder={setOrderProduct}
            />
          ))}
        </div>
      )}

      {/* Modals */}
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
