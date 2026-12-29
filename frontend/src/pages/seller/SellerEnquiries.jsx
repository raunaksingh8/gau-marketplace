import React, { useState } from 'react';
import { MessageSquare, Send } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import StatusBadge from '../../components/common/StatusBadge';
import EmptyState from '../../components/common/EmptyState';
import { formatDate } from '../../utils/formatters';

export default function SellerEnquiries() {
  const { currentUser, enquiries, replyToEnquiry } = useApp();
  const [replyDrafts, setReplyDrafts] = useState({});

  const myEnquiries = enquiries.filter((e) => e.sellerId === currentUser?.id);

  const handleReply = (e, id) => {
    e.preventDefault();
    const text = (replyDrafts[id] || '').trim();
    if (!text) return;
    replyToEnquiry(id, text);
    setReplyDrafts((prev) => ({ ...prev, [id]: '' }));
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-[#133C24] font-display">Buyer Enquiries</h2>
        <p className="text-sm text-[#5C6B5E]">
          Respond promptly to buyer rate and transport requests.
        </p>
      </div>

      {myEnquiries.length === 0 ? (
        <EmptyState
          icon={MessageSquare}
          title="No buyer enquiries yet"
          description="When buyers send enquiries on your listings, they will appear here."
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
                From: <strong>{enq.buyerName}</strong> ({enq.buyerMobile}) • Qty:{' '}
                <strong>{enq.requestedQty} {enq.unit}</strong> • {formatDate(enq.date)}
              </p>

              <div className="p-3.5 rounded-xl bg-[#FAF8F4] border border-stone-200 text-sm">
                {enq.message}
              </div>

              {enq.reply ? (
                <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-sm text-emerald-950">
                  <span className="text-xs font-bold text-[#2E7D32] block mb-0.5">Your Reply:</span>
                  {enq.reply}
                </div>
              ) : (
                <form onSubmit={(e) => handleReply(e, enq.id)} className="flex gap-2">
                  <input
                    type="text"
                    required
                    value={replyDrafts[enq.id] || ''}
                    onChange={(e) =>
                      setReplyDrafts((prev) => ({ ...prev, [enq.id]: e.target.value }))
                    }
                    placeholder="Type your quote or transport details..."
                    className="flex-1 px-3.5 py-2 rounded-xl border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#2E7D32]"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#2E7D32] hover:bg-[#256628] text-white text-xs font-bold"
                  >
                    <Send className="w-3.5 h-3.5" />
                    Reply
                  </button>
                </form>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
