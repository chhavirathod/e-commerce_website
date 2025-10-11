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
    return { success: !error, data, error };
  },

  addProduct: async (product) => {
    const { data, error } = await supabase
      .from('products')
      .insert([product])
      .select();
    
    if (!error) await get().fetchProducts();
    return { success: !error, data, error };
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
    return { success: !error, data, error };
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
      .select('*')
      .order('created_at', { ascending: false });
    
    if (!error) set({ customers: data || [] });
    set({ loadingCustomers: false });
    return { success: !error, data, error };
  },

  updateCustomerRole: async (userId, role) => {
    const { error } = await supabase
      .from('user_profiles')
      .update({ role })
      .eq('user_id', userId);
    
    if (!error) await get().fetchCustomers();
    return { success: !error, error };
  },

  // Analytics (computed from real data)
  getAnalytics: async () => {
    // Fetch all data
    const { data: orders } = await supabase
      .from('orders')
      .select('total_amount, status, created_at, items');
    
    const { data: products } = await supabase
      .from('products')
      .select('stock_quantity, price');

    const { data: customers } = await supabase
      .from('user_profiles')
      .select('created_at');

    if (!orders || !products) return null;

    // Calculate total revenue
    const totalRevenue = orders.reduce((sum, o) => sum + parseFloat(o.total_amount || 0), 0);
    
    // Count by status
    const pendingOrders = orders.filter(o => o.status === 'pending').length;
    const processingOrders = orders.filter(o => o.status === 'processing').length;
    const deliveredOrders = orders.filter(o => o.status === 'delivered').length;
    const cancelledOrders = orders.filter(o => o.status === 'cancelled').length;

    // Low stock products (less than 10)
    const lowStock = products.filter(p => p.stock_quantity < 10).length;

    // Total inventory value
    const inventoryValue = products.reduce((sum, p) => sum + (p.stock_quantity * parseFloat(p.price || 0)), 0);

    // Average order value
    const avgOrderValue = orders.length > 0 ? totalRevenue / orders.length : 0;

    // Monthly revenue (last 6 months)
    const monthlyData = [];
    const now = new Date();
    for (let i = 5; i >= 0; i--) {
      const monthDate = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const monthName = monthDate.toLocaleString('default', { month: 'short' });
      
      const monthRevenue = orders.filter(order => {
        const orderDate = new Date(order.created_at);
        return orderDate.getMonth() === monthDate.getMonth() && 
               orderDate.getFullYear() === monthDate.getFullYear();
      }).reduce((sum, o) => sum + parseFloat(o.total_amount || 0), 0);
      
      monthlyData.push({ month: monthName, revenue: monthRevenue });
    }

    return {
      totalRevenue,
      totalOrders: orders.length,
      pendingOrders,
      processingOrders,
      deliveredOrders,
      cancelledOrders,
      lowStock,
      inventoryValue,
      avgOrderValue,
      totalCustomers: customers?.length || 0,
      totalProducts: products.length,
      monthlyRevenue: monthlyData
    };
  },

  // Subscribe to realtime changes
  subscribeToProducts: () => {
    const channel = supabase
      .channel('products-changes')
      .on('postgres_changes', 
        { event: '*', schema: 'public', table: 'products' },
        () => {
          get().fetchProducts();
        }
      )
      .subscribe();
    
    return channel;
  },

  subscribeToOrders: () => {
    const channel = supabase
      .channel('orders-changes')
      .on('postgres_changes', 
        { event: '*', schema: 'public', table: 'orders' },
        () => {
          get().fetchOrders();
        }
      )
      .subscribe();
    
    return channel;
  },

  unsubscribe: (channel) => {
    if (channel) {
      supabase.removeChannel(channel);
    }
  }
}));