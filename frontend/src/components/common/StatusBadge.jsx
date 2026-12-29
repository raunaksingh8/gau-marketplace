import React from 'react';
import { getStatusBadgeClass } from '../../utils/formatters';

export default function StatusBadge({ status, className = '' }) {
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${getStatusBadgeClass(
        status
      )} ${className}`}
    >
      {status}
    </span>
  );
}
