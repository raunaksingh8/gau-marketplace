import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { initializeStorage, mockStorage, resetDemoStorage } from '../services/mockStorage';
import { authenticateUser, registerNewUser } from '../services/mockAuth';
import en from '../utils/translations/en';
import hi from '../utils/translations/hi';

initializeStorage();

const TRANSLATIONS = { en, hi };

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [users, setUsers] = useState(() => mockStorage.getUsers());
  const [products, setProducts] = useState(() => mockStorage.getProducts());
  const [orders, setOrders] = useState(() => mockStorage.getOrders());
  const [enquiries, setEnquiries] = useState(() => mockStorage.getEnquiries());
  const [complaints, setComplaints] = useState(() => mockStorage.getComplaints());
  const [wishlist, setWishlist] = useState(() => mockStorage.getWishlist());
  const [currentUser, setCurrentUser] = useState(() => mockStorage.getCurrentUser());
  const [language, setLanguage] = useState(() => mockStorage.getLanguage());
  const [userDistrict, setUserDistrict] = useState(() => mockStorage.getLocation());
  const [toasts, setToasts] = useState([]);

  // Sync to localStorage
  useEffect(() => { mockStorage.saveUsers(users); }, [users]);
  useEffect(() => { mockStorage.saveProducts(products); }, [products]);
  useEffect(() => { mockStorage.saveOrders(orders); }, [orders]);
  useEffect(() => { mockStorage.saveEnquiries(enquiries); }, [enquiries]);
  useEffect(() => { mockStorage.saveComplaints(complaints); }, [complaints]);
  useEffect(() => { mockStorage.saveWishlist(wishlist); }, [wishlist]);
  useEffect(() => { mockStorage.saveCurrentUser(currentUser); }, [currentUser]);
  useEffect(() => { mockStorage.saveLanguage(language); }, [language]);
  useEffect(() => { mockStorage.saveLocation(userDistrict); }, [userDistrict]);

  const addToast = useCallback((message, type = 'success') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3600);
  }, []);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const t = TRANSLATIONS[language] || TRANSLATIONS.en;

  const toggleLanguage = useCallback((lang) => {
    setLanguage(lang);
    addToast(lang === 'hi' ? 'भाषा हिंदी में बदली गई' : 'Language switched to English', 'info');
  }, [addToast]);

  // Auth actions
  const login = useCallback((email, password) => {
    const res = authenticateUser(users, email, password);
    if (res.success) {
      setCurrentUser(res.user);
      if (res.user.district) setUserDistrict(res.user.district);
      addToast(`Welcome back, ${res.user.name}!`);
    } else {
      addToast(res.error, 'error');
    }
    return res;
  }, [users, addToast]);

  const register = useCallback((payload) => {
    const res = registerNewUser(users, payload);
    if (res.success) {
      setUsers((prev) => [res.user, ...prev]);
      setCurrentUser(res.user);
      if (res.user.district) setUserDistrict(res.user.district);
      addToast(`Account created! Welcome to GAU Marketplace, ${res.user.name}.`);
    } else {
      addToast(res.error, 'error');
    }
    return res;
  }, [users, addToast]);

  const logout = useCallback(() => {
    setCurrentUser(null);
    addToast('Logged out successfully.', 'info');
  }, [addToast]);

  const updateProfile = useCallback((updates) => {
    if (!currentUser) return;
    const updatedUser = { ...currentUser, ...updates };
    setCurrentUser(updatedUser);
    setUsers((prev) => prev.map((u) => (u.id === currentUser.id ? updatedUser : u)));
    if (updates.district) setUserDistrict(updates.district);
    addToast('Profile updated successfully.');
  }, [currentUser, addToast]);

  // Wishlist
  const toggleWishlist = useCallback((productId) => {
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      const next = exists ? prev.filter((id) => id !== productId) : [...prev, productId];
      addToast(exists ? 'Removed from saved products.' : 'Saved to your wishlist!', 'info');
      return next;
    });
  }, [addToast]);

  // Product CRUD
  const addProduct = useCallback((productData) => {
    const newProduct = {
      ...productData,
      id: `PRD-${Date.now().toString().slice(-4)}`,
      sellerId: currentUser?.id || 'USR-SEL-01',
      sellerName: currentUser?.name || 'Rameshwar Yadav',
      sellerMobile: currentUser?.mobile || '+91 98352 44110',
      approvalStatus: 'Approved',
      isActive: true,
      featured: false,
    };
    setProducts((prev) => [newProduct, ...prev]);
    addToast(`"${newProduct.name}" listed on GAU Marketplace!`);
    return newProduct;
  }, [currentUser, addToast]);

  const updateProduct = useCallback((productId, updates) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === productId ? { ...p, ...updates } : p))
    );
    addToast('Product listing updated.');
  }, [addToast]);

  const deleteProduct = useCallback((productId) => {
    setProducts((prev) => prev.filter((p) => p.id !== productId));
    addToast('Product listing removed.', 'info');
  }, [addToast]);

  // Order CRUD
  const placeOrder = useCallback((orderPayload) => {
    const product = products.find((p) => p.id === orderPayload.productId);
    if (!product) return null;

    const qty = Number(orderPayload.quantity);
    if (qty <= 0 || qty > product.availableQuantity) {
      addToast('Requested quantity exceeds available stock.', 'error');
      return null;
    }

    const newOrder = {
      id: `ORD-2026-${Math.floor(200 + Math.random() * 799)}`,
      productId: product.id,
      productName: product.name,
      category: product.category,
      buyerId: currentUser?.id || 'USR-BUY-01',
      buyerName: currentUser?.name || orderPayload.buyerName || 'Guest Buyer',
      buyerMobile: currentUser?.mobile || orderPayload.buyerMobile || '+91 94314 55210',
      buyerDistrict: currentUser?.district || userDistrict,
      sellerId: product.sellerId,
      sellerName: product.sellerName,
      sellerDistrict: product.district,
      quantity: qty,
      unit: product.unit,
      unitPrice: product.price,
      totalAmount: qty * product.price,
      deliveryMode: orderPayload.deliveryMode || (product.deliveryAvailable ? 'Delivery' : 'Pickup'),
      status: 'Pending',
      orderDate: new Date().toISOString().split('T')[0],
      deliveryAddress: orderPayload.deliveryAddress || `${userDistrict}, Bihar`,
    };

    setOrders((prev) => [newOrder, ...prev]);
    setProducts((prev) =>
      prev.map((p) =>
        p.id === product.id
          ? { ...p, availableQuantity: Math.max(0, p.availableQuantity - qty) }
          : p
      )
    );
    addToast(`Order ${newOrder.id} placed successfully!`);
    return newOrder;
  }, [products, currentUser, userDistrict, addToast]);

  const updateOrderStatus = useCallback((orderId, status) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status } : o))
    );
    addToast(`Order ${orderId} marked as ${status}.`);
  }, [addToast]);

  // Enquiry CRUD
  const sendEnquiry = useCallback((enquiryPayload) => {
    const newEnquiry = {
      id: `ENQ-${Date.now().toString().slice(-4)}`,
      productId: enquiryPayload.productId,
      productName: enquiryPayload.productName,
      buyerId: currentUser?.id || 'USR-BUY-01',
      buyerName: currentUser?.name || enquiryPayload.buyerName || 'Guest Buyer',
      buyerMobile: currentUser?.mobile || enquiryPayload.buyerMobile || '+91 94314 55210',
      sellerId: enquiryPayload.sellerId,
      sellerName: enquiryPayload.sellerName,
      requestedQty: Number(enquiryPayload.requestedQty) || 1,
      unit: enquiryPayload.unit || 'Quintal',
      message: enquiryPayload.message,
      reply: '',
      status: 'Pending',
      date: new Date().toISOString().split('T')[0],
    };
    setEnquiries((prev) => [newEnquiry, ...prev]);
    addToast('Enquiry sent to seller!');
    return newEnquiry;
  }, [currentUser, addToast]);

  const replyToEnquiry = useCallback((enquiryId, replyText) => {
    setEnquiries((prev) =>
      prev.map((e) =>
        e.id === enquiryId ? { ...e, reply: replyText, status: 'Replied' } : e
      )
    );
    addToast('Reply sent to buyer.');
  }, [addToast]);

  // Admin User Management
  const updateUserStatus = useCallback((userId, updates) => {
    setUsers((prev) =>
      prev.map((u) => (u.id === userId ? { ...u, ...updates } : u))
    );
    addToast('User account updated.');
  }, [addToast]);

  // Complaints
  const addComplaint = useCallback((payload) => {
    const newComplaint = {
      id: `CMP-2026-${Math.floor(10 + Math.random() * 89)}`,
      userId: currentUser?.id || 'USR-BUY-01',
      userName: currentUser?.name || payload.userName || 'Marketplace User',
      userRole: currentUser?.role || 'buyer',
      category: payload.category,
      description: payload.description,
      date: new Date().toISOString().split('T')[0],
      status: 'Open',
    };
    setComplaints((prev) => [newComplaint, ...prev]);
    addToast('Complaint submitted. Our team will review it shortly.');
  }, [currentUser, addToast]);

  const updateComplaintStatus = useCallback((complaintId, status) => {
    setComplaints((prev) =>
      prev.map((c) => (c.id === complaintId ? { ...c, status } : c))
    );
    addToast(`Complaint ${complaintId} marked as ${status}.`);
  }, [addToast]);

  // Reset Demo Data
  const handleResetDemoData = useCallback(() => {
    const fresh = resetDemoStorage();
    setUsers(fresh.users);
    setProducts(fresh.products);
    setOrders(fresh.orders);
    setEnquiries(fresh.enquiries);
    setComplaints(fresh.complaints);
    setWishlist(fresh.wishlist);
    addToast('Demo data restored to initial state!', 'info');
  }, [addToast]);

  return (
    <AppContext.Provider
      value={{
        users,
        products,
        orders,
        enquiries,
        complaints,
        wishlist,
        currentUser,
        language,
        t,
        userDistrict,
        setUserDistrict,
        toasts,
        addToast,
        removeToast,
        toggleLanguage,
        login,
        register,
        logout,
        updateProfile,
        toggleWishlist,
        addProduct,
        updateProduct,
        deleteProduct,
        placeOrder,
        updateOrderStatus,
        sendEnquiry,
        replyToEnquiry,
        updateUserStatus,
        addComplaint,
        updateComplaintStatus,
        handleResetDemoData,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
