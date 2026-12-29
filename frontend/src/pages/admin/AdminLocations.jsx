import React from 'react';
import { MapPin } from 'lucide-react';
import { BIHAR_DISTRICTS } from '../../utils/constants';
import { useApp } from '../../context/AppContext';
import { formatCurrency } from '../../utils/formatters';

export default function AdminLocations() {
  const { users, products, orders } = useApp();

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-[#133C24] font-display">
          Location Management (Bihar Districts)
        </h2>
        <p className="text-sm text-[#5C6B5E]">
          Active regional hubs, seller density, and district-wise trade volume.
        </p>
      </div>

      <div className="gau-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-[#FAF8F4] border-b border-stone-200 text-xs text-[#5C6B5E] uppercase">
              <tr>
                <th className="text-left px-5 py-3.5 font-semibold">District</th>
                <th className="text-left px-5 py-3.5 font-semibold">Coordinates</th>
                <th className="text-left px-5 py-3.5 font-semibold">Sellers</th>
                <th className="text-left px-5 py-3.5 font-semibold">Buyers</th>
                <th className="text-left px-5 py-3.5 font-semibold">Listings</th>
                <th className="text-left px-5 py-3.5 font-semibold">Order Volume</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {BIHAR_DISTRICTS.map((d) => {
                const dSellers = users.filter((u) => u.role === 'seller' && u.district === d.name).length;
                const dBuyers = users.filter((u) => u.role === 'buyer' && u.district === d.name).length;
                const dListings = products.filter((p) => p.district === d.name).length;
                const dRev = orders
                  .filter((o) => o.sellerDistrict === d.name && o.status !== 'Cancelled')
                  .reduce((s, o) => s + o.totalAmount, 0);

                return (
                  <tr key={d.name} className="hover:bg-stone-50/70">
                    <td className="px-5 py-3.5 font-semibold text-[#133C24] flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-[#2E7D32]" />
                      {d.name}
                    </td>
                    <td className="px-5 py-3.5 font-mono text-xs text-[#5C6B5E]">
                      {d.lat.toFixed(2)}°N, {d.lng.toFixed(2)}°E
                    </td>
                    <td className="px-5 py-3.5">{dSellers}</td>
                    <td className="px-5 py-3.5">{dBuyers}</td>
                    <td className="px-5 py-3.5 font-medium">{dListings}</td>
                    <td className="px-5 py-3.5 font-bold text-[#2E7D32]">
                      {formatCurrency(dRev)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
