import React from 'react';

export default function StatCard({ title, value, subtitle, icon: Icon, trend, accent = 'green' }) {
  const accentClasses = {
    green: 'bg-emerald-50 text-[#2E7D32]',
    amber: 'bg-amber-50 text-amber-700',
    sky: 'bg-sky-50 text-sky-700',
    forest: 'bg-[#133C24]/10 text-[#133C24]',
    rose: 'bg-rose-50 text-rose-700',
  };

  return (
    <div className="gau-card p-5 flex items-start justify-between gap-4">
      <div className="min-w-0">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#5C6B5E] mb-1.5">
          {title}
        </p>
        <p className="text-2xl sm:text-3xl font-bold text-[#133C24] font-display truncate">
          {value}
        </p>
        {subtitle && (
          <p className="text-xs text-[#5C6B5E] mt-1.5 flex items-center gap-1.5">
            {trend && (
              <span className="inline-block px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-700 font-semibold">
                {trend}
              </span>
            )}
            <span>{subtitle}</span>
          </p>
        )}
      </div>
      {Icon && (
        <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${accentClasses[accent] || accentClasses.green}`}>
          <Icon className="w-5 h-5" />
        </div>
      )}
    </div>
  );
}
