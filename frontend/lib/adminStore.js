import { create } from 'zustand';
import { supabase } from '../src/supabaseClient';

export const useAdminStore = create((set, get) => ({
  // Products
  products: [],
  loadingProducts: false,
  
  fetchProducts: async () => {
    set({ loadingProducts: true });
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .order('created_at', { ascending: false });
    
    if (!error) set({ products: data || [] });
    set({ loadingProducts: false });
  },

  addProduct: async (product) => {
    const { error } = await supabase
      .from('products')
      .insert([product]);
    
    if (!error) await get().fetchProducts();
    return { success: !error, error };
  },

  updateProduct: async (id, updates) => {
    const { error } = await supabase
      .from('products')
      .update(updates)
      .eq('id', id);
    
    if (!error) await get().fetchProducts();
    return { success: !error, error };
  },

  deleteProduct: async (id) => {
    const { error } = await supabase
      .from('products')
      .delete()
      .eq('id', id);
    
    if (!error) await get().fetchProducts();
    return { success: !error, error };
  },

  // Orders
  orders: [],
  loadingOrders: false,
  
  fetchOrders: async () => {
    set({ loadingOrders: true });
    const { data, error } = await supabase
      .from('orders')
      .select('*')
      .order('created_at', { ascending: false });
    
    if (!error) set({ orders: data || [] });
    set({ loadingOrders: false });
  },

  updateOrderStatus: async (orderId, status) => {
    const { error } = await supabase
      .from('orders')
      .update({ status })
      .eq('id', orderId);
    
    if (!error) await get().fetchOrders();
    return { success: !error, error };
  },

  // Customers
  customers: [],
  loadingCustomers: false,
  
  fetchCustomers: async () => {
    set({ loadingCustomers: true });
    const { data, error } = await supabase
      .from('user_profiles')
      .select('*');
    
    if (!error) set({ customers: data || [] });
    set({ loadingCustomers: false });
  },

  updateCustomerRole: async (userId, role) => {
    const { error } = await supabase
      .from('user_profiles')
      .update({ role })
      .eq('user_id', userId);
    
    if (!error) await get().fetchCustomers();
    return { success: !error, error };
  },

  // Analytics
  getAnalytics: async () => {
    const { data: orders } = await supabase
      .from('orders')
      .select('total_amount, status, created_at');
    
    const { data: products } = await supabase
      .from('products')
      .select('stock_quantity');

    if (!orders) return null;

    const totalRevenue = orders.reduce((sum, o) => sum + parseFloat(o.total_amount), 0);
    const lowStock = products?.filter(p => p.stock_quantity < 10).length || 0;

    return {
      totalRevenue,
      totalOrders: orders.length,
      pendingOrders: orders.filter(o => o.status === 'pending').length,
      deliveredOrders: orders.filter(o => o.status === 'delivered').length,
      lowStock
    };
  }
}));