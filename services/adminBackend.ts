
import { Order, Product, AdminSettings } from '../types';
import { MOCK_PRODUCTS } from '../constants';

// Keys for LocalStorage
const KEYS = {
  ORDERS: 'admin_orders',
  PRODUCTS: 'admin_products',
  SETTINGS: 'admin_settings',
  SESSION: 'admin_session'
};

// Default Settings
const DEFAULT_SETTINGS: AdminSettings = {
  businessName: 'Anindya Tech',
  supportEmail: 'a.kumaraich@gmail.com',
  upiId: 'Q428600287@ybl',
  qrCodeUrl: 'https://upload.wikimedia.org/wikipedia/commons/d/d0/QR_code_for_mobile_English_Wikipedia.svg'
};

export const AdminBackend = {
  // --- AUTH ---
  login: (password: string) => {
    // Hardcoded demo credentials
    if (password === 'admin123') {
      localStorage.setItem(KEYS.SESSION, 'true');
      return true;
    }
    return false;
  },

  logout: () => {
    localStorage.removeItem(KEYS.SESSION);
  },

  isAuthenticated: () => {
    return localStorage.getItem(KEYS.SESSION) === 'true';
  },

  // --- ORDERS ---
  getOrders: (): Order[] => {
    return JSON.parse(localStorage.getItem(KEYS.ORDERS) || '[]');
  },

  updateOrderStatus: (orderId: string, status: Order['status']) => {
    const orders = AdminBackend.getOrders();
    const updated = orders.map(o => o.id === orderId ? { ...o, status } : o);
    localStorage.setItem(KEYS.ORDERS, JSON.stringify(updated));
    return updated;
  },

  deleteOrder: (orderId: string) => {
    const orders = AdminBackend.getOrders();
    const updated = orders.filter(o => o.id !== orderId);
    localStorage.setItem(KEYS.ORDERS, JSON.stringify(updated));
    return updated;
  },

  getStats: () => {
    const orders = AdminBackend.getOrders();
    const totalRevenue = orders
      .filter(o => o.status === 'PAID' || o.status === 'COMPLETED')
      .reduce((acc, curr) => acc + curr.amount, 0);
    
    return {
      totalOrders: orders.length,
      pending: orders.filter(o => o.status === 'PENDING').length,
      completed: orders.filter(o => o.status === 'COMPLETED').length,
      revenue: totalRevenue
    };
  },

  // --- PRODUCTS ---
  getProducts: (): Product[] => {
    const stored = localStorage.getItem(KEYS.PRODUCTS);
    if (!stored) {
      // Initialize with mock data if empty
      localStorage.setItem(KEYS.PRODUCTS, JSON.stringify(MOCK_PRODUCTS));
      return MOCK_PRODUCTS;
    }
    return JSON.parse(stored);
  },

  saveProduct: (product: Product) => {
    const products = AdminBackend.getProducts();
    const existingIndex = products.findIndex(p => p.id === product.id);
    
    let updated;
    if (existingIndex >= 0) {
      updated = products.map(p => p.id === product.id ? product : p);
    } else {
      updated = [product, ...products];
    }
    
    localStorage.setItem(KEYS.PRODUCTS, JSON.stringify(updated));
    return updated;
  },

  deleteProduct: (id: string) => {
    const products = AdminBackend.getProducts();
    const updated = products.filter(p => p.id !== id);
    localStorage.setItem(KEYS.PRODUCTS, JSON.stringify(updated));
    return updated;
  },

  // --- SETTINGS ---
  getSettings: (): AdminSettings => {
    const stored = localStorage.getItem(KEYS.SETTINGS);
    return stored ? JSON.parse(stored) : DEFAULT_SETTINGS;
  },

  saveSettings: (settings: AdminSettings) => {
    localStorage.setItem(KEYS.SETTINGS, JSON.stringify(settings));
  }
};
