import React, { useState } from 'react';
import { Globe, RotateCcw, Bell } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export default function UserSettingsPage() {
  const { language, toggleLanguage, handleResetDemoData, addToast } = useApp();
  const [smsAlerts, setSmsAlerts] = useState(true);
  const [whatsappAlerts, setWhatsappAlerts] = useState(true);

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-[#133C24] font-display">Settings</h2>
        <p className="text-sm text-[#5C6B5E]">
          Manage language preferences, notifications, and demo storage.
        </p>
      </div>

      <div className="gau-card p-6 space-y-5">
        <div className="flex items-center justify-between gap-4 pb-4 border-b border-stone-100">
          <div className="flex items-center gap-3">
            <Globe className="w-5 h-5 text-[#2E7D32]" />
            <div>
              <p className="font-bold text-sm text-[#133C24]">Interface Language</p>
              <p className="text-xs text-[#5C6B5E]">Switch between English and Hindi (हिंदी)</p>
            </div>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => toggleLanguage('en')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border ${
                language === 'en'
                  ? 'bg-[#2E7D32] text-white border-[#2E7D32]'
                  : 'border-stone-200 text-[#133C24]'
              }`}
            >
              English
            </button>
            <button
              onClick={() => toggleLanguage('hi')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border ${
                language === 'hi'
                  ? 'bg-[#2E7D32] text-white border-[#2E7D32]'
                  : 'border-stone-200 text-[#133C24]'
              }`}
            >
              हिंदी
            </button>
          </div>
        </div>

        <div className="space-y-3 pb-4 border-b border-stone-100">
          <div className="flex items-center gap-2 text-sm font-bold text-[#133C24]">
            <Bell className="w-4 h-4 text-[#2E7D32]" />
            <span>Notification Preferences</span>
          </div>
          <label className="flex items-center justify-between text-sm cursor-pointer">
            <span className="text-[#5C6B5E]">Order &amp; Dispatch SMS Alerts</span>
            <input
              type="checkbox"
              checked={smsAlerts}
              onChange={(e) => {
                setSmsAlerts(e.target.checked);
                addToast('SMS alert preference updated.', 'info');
              }}
              className="w-4 h-4 accent-[#2E7D32]"
            />
          </label>
          <label className="flex items-center justify-between text-sm cursor-pointer">
            <span className="text-[#5C6B5E]">WhatsApp Enquiry Notifications</span>
            <input
              type="checkbox"
              checked={whatsappAlerts}
              onChange={(e) => {
                setWhatsappAlerts(e.target.checked);
                addToast('WhatsApp alert preference updated.', 'info');
              }}
              className="w-4 h-4 accent-[#2E7D32]"
            />
          </label>
        </div>

        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="font-bold text-sm text-[#133C24]">Reset Demo Data</p>
            <p className="text-xs text-[#5C6B5E]">
              Restore all initial Bihar listings, orders, users, and complaints in localStorage.
            </p>
          </div>
          <button
            onClick={handleResetDemoData}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-800 text-xs font-bold"
          >
            <RotateCcw className="w-4 h-4" />
            Reset Data
          </button>
        </div>
      </div>
    </div>
  );
}
