import React, { useState } from 'react';
import { Eye, CheckCircle, XCircle, Ban } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import StatusBadge from '../../components/common/StatusBadge';
import Modal from '../../components/common/Modal';
import { formatDate } from '../../utils/formatters';

export default function AdminSellers() {
  const { users, updateUserStatus } = useApp();
  const [selectedSeller, setSelectedSeller] = useState(null);
  const [search, setSearch] = useState('');

  const sellers = users
    .filter((u) => u.role === 'seller')
    .filter(
      (s) =>
        s.name.toLowerCase().includes(search.toLowerCase()) ||
        s.district.toLowerCase().includes(search.toLowerCase())
    );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-[#133C24] font-display">Seller Management</h2>
          <p className="text-sm text-[#5C6B5E]">
            Verify, approve, or block fodder and livestock sellers ({sellers.length}).
          </p>
        </div>
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search seller or district..."
          className="px-3.5 py-2 rounded-xl border border-stone-200 bg-white text-sm w-full sm:w-64"
        />
      </div>

      <div className="gau-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-[#FAF8F4] border-b border-stone-200 text-xs text-[#5C6B5E] uppercase">
              <tr>
                <th className="text-left px-5 py-3.5 font-semibold">Seller Name</th>
                <th className="text-left px-5 py-3.5 font-semibold">Mobile</th>
                <th className="text-left px-5 py-3.5 font-semibold">District</th>
                <th className="text-left px-5 py-3.5 font-semibold">Type &amp; Joined</th>
                <th className="text-left px-5 py-3.5 font-semibold">Verification / Status</th>
                <th className="text-right px-5 py-3.5 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {sellers.map((s) => (
                <tr key={s.id} className="hover:bg-stone-50/70">
                  <td className="px-5 py-3.5 font-semibold text-[#133C24]">{s.name}</td>
                  <td className="px-5 py-3.5 text-xs text-[#5C6B5E]">{s.mobile}</td>
                  <td className="px-5 py-3.5 text-xs font-medium">{s.district}</td>
                  <td className="px-5 py-3.5">
                    <p className="text-xs font-medium text-[#1A241B]">{s.sellerType}</p>
                    <p className="text-[11px] text-[#5C6B5E]">{formatDate(s.registrationDate)}</p>
                  </td>
                  <td className="px-5 py-3.5">
                    <div className="flex flex-wrap gap-1">
                      <StatusBadge status={s.verificationStatus} />
                      <StatusBadge status={s.status} />
                    </div>
                  </td>
                  <td className="px-5 py-3.5 text-right">
                    <div className="inline-flex items-center gap-1">
                      <button
                        onClick={() => setSelectedSeller(s)}
                        className="p-1.5 rounded-lg border border-stone-200 hover:bg-stone-100 text-[#133C24]"
                        title="View Details"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() =>
                          updateUserStatus(s.id, { verificationStatus: 'Verified', status: 'Active' })
                        }
                        className="p-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-700"
                        title="Approve Seller"
                      >
                        <CheckCircle className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() =>
                          updateUserStatus(s.id, { verificationStatus: 'Rejected' })
                        }
                        className="p-1.5 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-700"
                        title="Reject Verification"
                      >
                        <XCircle className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() =>
                          updateUserStatus(s.id, {
                            status: s.status === 'Blocked' ? 'Active' : 'Blocked',
                          })
                        }
                        className="p-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700"
                        title={s.status === 'Blocked' ? 'Unblock Seller' : 'Block Seller'}
                      >
                        <Ban className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Modal
        isOpen={Boolean(selectedSeller)}
        onClose={() => setSelectedSeller(null)}
        title="Seller Profile Details"
      >
        {selectedSeller && (
          <div className="space-y-3 text-sm">
            <p><strong>Name:</strong> {selectedSeller.name}</p>
            <p><strong>Email:</strong> {selectedSeller.email}</p>
            <p><strong>Mobile:</strong> {selectedSeller.mobile}</p>
            <p><strong>Location:</strong> {selectedSeller.village}, {selectedSeller.district}</p>
            <p><strong>Seller Type:</strong> {selectedSeller.sellerType}</p>
            <p><strong>Registered On:</strong> {formatDate(selectedSeller.registrationDate)}</p>
            <div className="flex gap-2 pt-2">
              <StatusBadge status={selectedSeller.verificationStatus} />
              <StatusBadge status={selectedSeller.status} />
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
