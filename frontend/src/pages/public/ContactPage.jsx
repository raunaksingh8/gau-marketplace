import React, { useState } from 'react';
import { Phone, Mail, MapPin, Send } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { COMPLAINT_CATEGORIES } from '../../utils/constants';

export default function ContactPage() {
  const { addComplaint, currentUser } = useApp();
  const [name, setName] = useState(currentUser?.name || '');
  const [category, setCategory] = useState(COMPLAINT_CATEGORIES[0]);
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    addComplaint({
      userName: name,
      category,
      description: message,
    });
    setMessage('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="max-w-2xl mb-10">
        <span className="text-xs font-bold uppercase tracking-wider text-[#2E7D32]">
          24x7 Kisan Helpdesk
        </span>
        <h1 className="text-3xl sm:text-4xl font-bold text-[#133C24] font-display mt-1 mb-3">
          Contact GAU Support
        </h1>
        <p className="text-sm sm:text-base text-[#5C6B5E]">
          Have a question about bulk fodder orders, seller verification, or want to raise a support ticket? Reach out below.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="space-y-4">
          {[
            { icon: Phone, title: 'Toll-Free Helpline', value: '1800-120-4280' },
            { icon: Mail, title: 'Email Support', value: 'support@gau.in' },
            { icon: MapPin, title: 'Patna Head Office', value: 'Maurya Lok Agri Complex, Boring Road, Patna 800001' },
          ].map((c) => {
            const Icon = c.icon;
            return (
              <div key={c.title} className="gau-card p-5 flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 text-[#2E7D32] flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#5C6B5E]">{c.title}</p>
                  <p className="text-sm font-bold text-[#133C24] mt-0.5">{c.value}</p>
                </div>
              </div>
            );
          })}
        </div>

        <form onSubmit={handleSubmit} className="lg:col-span-2 gau-card p-6 sm:p-8 space-y-4">
          <h2 className="text-xl font-bold text-[#133C24] font-display">
            Send a Message or Support Ticket
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#133C24] mb-1">
                Full Name *
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#2E7D32]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#133C24] mb-1">
                Topic / Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#2E7D32]"
              >
                {COMPLAINT_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#133C24] mb-1">
              Message / Details *
            </label>
            <textarea
              rows={4}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Describe your query or issue..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#2E7D32]"
            />
          </div>

          <button
            type="submit"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#2E7D32] hover:bg-[#256628] text-white text-sm font-bold transition-colors"
          >
            <Send className="w-4 h-4" />
            Submit Ticket
          </button>
        </form>
      </div>
    </div>
  );
}
