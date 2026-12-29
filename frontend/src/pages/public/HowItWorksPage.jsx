import React from 'react';
import { Link } from 'react-router-dom';
import { Search, MessageSquare, Truck, ShieldCheck, ArrowRight } from 'lucide-react';

export default function HowItWorksPage() {
  const buyerSteps = [
    {
      icon: Search,
      title: '1. Discover Local Fodder',
      desc: 'Choose your Bihar district and filter by 10 km, 20 km, or 50 km radius to find nearby Wheat Bhusa, Hara Chara, Maize Silage, or Livestock.',
    },
    {
      icon: MessageSquare,
      title: '2. Enquire or Order Directly',
      desc: 'Inspect quality, stock, and delivery availability. Send an enquiry, WhatsApp the seller, or place an order directly.',
    },
    {
      icon: Truck,
      title: '3. Track Pickup to Delivery',
      desc: 'Follow your order status from Confirmed and Processing to Ready for Pickup, Out for Delivery, and Delivered.',
    },
  ];

  const sellerSteps = [
    {
      title: '1. Register & Verify',
      desc: 'Create a Seller profile as a Dairy Farmer, FPO, or Agri-Residue Supplier.',
    },
    {
      title: '2. List Fodder or Livestock',
      desc: 'Add quantity, unit (Quintal, Trolley, Bundle, Kg), pricing, photos, and delivery availability.',
    },
    {
      title: '3. Fulfill Orders & Grow',
      desc: 'Respond to buyer enquiries, update order statuses, and track sales history from your dashboard.',
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-14">
      <div className="text-center max-w-2xl mx-auto">
        <span className="text-xs font-bold uppercase tracking-wider text-[#2E7D32]">
          Simple &amp; Transparent Workflow
        </span>
        <h1 className="text-3xl sm:text-4xl font-bold text-[#133C24] font-display mt-1 mb-3">
          How GAU Marketplace Works
        </h1>
        <p className="text-sm sm:text-base text-[#5C6B5E]">
          Built for dairy farmers, gaushalas, FPOs, and agricultural residue suppliers across Bihar.
        </p>
      </div>

      <div>
        <h2 className="text-xl font-bold text-[#133C24] font-display mb-5">
          For Buyers &amp; Dairy Owners
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {buyerSteps.map((s) => {
            const Icon = s.icon;
            return (
              <div key={s.title} className="gau-card p-6">
                <div className="w-11 h-11 rounded-xl bg-emerald-50 text-[#2E7D32] flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-[#133C24] mb-2">{s.title}</h3>
                <p className="text-sm text-[#5C6B5E] leading-relaxed">{s.desc}</p>
              </div>
            );
          })}
        </div>
      </div>

      <div className="gau-gradient-forest text-white rounded-3xl p-8 sm:p-10">
        <div className="flex items-center gap-2 text-emerald-300 text-xs font-bold uppercase tracking-wider mb-2">
          <ShieldCheck className="w-4 h-4" />
          For Farmers &amp; Sellers
        </div>
        <h2 className="text-2xl font-bold font-display mb-6">
          Turn Agricultural Residue &amp; Green Fodder into Steady Income
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {sellerSteps.map((s) => (
            <div key={s.title} className="bg-white/10 border border-white/15 rounded-2xl p-5">
              <h3 className="font-bold text-white mb-1.5">{s.title}</h3>
              <p className="text-sm text-stone-200">{s.desc}</p>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            to="/marketplace"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-[#0B2616] text-sm font-bold"
          >
            Explore Marketplace <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            to="/login"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 text-white text-sm font-bold"
          >
            Try Demo Login
          </Link>
        </div>
      </div>
    </div>
  );
}
