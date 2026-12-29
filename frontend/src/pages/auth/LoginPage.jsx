import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Sprout,
  ShoppingBag,
  Store,
  ShieldCheck,
  LogIn,
  Lock,
  Mail,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

const DEMO_ROLES = [
  {
    role: 'buyer',
    title: 'Buyer Demo',
    subtitle: 'Buy fodder, compare distances, place orders',
    email: 'buyer@gau.in',
    password: 'buyer123',
    icon: ShoppingBag,
    color: 'border-emerald-200 bg-emerald-50/70 text-emerald-900',
  },
  {
    role: 'seller',
    title: 'Seller Demo',
    subtitle: 'List fodder & livestock, manage orders',
    email: 'seller@gau.in',
    password: 'seller123',
    icon: Store,
    color: 'border-amber-200 bg-amber-50/70 text-amber-900',
  },
  {
    role: 'admin',
    title: 'Admin Demo',
    subtitle: 'Approve sellers, manage listings & analytics',
    email: 'admin@gau.in',
    password: 'admin123',
    icon: ShieldCheck,
    color: 'border-sky-200 bg-sky-50/70 text-sky-900',
  },
];

export default function LoginPage() {
  const { login } = useApp();
  const navigate = useNavigate();
  const [email, setEmail] = useState('buyer@gau.in');
  const [password, setPassword] = useState('buyer123');
  const [selectedRole, setSelectedRole] = useState('buyer');

  const handleSelectDemo = (demo) => {
    setSelectedRole(demo.role);
    setEmail(demo.email);
    setPassword(demo.password);
  };

  const handleQuickLogin = (demo) => {
    const res = login(demo.email, demo.password);
    if (res.success) {
      navigate(`/${res.user.role}`);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const res = login(email, password);
    if (res.success) {
      navigate(`/${res.user.role}`);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center max-w-xl mx-auto mb-8">
        <div className="w-12 h-12 rounded-2xl bg-[#2E7D32] text-white flex items-center justify-center mx-auto mb-3 shadow-sm">
          <Sprout className="w-6 h-6" />
        </div>
        <h1 className="text-3xl font-bold text-[#133C24] font-display">
          Demo Role Selection &amp; Login
        </h1>
        <p className="text-sm text-[#5C6B5E] mt-1">
          Select a role below for instant 1-click demo access, or sign in with demo credentials.
        </p>
      </div>

      {/* Role Selection Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        {DEMO_ROLES.map((demo) => {
          const Icon = demo.icon;
          const active = selectedRole === demo.role;
          return (
            <div
              key={demo.role}
              onClick={() => handleSelectDemo(demo)}
              className={`gau-card p-5 cursor-pointer transition-all border-2 ${
                active ? 'border-[#2E7D32] ring-2 ring-[#2E7D32]/15' : 'border-transparent'
              }`}
            >
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 border ${demo.color}`}>
                <Icon className="w-5 h-5" />
              </div>
              <h2 className="font-bold text-[#133C24] text-base">{demo.title}</h2>
              <p className="text-xs text-[#5C6B5E] mt-1 mb-3">{demo.subtitle}</p>
              <div className="text-[11px] bg-[#FAF8F4] rounded-lg p-2.5 border border-stone-200 font-mono text-[#133C24] mb-3">
                <div>Email: {demo.email}</div>
                <div>Pass: {demo.password}</div>
              </div>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleQuickLogin(demo);
                }}
                className="w-full py-2 rounded-xl bg-[#133C24] hover:bg-[#0B2616] text-white text-xs font-semibold transition-colors"
              >
                Enter as {demo.role.charAt(0).toUpperCase() + demo.role.slice(1)} →
              </button>
            </div>
          );
        })}
      </div>

      {/* Manual Login Form */}
      <form onSubmit={handleSubmit} className="gau-card max-w-md mx-auto p-6 sm:p-8 space-y-4">
        <h3 className="text-lg font-bold text-[#133C24] font-display">
          Sign In with Credentials
        </h3>

        <div>
          <label className="block text-xs font-semibold text-[#133C24] mb-1">
            Email Address
          </label>
          <div className="relative">
            <Mail className="w-4 h-4 text-stone-400 absolute left-3 top-3" />
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full pl-9 pr-3.5 py-2.5 rounded-xl border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#2E7D32]"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#133C24] mb-1">
            Password
          </label>
          <div className="relative">
            <Lock className="w-4 h-4 text-stone-400 absolute left-3 top-3" />
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full pl-9 pr-3.5 py-2.5 rounded-xl border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#2E7D32]"
            />
          </div>
        </div>

        <button
          type="submit"
          className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-xl bg-[#2E7D32] hover:bg-[#256628] text-white text-sm font-bold transition-colors"
        >
          <LogIn className="w-4 h-4" />
          Sign In
        </button>

        <p className="text-xs text-center text-[#5C6B5E]">
          New to GAU Marketplace?{' '}
          <Link to="/register" className="text-[#2E7D32] font-semibold hover:underline">
            Create an account
          </Link>
        </p>
      </form>
    </div>
  );
}
