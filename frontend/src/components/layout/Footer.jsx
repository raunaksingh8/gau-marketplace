import React from 'react';
import { Link } from 'react-router-dom';
import { Sprout, Phone, Mail, MapPin, RotateCcw } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function Footer() {
  const { t, handleResetDemoData } = useApp();

  return (
    <footer className="bg-[#0B2616] text-stone-300 pt-14 pb-8 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-10 border-b border-white/10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-10 h-10 rounded-xl bg-[#2E7D32] text-white flex items-center justify-center">
                <Sprout className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white font-display leading-none">
                  GAU Marketplace
                </h3>
                <p className="text-xs text-emerald-300 mt-0.5">{t.brand.tagline}</p>
              </div>
            </div>
            <p className="text-sm text-stone-400 leading-relaxed mb-4">
              {t.brand.shortDesc}
            </p>
            <button
              onClick={handleResetDemoData}
              className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/15 text-emerald-200 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              {t.common.resetDemo}
            </button>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Marketplace
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/marketplace" className="hover:text-emerald-300 transition-colors">Explore All Listings</Link></li>
              <li><Link to="/fodder-categories" className="hover:text-emerald-300 transition-colors">Fodder Categories</Link></li>
              <li><Link to="/livestock" className="hover:text-emerald-300 transition-colors">Verified Livestock</Link></li>
              <li><Link to="/how-it-works" className="hover:text-emerald-300 transition-colors">How It Works</Link></li>
              <li><Link to="/about" className="hover:text-emerald-300 transition-colors">About GAU</Link></li>
            </ul>
          </div>

          {/* Portals */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              User Portals
            </h4>
            <ul className="space-y-2.5 text-sm">
              {/* <li><Link to="/login" className="hover:text-emerald-300 transition-colors">Demo Login (Buyer / Seller / Admin)</Link></li> */}
              <li><Link to="/register" className="hover:text-emerald-300 transition-colors">Register as Farmer / Buyer</Link></li>
              <li><Link to="/buyer" className="hover:text-emerald-300 transition-colors">Buyer Dashboard</Link></li>
              <li><Link to="/seller" className="hover:text-emerald-300 transition-colors">Seller Dashboard</Link></li>
              <li><Link to="/admin" className="hover:text-emerald-300 transition-colors">Admin Control Panel</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Bihar Agri-Helpdesk
            </h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>Maurya Lok Agri Complex, Boring Road, Patna, Bihar 800001</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>1800-120-4280 (Toll Free Kisan Helpline)</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>support@gau.in</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-400">
          <p>© {new Date().getFullYear()} GAU Marketplace — Swasth Pashu, Khushal Kisan. Developed by © Raunak Singh.</p>
          <p>Serving Patna, Begusarai, Muzaffarpur, Samastipur, Darbhanga, Vaishali, Nalanda, Khagaria, Purnia &amp; Gaya</p>
        </div>
      </div>
    </footer>
  );
}
