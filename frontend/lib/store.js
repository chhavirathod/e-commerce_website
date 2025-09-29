//frontend\lib\store.js
import { create } from "zustand";
import { supabase } from "../src/supabaseClient";

export const useCart = create((set, get) => ({
  // cart
  items: [],
  addItem: async (item, qty = 1) => {
    set((state) => {
      const idx = state.items.findIndex((i) => i.id === item.id);
      if (idx > -1) {
        const updated = [...state.items];
        updated[idx] = {
        ...updated[idx],
        quantity: updated[idx].quantity + qty,
        };
        return { items: updated };
      }
      return { items: [...state.items, { ...item, price: Number(item.price), quantity: qty }] };
    });
    
    const { data: { user } } = await supabase.auth.getUser();
    if (user?.id) await get().saveCart(user.id);
  },
  add: async (item, qty = 1) => {
    set((state) => {
     const idx = state.items.findIndex((i) => i.id === item.id);
     if (idx > -1) {
      const updated = [...state.items];
      updated[idx] = {
       ...updated[idx],
       quantity: updated[idx].quantity + qty,
      };
      return { items: updated };
     }
     return { items: [...state.items, { ...item, price: Number(item.price), quantity: qty }] };
    });
    
    const { data: { user } } = await supabase.auth.getUser();
    if (user?.id) await get().saveCart(user.id);
  },
  removeItem: async (id) => {
    set((state) => ({ items: state.items.filter((i) => i.id !== id) }));
    const { data: { user } } = await supabase.auth.getUser();
    if (user?.id) await get().saveCart(user.id);
  },
  increment: async (id) => {
    set((state) => ({
      items: state.items.map((i) =>
        i.id === id ? { ...i, quantity: i.quantity + 1 } : i
      ),
    }));
    const { data: { user } } = await supabase.auth.getUser();
    if (user?.id) await get().saveCart(user.id);
  },
  decrement: async (id) => {
    set((state) => ({
      items: state.items.map((i) =>
        i.id === id ? { ...i, quantity: Math.max(1, i.quantity - 1) } : i
      ),
    }));
    const { data: { user } } = await supabase.auth.getUser();
    if (user?.id) await get().saveCart(user.id);
  },
  clear: async () => {
    set({ items: [] });
    const { data: { user } } = await supabase.auth.getUser();
    if (user?.id) await get().saveCart(user.id);
  },
  loadCart: async (userId) => {
    if (!userId) return;
    const { data, error } = await supabase
      .from("user_carts")
      .select("items")
      .eq("user_id", userId)
      .single();

    if (error) {
      if (error.code === 'PGRST116') {
        // No cart found - that's okay
        set({ items: [] });
      } else {
        console.error("Supabase Error loading cart:", error.message || error);
      }
      return;
    }

    const loadedItems = data ? data.items : [];
    set({ items: loadedItems });
  },

  saveCart: async (userId) => {
    const items = get().items;
    
    const { data: userData } = await supabase.auth.getUser();
    const userEmail = userData.user?.email || 'unknown@example.com'; 

    const cleanPayload = items.map(item => ({
      id: item.id,
      name: item.name,
      price: item.price,
      quantity: item.quantity,
      slug: item.slug, 
      image: item.image,
    }));
    
    if (!userId) return;

    // Use upsert with proper conflict resolution
    const { error } = await supabase
      .from('user_carts')
      .upsert({ 
        user_id: userId, 
        email: userEmail,
        items: cleanPayload
      }, { 
        onConflict: 'user_id'
      });
    
    if (error) {
      console.error('Supabase Error saving cart:', error.message || error);
    } else {
      console.log("Cart saved successfully!");
    }
  },

  // derived
  get count() {
    return get().items.reduce((acc, i) => acc + i.quantity, 0);
  },
  get subtotal() {
    const rawSubtotal = get().items.reduce((acc, i) => {
        console.log(`Current Acc: ${acc}, Item Price: ${i.price}, Item Qty: ${i.quantity}`); 
        return acc + (Number(i.price) * i.quantity);
    }, 0);
    
    console.log("Raw Subtotal Result:", rawSubtotal);
    
    return Number(rawSubtotal.toFixed(2));
  },
  get total() {
    const sub = get().subtotal;
    const taxRate = 0.08; 
    const tax = sub * taxRate;
    return Number((sub + tax).toFixed(2));
  },

  // simple auth
  isSignedIn: false,
  signIn: () => set({ isSignedIn: true }),
  signOut: () => set({ isSignedIn: false }),
}));

export const useStore = useCart;