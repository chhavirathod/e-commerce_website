import { create } from "zustand"

export const useCart = create((set, get) => ({
  // cart
  items: [],
  addItem: (item, qty = 1) =>
    set((state) => {
      const idx = state.items.findIndex((i) => i.id === item.id)
      if (idx > -1) {
        const updated = [...state.items]
        updated[idx] = { ...updated[idx], quantity: updated[idx].quantity + qty }
        return { items: updated }
      }
      return { items: [...state.items, { ...item, quantity: qty }] }
    }),
  add: (item, qty = 1) =>
    set((state) => {
      const idx = state.items.findIndex((i) => i.id === item.id)
      if (idx > -1) {
        const updated = [...state.items]
        updated[idx] = { ...updated[idx], quantity: updated[idx].quantity + qty }
        return { items: updated }
      }
      return { items: [...state.items, { ...item, quantity: qty }] }
    }),
  removeItem: (id) => set((state) => ({ items: state.items.filter((i) => i.id !== id) })),
  increment: (id) =>
    set((state) => ({
      items: state.items.map((i) => (i.id === id ? { ...i, quantity: i.quantity + 1 } : i)),
    })),
  decrement: (id) =>
    set((state) => ({
      items: state.items.map((i) => (i.id === id ? { ...i, quantity: Math.max(1, i.quantity - 1) } : i)),
    })),
  clear: () => set({ items: [] }),

  // derived
  get count() {
    return get().items.reduce((acc, i) => acc + i.quantity, 0)
  },
  get subtotal() {
    return Number(
      get()
        .items.reduce((acc, i) => acc + i.price * i.quantity, 0)
        .toFixed(2),
    )
  },

  // simple auth
  isSignedIn: false,
  signIn: () => set({ isSignedIn: true }),
  signOut: () => set({ isSignedIn: false }),
}))

export const useStore = useCart
