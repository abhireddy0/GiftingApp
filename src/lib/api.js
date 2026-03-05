const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

async function request(path, options = {}) {
  const token = localStorage.getItem('accessToken');
  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {}),
  };
  if (token) headers['Authorization'] = `Bearer ${token}`;

  let res;
  try {
    res = await fetch(`${API_BASE}${path}`, { ...options, headers });
  } catch {
    throw new Error('Unable to connect to server. Please check your internet connection or try again later.');
  }

  let data;
  try {
    data = await res.json();
  } catch {
    throw new Error('Server returned an unexpected response. Please try again.');
  }

  if (!res.ok) {
    throw new Error(data.error || 'Something went wrong. Please try again.');
  }
  return data;
}

// Auth
export const api = {
  // Auth
  register: (body) =>
    request('/auth/register', { method: 'POST', body: JSON.stringify(body) }),

  login: (body) =>
    request('/auth/login', { method: 'POST', body: JSON.stringify(body) }),

  getMe: () => request('/auth/me'),

  // Products
  getProducts: (params) => {
    const query = params ? '?' + new URLSearchParams(params).toString() : '';
    return request(`/products${query}`);
  },

  getProduct: (id) => request(`/products/${id}`),

  // Quotes
  submitQuote: (body) =>
    request('/quotes', { method: 'POST', body: JSON.stringify(body) }),

  // Contact
  submitContact: (body) =>
    request('/contact', { method: 'POST', body: JSON.stringify(body) }),

  // Kits
  saveKit: (body) => request('/kits', { method: 'POST', body: JSON.stringify(body) }),
  getKits: () => request('/kits'),

  // Checkout
  createCheckout: (body) =>
    request('/checkout', { method: 'POST', body: JSON.stringify(body) }),

  verifyCheckout: (sessionId) => request(`/checkout/session/${sessionId}`),

  // Google Auth
  googleLogin: (credential) =>
    request('/auth/google', { method: 'POST', body: JSON.stringify({ credential }) }),

  // Orders
  getOrders: () => request('/orders'),
  getAllOrders: () => request('/orders/all'),
  updateOrderStatus: (id, status) =>
    request(`/orders/${id}/status`, { method: 'PATCH', body: JSON.stringify({ status }) }),

  // Admin
  getQuotes: () => request('/quotes'),
  updateQuoteStatus: (id, status) =>
    request(`/quotes/${id}/status`, { method: 'PATCH', body: JSON.stringify({ status }) }),
  getContacts: () => request('/contact'),
  updateContactStatus: (id, status) =>
    request(`/contact/${id}/status`, { method: 'PATCH', body: JSON.stringify({ status }) }),
};
