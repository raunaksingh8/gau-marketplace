import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  Sprout,
  Menu,
  X,
  MapPin,
  Globe,
  LogOut,
  LayoutDashboard,
  ChevronDown,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { BIHAR_DISTRICTS } from '../../utils/constants';

export default function Navbar() {
  const {
    currentUser,
    logout,
    language,
    toggleLanguage,
    t,
    userDistrict,
    setUserDistrict,
  } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();

  const navLinks = [
    { to: '/', label: t.nav.home },
    { to: '/marketplace', label: t.nav.marketplace },
    { to: '/fodder-categories', label: t.nav.fodder },
    { to: '/livestock', label: t.nav.livestock },
    { to: '/how-it-works', label: t.nav.howItWorks },
    { to: '/about', label: t.nav.about },
    { to: '/contact', label: t.nav.contact },
  ];

  const dashboardPath = currentUser
    ? `/${currentUser.role}`
    : '/login';

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-stone-200/80 shadow-xs">
      {/* Top utility strip */}
      <div className="bg-[#133C24] text-white text-xs py-1.5 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <span className="font-medium text-emerald-200">
              🌾 {t.brand.tagline}
            </span>
            <span className="hidden sm:inline text-white/40">|</span>
            <span className="hidden sm:inline text-white/85">
              Bihar&apos;s Digital Fodder &amp; Livestock Exchange
            </span>
          </div>
          <div className="flex items-center gap-3">
            {/* Location selector */}
            <div className="flex items-center gap-1 bg-white/10 rounded-full px-2.5 py-0.5">
              <MapPin className="w-3.5 h-3.5 text-emerald-300" />
              <select
                value={userDistrict}
                onChange={(e) => setUserDistrict(e.target.value)}
                aria-label="Select district"
                className="bg-transparent text-white text-xs font-medium focus:outline-none cursor-pointer"
              >
                {BIHAR_DISTRICTS.map((d) => (
                  <option key={d.name} value={d.name} className="text-[#133C24]">
                    {d.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Language switcher */}
            <button
              onClick={() => toggleLanguage(language === 'en' ? 'hi' : 'en')}
              className="flex items-center gap-1 bg-white/10 hover:bg-white/20 transition-colors rounded-full px-2.5 py-0.5 font-medium"
            >
              <Globe className="w-3.5 h-3.5 text-emerald-300" />
              <span>{language === 'en' ? 'हिंदी' : 'English'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2.5 shrink-0">
          <div className="w-10 h-10 rounded-xl bg-[#2E7D32] text-white flex items-center justify-center shadow-sm">
            <Sprout className="w-6 h-6" />
          </div>
          <div>
            <span className="text-lg font-extrabold text-[#133C24] font-display tracking-tight block leading-none">
              GAU
            </span>
            <span className="text-[11px] font-semibold text-[#2E7D32] tracking-wide uppercase">
              Marketplace
            </span>
          </div>
        </Link>

        {/* Desktop Links */}
        <nav className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-emerald-50 text-[#2E7D32] font-semibold'
                    : 'text-[#1A241B] hover:bg-stone-100 hover:text-[#133C24]'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Auth / Dashboard Actions */}
        <div className="hidden lg:flex items-center gap-2.5">
          {currentUser ? (
            <>
              <Link
                to={dashboardPath}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#133C24] hover:bg-[#0B2616] text-white text-sm font-semibold transition-colors shadow-xs"
              >
                <LayoutDashboard className="w-4 h-4 text-emerald-300" />
                <span className="capitalize">{currentUser.role} {t.nav.dashboard}</span>
              </Link>
              <button
                onClick={() => {
                  logout();
                  navigate('/');
                }}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-stone-200 hover:bg-rose-50 hover:text-rose-700 hover:border-rose-200 text-sm font-medium text-stone-700 transition-colors"
                title={t.nav.logout}
              >
                <LogOut className="w-4 h-4" />
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="px-4 py-2 rounded-xl text-sm font-semibold text-[#133C24] hover:bg-stone-100 transition-colors"
              >
                {t.nav.login}
              </Link>
              <Link
                to="/register"
                className="px-4 py-2 rounded-xl bg-[#2E7D32] hover:bg-[#256628] text-white text-sm font-semibold transition-colors shadow-xs"
              >
                {t.nav.register}
              </Link>
            </>
          )}
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setMobileOpen((v) => !v)}
          className="lg:hidden p-2 rounded-lg text-[#133C24] hover:bg-stone-100"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-stone-200 bg-white px-4 py-4 space-y-2">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `block px-3.5 py-2.5 rounded-xl text-sm font-medium ${
                  isActive
                    ? 'bg-emerald-50 text-[#2E7D32] font-semibold'
                    : 'text-[#1A241B] hover:bg-stone-50'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
          <div className="pt-3 border-t border-stone-100 flex flex-col gap-2">
            {currentUser ? (
              <>
                <Link
                  to={dashboardPath}
                  onClick={() => setMobileOpen(false)}
                  className="w-full text-center px-4 py-2.5 rounded-xl bg-[#133C24] text-white text-sm font-semibold"
                >
                  Open {currentUser.role} Dashboard
                </Link>
                <button
                  onClick={() => {
                    logout();
                    setMobileOpen(false);
                    navigate('/');
                  }}
                  className="w-full px-4 py-2.5 rounded-xl border border-stone-200 text-sm font-semibold text-rose-700"
                >
                  {t.nav.logout}
                </button>
              </>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                <Link
                  to="/login"
                  onClick={() => setMobileOpen(false)}
                  className="text-center px-4 py-2.5 rounded-xl border border-stone-200 text-sm font-semibold text-[#133C24]"
                >
                  {t.nav.login}
                </Link>
                <Link
                  to="/register"
                  onClick={() => setMobileOpen(false)}
                  className="text-center px-4 py-2.5 rounded-xl bg-[#2E7D32] text-white text-sm font-semibold"
                >
                  {t.nav.register}
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
