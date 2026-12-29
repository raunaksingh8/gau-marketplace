import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { UserPlus } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { BIHAR_DISTRICTS, SELLER_TYPES } from '../../utils/constants';

export default function RegisterPage() {
  const { register } = useApp();
  const navigate = useNavigate();

  const [role, setRole] = useState('buyer');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [mobile, setMobile] = useState('');
  const [district, setDistrict] = useState('Patna');
  const [sellerType, setSellerType] = useState(SELLER_TYPES[0]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const res = register({
      role,
      name,
      email,
      password,
      mobile,
      district,
      sellerType,
    });
    if (res.success) {
      navigate(`/${res.user.role}`);
    }
  };

  return (
    <div className="max-w-lg mx-auto px-4 sm:px-6 py-12">
      <form onSubmit={handleSubmit} className="gau-card p-6 sm:p-8 space-y-4">
        <div>
          <h1 className="text-2xl font-bold text-[#133C24] font-display">
            Join GAU Marketplace
          </h1>
          <p className="text-xs text-[#5C6B5E] mt-1">
            Create a frontend demo account as a Buyer or Seller.
          </p>
        </div>

        {/* Role toggle */}
        <div className="grid grid-cols-2 gap-2 p-1 bg-[#FAF8F4] rounded-xl border border-stone-200">
          {['buyer', 'seller'].map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRole(r)}
              className={`py-2 rounded-lg text-xs font-bold capitalize transition-colors ${
                role === r
                  ? 'bg-[#2E7D32] text-white shadow-xs'
                  : 'text-[#5C6B5E] hover:text-[#133C24]'
              }`}
            >
              Register as {r}
            </button>
          ))}
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#133C24] mb-1">
            Full Name *
          </label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Rakesh Kumar"
            className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#2E7D32]"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-[#133C24] mb-1">
              Mobile Number *
            </label>
            <input
              type="tel"
              required
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
              placeholder="+91 98350 XXXXX"
              className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#2E7D32]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#133C24] mb-1">
              District *
            </label>
            <select
              value={district}
              onChange={(e) => setDistrict(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#2E7D32]"
            >
              {BIHAR_DISTRICTS.map((d) => (
                <option key={d.name} value={d.name}>
                  {d.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {role === 'seller' && (
          <div>
            <label className="block text-xs font-semibold text-[#133C24] mb-1">
              Seller Type
            </label>
            <select
              value={sellerType}
              onChange={(e) => setSellerType(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#2E7D32]"
            >
              {SELLER_TYPES.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
          </div>
        )}

        <div>
          <label className="block text-xs font-semibold text-[#133C24] mb-1">
            Email Address *
          </label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#2E7D32]"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#133C24] mb-1">
            Password *
          </label>
          <input
            type="password"
            required
            minLength={6}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Minimum 6 characters"
            className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#2E7D32]"
          />
        </div>

        <button
          type="submit"
          className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-xl bg-[#2E7D32] hover:bg-[#256628] text-white text-sm font-bold transition-colors"
        >
          <UserPlus className="w-4 h-4" />
          Create Account
        </button>

        <p className="text-xs text-center text-[#5C6B5E]">
          Already registered?{' '}
          <Link to="/login" className="text-[#2E7D32] font-semibold hover:underline">
            Sign in here
          </Link>
        </p>
      </form>
    </div>
  );
}
