import React from 'react';
import { useApp } from '../../context/AppContext';
import StatusBadge from '../../components/common/StatusBadge';
import { formatDate } from '../../utils/formatters';

export default function AdminComplaints() {
  const { complaints, updateComplaintStatus } = useApp();

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-[#133C24] font-display">Customer Complaints</h2>
        <p className="text-sm text-[#5C6B5E]">
          Track and resolve quality, delivery, and payment tickets ({complaints.length}).
        </p>
      </div>

      <div className="gau-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-[#FAF8F4] border-b border-stone-200 text-xs text-[#5C6B5E] uppercase">
              <tr>
                <th className="text-left px-5 py-3.5 font-semibold">Complaint ID</th>
                <th className="text-left px-5 py-3.5 font-semibold">User</th>
                <th className="text-left px-5 py-3.5 font-semibold">Category</th>
                <th className="text-left px-5 py-3.5 font-semibold">Description</th>
                <th className="text-left px-5 py-3.5 font-semibold">Date</th>
                <th className="text-left px-5 py-3.5 font-semibold">Status</th>
                <th className="text-right px-5 py-3.5 font-semibold">Update</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {complaints.map((c) => (
                <tr key={c.id} className="hover:bg-stone-50/70">
                  <td className="px-5 py-3.5 font-mono text-xs font-semibold text-[#133C24]">
                    {c.id}
                  </td>
                  <td className="px-5 py-3.5 text-xs">
                    <p className="font-semibold text-[#133C24]">{c.userName}</p>
                    <p className="text-[#5C6B5E] capitalize">{c.userRole}</p>
                  </td>
                  <td className="px-5 py-3.5 text-xs font-medium">{c.category}</td>
                  <td className="px-5 py-3.5 text-xs text-[#5C6B5E] max-w-xs">
                    {c.description}
                  </td>
                  <td className="px-5 py-3.5 text-xs text-[#5C6B5E]">
                    {formatDate(c.date)}
                  </td>
                  <td className="px-5 py-3.5">
                    <StatusBadge status={c.status} />
                  </td>
                  <td className="px-5 py-3.5 text-right">
                    <select
                      value={c.status}
                      onChange={(e) => updateComplaintStatus(c.id, e.target.value)}
                      className="px-2.5 py-1.5 rounded-lg border border-stone-200 bg-white text-xs font-semibold"
                    >
                      <option value="Open">Open</option>
                      <option value="In Progress">In Progress</option>
                      <option value="Resolved">Resolved</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
