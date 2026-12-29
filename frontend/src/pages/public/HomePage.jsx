import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Search,
  MapPin,
  ArrowRight,
  Sprout,
  ShieldCheck,
  Truck,
  IndianRupee,
  Users,
  Star,
  Navigation,
  Wheat,
  CheckCircle2,
  Quote,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { BIHAR_DISTRICTS, PRODUCT_CATEGORIES } from '../../utils/constants';
import { calculateDistanceKm } from '../../utils/formatters';
import ProductCard from '../../components/marketplace/ProductCard';
import ProductDetailModal from '../../components/marketplace/ProductDetailModal';
import OrderModal from '../../components/marketplace/OrderModal';
import EnquiryModal from '../../components/marketplace/EnquiryModal';
import ImageWithFallback from '../../components/common/ImageWithFallback';

export default function HomePage() {
  const { products, users, userDistrict, setUserDistrict, t, language } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [detailProduct, setDetailProduct] = useState(null);
  const [orderProduct, setOrderProduct] = useState(null);
  const [enquiryProduct, setEnquiryProduct] = useState(null);
  const navigate = useNavigate();

  const handleHeroSearch = (e) => {
    e.preventDefault();
    navigate(`/marketplace?q=${encodeURIComponent(searchQuery.trim())}&district=${encodeURIComponent(userDistrict)}`);
  };

  const approvedProducts = products.filter(
    (p) => p.isActive && p.approvalStatus === 'Approved'
  );

  const featuredProducts = approvedProducts
    .filter((p) => p.featured)
    .slice(0, 6);

  const nearbySellers = users
    .filter((u) => u.role === 'seller' && u.status === 'Active')
    .map((s) => ({
      ...s,
      distanceKm: calculateDistanceKm(userDistrict, s.district, s.name.length),
    }))
    .sort((a, b) => a.distanceKm - b.distanceKm)
    .slice(0, 4);

  const testimonials = [
    {
      name: 'Pankaj Kumar Verma',
      role: 'Teghra Gaushala, Begusarai (35 Cattle)',
      quote:
        'Earlier we had to visit 4 mandis to arrange dry wheat bhusa before monsoon. On GAU Marketplace, we booked 2 trolleys from a verified seller 6 km away at transparent rates.',
    },
    {
      name: 'Sunita Devi',
      role: 'Pusa Road FPO, Samastipur',
      quote:
        'Our women-led FPO now sells paddy straw and pulse chuni directly to dairy farms in Patna and Muzaffarpur without middlemen.',
    },
    {
      name: 'Amitabh Kumar Rai',
      role: 'Phulwari Sharif Dairy, Patna',
      quote:
        'Getting fresh hydroponic fodder and maize silage consistently has improved our herd milk yield by nearly 1.5 litres per cow.',
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#0B2616] text-white">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-45"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1800&q=80')",
          }}
        />
        <div className="absolute inset-0 gau-gradient-hero" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="max-w-3xl"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 backdrop-blur-xs text-xs font-semibold text-emerald-200 mb-5">
              <Sprout className="w-4 h-4 text-emerald-300" />
              <span>{t.hero.badge} • {t.brand.tagline}</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold font-display tracking-tight leading-[1.08] mb-4">
              {t.hero.title}
            </h1>
            <p className="text-base sm:text-xl text-stone-200 mb-8 max-w-2xl leading-relaxed">
              {t.hero.subtitle}
            </p>

            {/* Search + Location Bar */}
            <form
              onSubmit={handleHeroSearch}
              className="bg-white p-2 rounded-2xl shadow-2xl flex flex-col sm:flex-row gap-2 mb-7"
            >
              <div className="flex items-center gap-2 px-3 py-2.5 sm:w-52 border-b sm:border-b-0 sm:border-r border-stone-200">
                <MapPin className="w-4 h-4 text-[#2E7D32] shrink-0" />
                <select
                  value={userDistrict}
                  onChange={(e) => setUserDistrict(e.target.value)}
                  className="w-full text-sm font-semibold text-[#133C24] bg-transparent focus:outline-none cursor-pointer"
                >
                  {BIHAR_DISTRICTS.map((d) => (
                    <option key={d.name} value={d.name}>
                      {d.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex-1 flex items-center gap-2 px-3 py-2">
                <Search className="w-4 h-4 text-stone-400 shrink-0" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t.hero.searchPlaceholder}
                  className="w-full text-sm text-[#1A241B] placeholder:text-stone-400 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="px-6 py-3 rounded-xl bg-[#2E7D32] hover:bg-[#256628] text-white text-sm font-bold transition-colors shrink-0"
              >
                {t.common.search}
              </button>
            </form>

            {/* Two Prominent CTAs */}
            <div className="flex flex-wrap items-center gap-3.5">
              <Link
                to="/marketplace"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-[#0B2616] font-bold text-sm transition-colors shadow-lg"
              >
                <span>{t.hero.ctaExplore}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/seller/add-product"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/15 hover:bg-white/25 border border-white/30 text-white font-bold text-sm backdrop-blur-xs transition-colors"
              >
                <span>{t.hero.ctaSell}</span>
              </Link>
            </div>
          </motion.div>

          {/* Trust metrics strip */}
          <div className="mt-12 pt-8 border-t border-white/15 grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-4xl">
            {[
              { label: 'Active Fodder & Livestock', value: `${approvedProducts.length}+` },
              { label: 'Verified Bihar Sellers', value: '10+ Districts' },
              { label: 'Farm-Gate Savings', value: 'Up to 18%' },
              { label: 'Kisan Support', value: 'Hindi & English' },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="text-2xl font-extrabold font-display text-emerald-300">
                  {stat.value}
                </p>
                <p className="text-xs text-stone-300 mt-0.5">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Product Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#133C24] font-display">
              {t.sections.categoriesTitle}
            </h2>
            <p className="text-sm text-[#5C6B5E] mt-1">
              {t.sections.categoriesSubtitle}
            </p>
          </div>
          <Link
            to="/fodder-categories"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2E7D32] hover:underline"
          >
            {t.common.viewAll} <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {PRODUCT_CATEGORIES.map((cat) => {
            const count = approvedProducts.filter((p) => p.category === cat.name).length;
            return (
              <Link
                key={cat.id}
                to={`/marketplace?category=${encodeURIComponent(cat.name)}`}
                className="gau-card gau-card-hover p-5 flex flex-col justify-between group"
              >
                <div className="w-11 h-11 rounded-xl bg-emerald-50 text-[#2E7D32] flex items-center justify-center mb-3 group-hover:bg-[#2E7D32] group-hover:text-white transition-colors">
                  <Wheat className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-[#133C24] text-sm sm:text-base">
                    {language === 'hi' ? cat.hiName : cat.name}
                  </h3>
                  <p className="text-xs text-[#5C6B5E] mt-1 line-clamp-2">
                    {cat.description}
                  </p>
                </div>
                <p className="text-xs font-semibold text-[#2E7D32] mt-3">
                  {count} Listings →
                </p>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Featured Products */}
      <section className="bg-white/70 border-y border-stone-200/70 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#133C24] font-display">
                {t.sections.featuredTitle}
              </h2>
              <p className="text-sm text-[#5C6B5E] mt-1">
                {t.sections.featuredSubtitle}
              </p>
            </div>
            <Link
              to="/marketplace"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2E7D32] hover:underline"
            >
              {t.common.viewAll} <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onViewDetails={setDetailProduct}
                onPlaceOrder={setOrderProduct}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Nearby Sellers */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#133C24] font-display">
              {t.sections.nearbyTitle}
            </h2>
            <p className="text-sm text-[#5C6B5E] mt-1">
              Showing closest verified suppliers to <strong>{userDistrict}</strong>
            </p>
          </div>
          <Link
            to="/marketplace"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2E7D32] hover:underline"
          >
            Compare All Sellers <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {nearbySellers.map((seller) => (
            <div key={seller.id} className="gau-card p-5 flex flex-col">
              <div className="flex items-center gap-3 mb-3">
                <ImageWithFallback
                  src={seller.avatar}
                  alt={seller.name}
                  className="w-12 h-12 rounded-full object-cover border border-stone-200"
                />
                <div className="min-w-0">
                  <h3 className="font-bold text-[#133C24] text-sm truncate">
                    {seller.name}
                  </h3>
                  <p className="text-xs text-[#2E7D32] font-medium truncate">
                    {seller.sellerType}
                  </p>
                </div>
              </div>

              <div className="space-y-1.5 text-xs text-[#5C6B5E] mb-4">
                <p className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#2E7D32]" />
                  {seller.village}, {seller.district}
                </p>
                <p className="flex items-center gap-1.5">
                  <Navigation className="w-3.5 h-3.5 text-[#2E7D32]" />
                  <span>{seller.distanceKm} km from {userDistrict}</span>
                </p>
                <p className="flex items-center gap-1.5">
                  <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                  <span>{seller.rating} Rating • {seller.totalSalesCount} Orders</span>
                </p>
              </div>

              <Link
                to={`/marketplace?district=${encodeURIComponent(seller.district)}`}
                className="mt-auto text-center py-2 rounded-xl bg-emerald-50 hover:bg-[#2E7D32] text-[#2E7D32] hover:text-white text-xs font-semibold transition-colors"
              >
                View District Listings
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* How GAU Works */}
      <section className="gau-gradient-forest text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold font-display mb-2">
              {t.sections.howTitle}
            </h2>
            <p className="text-sm text-emerald-100/85">
              {t.sections.howSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                step: '01',
                title: 'Search by District & Distance',
                desc: 'Select your Bihar district and filter fodder or livestock within 10 km, 20 km, or 50 km.',
              },
              {
                step: '02',
                title: 'Compare Price & Quality',
                desc: 'Check per-quintal rates, stock availability, vet health cards, and delivery options.',
              },
              {
                step: '03',
                title: 'Enquire or Place Order',
                desc: 'Message or WhatsApp sellers directly, or place an order and track pickup to delivery.',
              },
            ].map((item) => (
              <div
                key={item.step}
                className="p-6 rounded-2xl bg-white/10 border border-white/15 backdrop-blur-xs"
              >
                <span className="text-xs font-extrabold tracking-widest text-amber-400">
                  STEP {item.step}
                </span>
                <h3 className="text-lg font-bold font-display mt-2 mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-stone-200 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose GAU */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#133C24] font-display">
            {t.sections.whyTitle}
          </h2>
          <p className="text-sm text-[#5C6B5E] mt-1">{t.sections.whySubtitle}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            {
              icon: ShieldCheck,
              title: 'Verified Sellers & Cattle',
              desc: 'Every FPO, aggregator, and livestock breeder goes through admin verification.',
            },
            {
              icon: IndianRupee,
              title: 'Transparent Farm Pricing',
              desc: 'Zero hidden mandi commissions. Direct rates per quintal, trolley, bundle, or kg.',
            },
            {
              icon: Truck,
              title: 'Local Logistics Support',
              desc: 'Filter sellers offering tractor-trolley or tempo delivery right to your gaushala.',
            },
            {
              icon: Users,
              title: 'Built for Rural India',
              desc: 'Bilingual English & Hindi interface designed for effortless mobile usage.',
            },
          ].map((feat) => {
            const Icon = feat.icon;
            return (
              <div key={feat.title} className="gau-card p-6">
                <div className="w-11 h-11 rounded-xl bg-emerald-50 text-[#2E7D32] flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-[#133C24] mb-1.5">{feat.title}</h3>
                <p className="text-xs text-[#5C6B5E] leading-relaxed">{feat.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-[#F2EDE2] py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#133C24] font-display text-center mb-10">
            {t.sections.testimonialsTitle}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((item) => (
              <div key={item.name} className="gau-card p-6 flex flex-col">
                <Quote className="w-7 h-7 text-[#2E7D32]/30 mb-3" />
                <p className="text-sm text-[#1A241B] leading-relaxed flex-1 mb-4">
                  &ldquo;{item.quote}&rdquo;
                </p>
                <div className="pt-3 border-t border-stone-100 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#2E7D32] shrink-0" />
                  <div>
                    <p className="text-sm font-bold text-[#133C24]">{item.name}</p>
                    <p className="text-xs text-[#5C6B5E]">{item.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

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
