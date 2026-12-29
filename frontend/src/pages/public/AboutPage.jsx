import React from 'react';
import { Sprout, HeartHandshake, Leaf, Award } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#2E7D32]">
            Swasth Pashu, Khushal Kisan
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold text-[#133C24] font-display mt-2 mb-4">
            Building Bihar&apos;s Organized Animal Nutrition &amp; Livestock Network
          </h1>
          <p className="text-sm sm:text-base text-[#5C6B5E] leading-relaxed mb-4">
            GAU Marketplace connects dairy farmers, gaushalas, and livestock owners directly with fodder growers, FPOs, and agricultural residue suppliers. Instead of burning paddy or wheat stubble, farmers monetize crop residue as high-value animal feed.
          </p>
          <p className="text-sm sm:text-base text-[#5C6B5E] leading-relaxed">
            Our platform brings transparent district-level pricing, distance-based matching, and verified livestock listings to 10+ districts across Bihar.
          </p>
        </div>
        <div className="rounded-3xl overflow-hidden shadow-lg border border-stone-200 h-80">
          <img
            src="https://images.unsplash.com/photo-1500595046743-cd271d694d30?auto=format&fit=crop&w=1200&q=80"
            alt="Dairy cattle grazing in green pasture"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {[
          { icon: Sprout, title: 'Zero Stubble Burning', desc: 'Converting wheat & paddy straw into profitable cattle roughage.' },
          { icon: HeartHandshake, title: 'Fair Farmer Income', desc: 'Direct farm-to-farm trade without layers of middlemen.' },
          { icon: Leaf, title: 'Year-Round Nutrition', desc: 'Promoting maize silage & hydroponic green fodder adoption.' },
          { icon: Award, title: 'Verified Livestock', desc: 'Transparent breed, age, lactation, and vaccination records.' },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.title} className="gau-card p-6">
              <div className="w-11 h-11 rounded-xl bg-emerald-50 text-[#2E7D32] flex items-center justify-center mb-3">
                <Icon className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-[#133C24] mb-1.5">{item.title}</h3>
              <p className="text-xs text-[#5C6B5E] leading-relaxed">{item.desc}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
