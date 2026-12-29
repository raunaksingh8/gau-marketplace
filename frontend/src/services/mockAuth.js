export function authenticateUser(users, email, password) {
  const normalizedEmail = (email || '').trim().toLowerCase();
  const user = users.find(
    (u) => u.email.toLowerCase() === normalizedEmail && u.password === password
  );

  if (!user) {
    return { success: false, error: 'Invalid email or password. Please use demo credentials or register.' };
  }

  if (user.status === 'Blocked') {
    return { success: false, error: 'Your account has been blocked by the administrator.' };
  }

  return { success: true, user };
}

export function registerNewUser(users, payload) {
  const normalizedEmail = (payload.email || '').trim().toLowerCase();
  const exists = users.some((u) => u.email.toLowerCase() === normalizedEmail);
  if (exists) {
    return { success: false, error: 'An account with this email already exists.' };
  }

  const prefix = payload.role === 'seller' ? 'USR-SEL' : 'USR-BUY';
  const count = users.filter((u) => u.role === payload.role).length + 1;
  const newUser = {
    id: `${prefix}-${String(count).padStart(2, '0')}-${Date.now().toString().slice(-3)}`,
    role: payload.role,
    name: payload.name.trim(),
    email: normalizedEmail,
    password: payload.password,
    mobile: payload.mobile.trim(),
    district: payload.district,
    village: payload.village || `${payload.district} Block`,
    sellerType: payload.role === 'seller' ? payload.sellerType || 'Dairy Farmer' : undefined,
    farmSize: payload.role === 'buyer' ? payload.farmSize || 'Dairy Farm' : undefined,
    status: 'Active',
    verificationStatus: payload.role === 'seller' ? 'Pending' : 'Verified',
    registrationDate: new Date().toISOString().split('T')[0],
    rating: 4.5,
    totalSalesCount: 0,
  };

  return { success: true, user: newUser };
}
