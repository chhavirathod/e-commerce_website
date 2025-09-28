//frontend\lib\store.js
import { create } from "zustand";
import { supabase } from "../src/supabaseClient";

export const useCart = create((set, get) => ({
  // cart
  items: [],
  addItem: (item, qty = 1) =>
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
  }),
  add: (item, qty = 1) =>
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
  }),
  removeItem: (id) =>
    set((state) => ({ items: state.items.filter((i) => i.id !== id) })),
  increment: (id) =>
    set((state) => ({
      items: state.items.map((i) =>
        i.id === id ? { ...i, quantity: i.quantity + 1 } : i
      ),
    })),
  decrement: (id) =>
    set((state) => ({
      items: state.items.map((i) =>
        i.id === id ? { ...i, quantity: Math.max(1, i.quantity - 1) } : i
      ),
    })),
  clear: () => set({ items: [] }),
  loadCart: async (userId) => {
    if (!userId) return;
    const { data, error } = await supabase
      .from("user_carts")
      .select("items")
      .eq("user_id", userId)
      .maybeSingle();

    if (error) {
      console.error("Supabase Error loading cart:", error);
    }

    const loadedItems = data ? data.items : [];
    set({ items: loadedItems });
  },

  // frontend/lib/store.js (REPLACEMENT for saveCart)

  // Saves the current cart to Supabase for the given user ID
  saveCart: async (userId) => {
    const items = get().items;
    
    // 👇 CRITICAL FIX: Create a clean payload with only necessary fields
    const cleanPayload = items.map(item => ({
      id: item.id,
      name: item.name,
      price: item.price,
      quantity: item.quantity,
      slug: item.slug, 
      image: item.image,
    }));
    
    console.log("Saving Cart Payload:", cleanPayload); // Log the clean data
    
    if (!userId) return;

    const { error } = await supabase
        .from('user_carts')
        .upsert({ user_id: userId, items: cleanPayload }, { onConflict: 'user_id' }); // Use cleanPayload
    
    if (error) {
        console.error('Supabase Error saving cart:', error);
    } else {
        console.log("Cart saved successfully! Unfreezing sign-out.");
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
