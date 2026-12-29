import React from 'react';
import { PackageSearch } from 'lucide-react';

export default function EmptyState({ title, description, action, icon: Icon = PackageSearch }) {
  return (
    <div className="gau-card p-10 text-center flex flex-col items-center justify-center">
      <div className="w-14 h-14 rounded-2xl bg-[#E8F0E8] text-[#2E7D32] flex items-center justify-center mb-4">
        <Icon className="w-7 h-7" />
      </div>
      <h3 className="text-lg font-bold text-[#133C24] mb-1.5">{title}</h3>
      {description && (
        <p className="text-sm text-[#5C6B5E] max-w-md mb-5">{description}</p>
      )}
      {action}
    </div>
  );
}
