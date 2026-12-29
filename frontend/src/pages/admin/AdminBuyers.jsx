import React, { useState } from 'react';
import { Eye, Ban, CheckCircle } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import StatusBadge from '../../components/common/StatusBadge';
import Modal from '../../components/common/Modal';
import { formatDate } from '../../utils/formatters';

export default function AdminBuyers() {
  const { users, updateUserStatus } = useApp();
  const [selectedBuyer, setSelectedBuyer] = useState(null);
  const [search, setSearch] = useState('');

  const buyers = users
    .filter((u) => u.role === 'buyer')
    .filter(
      (b) =>
        b.name.toLowerCase().includes(search.toLowerCase()) ||
        b.district.toLowerCase().includes(search.toLowerCase())
    );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-[#133C24] font-display">Buyer Management</h2>
          <p className="text-sm text-[#5C6B5E]">
            Manage registered dairy farmers, gaushalas, and fodder buyers ({buyers.length}).
          </p>
        </div>
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search buyer or district..."
          className="px-3.5 py-2 rounded-xl border border-stone-200 bg-white text-sm w-full sm:w-64"
        />
      </div>

      <div className="gau-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-[#FAF8F4] border-b border-stone-200 text-xs text-[#5C6B5E] uppercase">
              <tr>
                <th className="text-left px-5 py-3.5 font-semibold">Buyer Name</th>
                <th className="text-left px-5 py-3.5 font-semibold">Mobile</th>
                <th className="text-left px-5 py-3.5 font-semibold">District &amp; Farm</th>
                <th className="text-left px-5 py-3.5 font-semibold">Joined</th>
                <th className="text-left px-5 py-3.5 font-semibold">Status</th>
                <th className="text-right px-5 py-3.5 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {buyers.map((b) => (
                <tr key={b.id} className="hover:bg-stone-50/70">
                  <td className="px-5 py-3.5 font-semibold text-[#133C24]">{b.name}</td>
                  <td className="px-5 py-3.5 text-xs text-[#5C6B5E]">{b.mobile}</td>
                  <td className="px-5 py-3.5">
                    <p className="text-xs font-medium">{b.district}</p>
                    <p className="text-[11px] text-[#5C6B5E]">{b.farmSize || b.village}</p>
                  </td>
                  <td className="px-5 py-3.5 text-xs text-[#5C6B5E]">
                    {formatDate(b.registrationDate)}
                  </td>
                  <td className="px-5 py-3.5">
                    <StatusBadge status={b.status} />
                  </td>
                  <td className="px-5 py-3.5 text-right">
                    <div className="inline-flex items-center gap-1.5">
                      <button
                        onClick={() => setSelectedBuyer(b)}
                        className="p-1.5 rounded-lg border border-stone-200 hover:bg-stone-100 text-[#133C24]"
                        title="View Buyer"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() =>
                          updateUserStatus(b.id, {
                            status: b.status === 'Blocked' ? 'Active' : 'Blocked',
                          })
                        }
                        className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold ${
                          b.status === 'Blocked'
                            ? 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                            : 'bg-rose-50 text-rose-700 hover:bg-rose-100'
                        }`}
                      >
                        {b.status === 'Blocked' ? (
                          <>
                            <CheckCircle className="w-3.5 h-3.5" /> Activate
                          </>
                        ) : (
                          <>
                            <Ban className="w-3.5 h-3.5" /> Block
                          </>
                        )}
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
        isOpen={Boolean(selectedBuyer)}
        onClose={() => setSelectedBuyer(null)}
        title="Buyer Account Details"
      >
        {selectedBuyer && (
          <div className="space-y-3 text-sm">
            <p><strong>Name:</strong> {selectedBuyer.name}</p>
            <p><strong>Email:</strong> {selectedBuyer.email}</p>
            <p><strong>Mobile:</strong> {selectedBuyer.mobile}</p>
            <p><strong>District:</strong> {selectedBuyer.district} ({selectedBuyer.village})</p>
            <p><strong>Farm / Herd:</strong> {selectedBuyer.farmSize || '—'}</p>
            <p><strong>Registered:</strong> {formatDate(selectedBuyer.registrationDate)}</p>
            <StatusBadge status={selectedBuyer.status} />
          </div>
        )}
      </Modal>
    </div>
  );
}
