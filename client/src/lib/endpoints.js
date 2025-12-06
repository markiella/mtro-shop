export const ENDPOINTS = {
  health: '/health',
  auth: {
    register: '/auth/register',
    login: '/auth/login',
    me: '/auth/me',
  },
  products: '/products',
  featuredProducts: '/products/featured',
  productBySlug: (slug) => `/products/${slug}`,
  orders: '/orders',
  myOrders: '/orders/mine',
  adminDashboard: '/admin/dashboard',
  users: '/users',
};
