import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Product, CartItem } from '@/types';

interface CartStore {
  items: CartItem[];
  isOpen: boolean;
  addItem: (product: Product, size?: 'full' | 'half') => void;
  removeItem: (id: string, size: 'full' | 'half') => void;
  updateQuantity: (id: string, size: 'full' | 'half', quantity: number) => void;
  clearCart: () => void;
  toggleCart: () => void;
  total: () => number;
  count: () => number;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,

      addItem: (product, size = 'full') => {
        const existing = get().items.find(
          (i) => i._id === product._id && i.size === size
        );
        if (existing) {
          set((s) => ({
            items: s.items.map((i) =>
              i._id === product._id && i.size === size
                ? { ...i, quantity: i.quantity + 1 }
                : i
            ),
          }));
        } else {
          set((s) => ({
            items: [...s.items, { ...product, quantity: 1, size }],
          }));
        }
      },

      removeItem: (id, size) => {
        set((s) => ({
          items: s.items.filter((i) => !(i._id === id && i.size === size)),
        }));
      },

      updateQuantity: (id, size, quantity) => {
        if (quantity <= 0) {
          get().removeItem(id, size);
          return;
        }
        set((s) => ({
          items: s.items.map((i) =>
            i._id === id && i.size === size ? { ...i, quantity } : i
          ),
        }));
      },

      clearCart: () => set({ items: [] }),
      toggleCart: () => set((s) => ({ isOpen: !s.isOpen })),

      total: () => {
        return get().items.reduce((acc, item) => {
          const price =
            item.size === 'half' && item.halfPrice != null
              ? item.halfPrice
              : (item.price ?? 0);
          return acc + price * item.quantity;
        }, 0);
      },

      count: () => get().items.reduce((acc, i) => acc + i.quantity, 0),
    }),
    { name: 'launi-cart' }
  )
);
