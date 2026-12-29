import React from 'react';
import { MessageSquare, CheckCircle2, Clock } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import EmptyState from '../../components/common/EmptyState';
import StatusBadge from '../../components/common/StatusBadge';
import { formatDate } from '../../utils/formatters';

export default function BuyerEnquiries() {
  const { currentUser, enquiries } = useApp();
  const myEnquiries = enquiries.filter((e) => e.buyerId === currentUser?.id);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-[#133C24] font-display">My Enquiries</h2>
        <p className="text-sm text-[#5C6B5E]">
          Questions and bulk rate requests sent to sellers.
        </p>
      </div>

      {myEnquiries.length === 0 ? (
        <EmptyState
          icon={MessageSquare}
          title="No enquiries sent yet"
          description="Open any product in the marketplace and click 'Send Enquiry' to negotiate bulk rates or delivery."
        />
      ) : (
        <div className="space-y-4">
          {myEnquiries.map((enq) => (
            <div key={enq.id} className="gau-card p-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="text-xs font-mono text-[#5C6B5E] mr-2">{enq.id}</span>
                  <h3 className="font-bold text-[#133C24] inline">{enq.productName}</h3>
                </div>
                <StatusBadge status={enq.status === 'Replied' ? 'Confirmed' : 'Pending'} />
              </div>

              <p className="text-xs text-[#5C6B5E]">
                To Seller: <strong>{enq.sellerName}</strong> • Requested: <strong>{enq.requestedQty} {enq.unit}</strong> • {formatDate(enq.date)}
              </p>

              <div className="p-3.5 rounded-xl bg-[#FAF8F4] border border-stone-200 text-sm text-[#1A241B]">
                {enq.message}
              </div>

              {enq.reply ? (
                <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-sm text-emerald-950 flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#2E7D32] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-bold text-[#2E7D32] mb-0.5">Seller Reply</p>
                    <p>{enq.reply}</p>
                  </div>
                </div>
              ) : (
                <p className="text-xs text-amber-700 inline-flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" />
                  Awaiting response from {enq.sellerName}
                </p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
