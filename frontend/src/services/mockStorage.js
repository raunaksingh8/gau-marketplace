import { INITIAL_USERS } from '../data/mockUsers';
import { INITIAL_PRODUCTS } from '../data/mockProducts';
import { INITIAL_ORDERS } from '../data/mockOrders';
import { INITIAL_ENQUIRIES } from '../data/mockEnquiries';
import { INITIAL_COMPLAINTS } from '../data/mockComplaints';

const STORAGE_KEYS = {
  VERSION: 'gau_storage_version',
  USERS: 'gau_users',
  PRODUCTS: 'gau_products',
  ORDERS: 'gau_orders',
  ENQUIRIES: 'gau_enquiries',
  COMPLAINTS: 'gau_complaints',
  WISHLIST: 'gau_wishlist',
  CURRENT_USER: 'gau_current_user',
  LANGUAGE: 'gau_language',
  LOCATION: 'gau_location',
};

const CURRENT_VERSION = '1.0.0';

function safeParse(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function safeSet(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (err) {
    console.error('LocalStorage write failed:', err);
  }
}

export function initializeStorage() {
  const version = localStorage.getItem(STORAGE_KEYS.VERSION);
  if (version !== CURRENT_VERSION) {
    resetDemoStorage();
  }
}

export function resetDemoStorage() {
  safeSet(STORAGE_KEYS.USERS, INITIAL_USERS);
  safeSet(STORAGE_KEYS.PRODUCTS, INITIAL_PRODUCTS);
  safeSet(STORAGE_KEYS.ORDERS, INITIAL_ORDERS);
  safeSet(STORAGE_KEYS.ENQUIRIES, INITIAL_ENQUIRIES);
  safeSet(STORAGE_KEYS.COMPLAINTS, INITIAL_COMPLAINTS);
  safeSet(STORAGE_KEYS.WISHLIST, ['PRD-001', 'PRD-004', 'PRD-031']);
  localStorage.setItem(STORAGE_KEYS.VERSION, CURRENT_VERSION);
  return {
    users: INITIAL_USERS,
    products: INITIAL_PRODUCTS,
    orders: INITIAL_ORDERS,
    enquiries: INITIAL_ENQUIRIES,
    complaints: INITIAL_COMPLAINTS,
    wishlist: ['PRD-001', 'PRD-004', 'PRD-031'],
  };
}

export const mockStorage = {
  getUsers: () => safeParse(STORAGE_KEYS.USERS, INITIAL_USERS),
  saveUsers: (users) => safeSet(STORAGE_KEYS.USERS, users),

  getProducts: () => safeParse(STORAGE_KEYS.PRODUCTS, INITIAL_PRODUCTS),
  saveProducts: (products) => safeSet(STORAGE_KEYS.PRODUCTS, products),

  getOrders: () => safeParse(STORAGE_KEYS.ORDERS, INITIAL_ORDERS),
  saveOrders: (orders) => safeSet(STORAGE_KEYS.ORDERS, orders),

  getEnquiries: () => safeParse(STORAGE_KEYS.ENQUIRIES, INITIAL_ENQUIRIES),
  saveEnquiries: (enquiries) => safeSet(STORAGE_KEYS.ENQUIRIES, enquiries),

  getComplaints: () => safeParse(STORAGE_KEYS.COMPLAINTS, INITIAL_COMPLAINTS),
  saveComplaints: (complaints) => safeSet(STORAGE_KEYS.COMPLAINTS, complaints),

  getWishlist: () => safeParse(STORAGE_KEYS.WISHLIST, ['PRD-001', 'PRD-004', 'PRD-031']),
  saveWishlist: (wishlist) => safeSet(STORAGE_KEYS.WISHLIST, wishlist),

  getCurrentUser: () => safeParse(STORAGE_KEYS.CURRENT_USER, null),
  saveCurrentUser: (user) => {
    if (user) safeSet(STORAGE_KEYS.CURRENT_USER, user);
    else localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
  },

  getLanguage: () => localStorage.getItem(STORAGE_KEYS.LANGUAGE) || 'en',
  saveLanguage: (lang) => localStorage.setItem(STORAGE_KEYS.LANGUAGE, lang),

  getLocation: () => localStorage.getItem(STORAGE_KEYS.LOCATION) || 'Patna',
  saveLocation: (loc) => localStorage.setItem(STORAGE_KEYS.LOCATION, loc),
};
