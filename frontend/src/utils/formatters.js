import { BIHAR_DISTRICTS } from './constants';

export function formatCurrency(amount) {
  if (amount === undefined || amount === null || Number.isNaN(Number(amount))) return '₹0';
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(Number(amount));
}

export function formatDate(dateStr) {
  if (!dateStr) return '—';
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return dateStr;
  return d.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

// Haversine distance in km between two Bihar districts (plus deterministic jitter)
export function calculateDistanceKm(districtA, districtB, seedOffset = 0) {
  if (!districtA || !districtB) return 15;
  if (districtA === districtB) {
    return Math.max(2, (seedOffset % 9) + 2);
  }
  const a = BIHAR_DISTRICTS.find((d) => d.name === districtA);
  const b = BIHAR_DISTRICTS.find((d) => d.name === districtB);
  if (!a || !b) return 25;

  const toRad = (deg) => (deg * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const sinLat = Math.sin(dLat / 2);
  const sinLng = Math.sin(dLng / 2);
  const h =
    sinLat * sinLat +
    Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * sinLng * sinLng;
  const c = 2 * Math.atan2(Math.sqrt(h), Math.sqrt(1 - h));
  return Math.round(R * c);
}

export function getStatusBadgeClass(status) {
  switch (status) {
    case 'Delivered':
    case 'Approved':
    case 'Active':
    case 'Verified':
    case 'Resolved':
      return 'bg-emerald-50 text-emerald-700 border-emerald-200';
    case 'Confirmed':
    case 'Processing':
    case 'In Progress':
    case 'Ready for Pickup':
      return 'bg-sky-50 text-sky-700 border-sky-200';
    case 'Out for Delivery':
    case 'Pending':
    case 'Pending Approval':
    case 'Open':
      return 'bg-amber-50 text-amber-700 border-amber-200';
    case 'Cancelled':
    case 'Rejected':
    case 'Blocked':
    case 'Inactive':
      return 'bg-rose-50 text-rose-700 border-rose-200';
    default:
      return 'bg-stone-100 text-stone-700 border-stone-200';
  }
}
