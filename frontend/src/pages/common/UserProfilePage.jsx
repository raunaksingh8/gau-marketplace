import React, { useState } from 'react';
import { Save } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { BIHAR_DISTRICTS, SELLER_TYPES } from '../../utils/constants';
import StatusBadge from '../../components/common/StatusBadge';

export default function UserProfilePage() {
  const { currentUser, updateProfile } = useApp();
  const [name, setName] = useState(currentUser?.name || '');
  const [mobile, setMobile] = useState(currentUser?.mobile || '');
  const [district, setDistrict] = useState(currentUser?.district || 'Patna');
  const [village, setVillage] = useState(currentUser?.village || '');
  const [farmSize, setFarmSize] = useState(currentUser?.farmSize || '');
  const [sellerType, setSellerType] = useState(currentUser?.sellerType || SELLER_TYPES[0]);

  const handleSubmit = (e) => {
    e.preventDefault();
    updateProfile({
      name,
      mobile,
      district,
      village,
      farmSize: currentUser?.role === 'buyer' ? farmSize : undefined,
      sellerType: currentUser?.role === 'seller' ? sellerType : undefined,
    });
  };

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-[#133C24] font-display">Profile Information</h2>
        <p className="text-sm text-[#5C6B5E]">
          Update your contact details and Bihar district location.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="gau-card p-6 space-y-4">
        <div className="flex items-center justify-between pb-4 border-b border-stone-100">
          <div>
            <p className="font-bold text-[#133C24]">{currentUser?.email}</p>
            <p className="text-xs text-[#5C6B5E] capitalize">Role: {currentUser?.role}</p>
          </div>
          <StatusBadge status={currentUser?.verificationStatus || 'Verified'} />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-[#133C24] mb-1">Full Name</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#2E7D32]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#133C24] mb-1">Mobile Number</label>
            <input
              type="tel"
              required
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#2E7D32]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#133C24] mb-1">District</label>
            <select
              value={district}
              onChange={(e) => setDistrict(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#2E7D32]"
            >
              {BIHAR_DISTRICTS.map((d) => (
                <option key={d.name} value={d.name}>{d.name}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#133C24] mb-1">Village / Block</label>
            <input
              type="text"
              value={village}
              onChange={(e) => setVillage(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#2E7D32]"
            />
          </div>
        </div>

        {currentUser?.role === 'buyer' && (
          <div>
            <label className="block text-xs font-semibold text-[#133C24] mb-1">Dairy / Herd Size</label>
            <input
              type="text"
              value={farmSize}
              onChange={(e) => setFarmSize(e.target.value)}
              placeholder="e.g. 18 Milch Cows"
              className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#2E7D32]"
            />
          </div>
        )}

        {currentUser?.role === 'seller' && (
          <div>
            <label className="block text-xs font-semibold text-[#133C24] mb-1">Seller Type</label>
            <select
              value={sellerType}
              onChange={(e) => setSellerType(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#2E7D32]"
            >
              {SELLER_TYPES.map((st) => (
                <option key={st} value={st}>{st}</option>
              ))}
            </select>
          </div>
        )}

        <button
          type="submit"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#2E7D32] hover:bg-[#256628] text-white text-sm font-bold"
        >
          <Save className="w-4 h-4" />
          Save Profile
        </button>
      </form>
    </div>
  );
}
