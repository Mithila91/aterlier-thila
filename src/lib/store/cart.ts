import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { createCart, getCart, addToCart, updateCart, removeFromCart } from '@/lib/shopify/api';
import type { Cart, CartItem } from '@/lib/shopify/types';

interface CartState {
  cart: Cart | null;
  isOpen: boolean;
  isLoading: boolean;
  
  // Actions
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
  
  // Cart operations
  initializeCart: () => Promise<void>;
  addItem: (variantId: string, quantity?: number) => Promise<void>;
  updateItemQuantity: (lineId: string, quantity: number) => Promise<void>;
  removeItem: (lineId: string) => Promise<void>;
}

// Cart ID storage key
const CART_ID_KEY = 'atelier-thila-cart-id';

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      cart: null,
      isOpen: false,
      isLoading: false,

      openCart: () => set({ isOpen: true }),
      closeCart: () => set({ isOpen: false }),
      toggleCart: () => set((state) => ({ isOpen: !state.isOpen })),

      initializeCart: async () => {
        const cartId = localStorage.getItem(CART_ID_KEY);
        
        if (cartId) {
          try {
            const existingCart = await getCart(cartId);
            if (existingCart) {
              set({ cart: existingCart });
              return;
            }
          } catch (error) {
            console.error('Error fetching existing cart:', error);
            localStorage.removeItem(CART_ID_KEY);
          }
        }

        // Create new cart if none exists
        try {
          const newCart = await createCart();
          localStorage.setItem(CART_ID_KEY, newCart.id);
          set({ cart: newCart });
        } catch (error) {
          console.error('Error creating cart:', error);
        }
      },

      addItem: async (variantId: string, quantity = 1) => {
        set({ isLoading: true });
        
        try {
          const { cart } = get();
          
          // Initialize cart if it doesn't exist
          if (!cart) {
            const newCart = await createCart([{ merchandiseId: variantId, quantity }]);
            localStorage.setItem(CART_ID_KEY, newCart.id);
            set({ cart: newCart, isLoading: false, isOpen: true });
            return;
          }

          // Check if item already exists in cart
          const existingItem = cart.lines.edges.find(
            (edge) => edge.node.merchandise.id === variantId
          );

          if (existingItem) {
            // Update quantity
            const updatedCart = await updateCart(cart.id, [
              {
                id: existingItem.node.id,
                quantity: existingItem.node.quantity + quantity,
              },
            ]);
            set({ cart: updatedCart, isLoading: false, isOpen: true });
          } else {
            // Add new item
            const updatedCart = await addToCart(cart.id, [
              { merchandiseId: variantId, quantity },
            ]);
            set({ cart: updatedCart, isLoading: false, isOpen: true });
          }
        } catch (error) {
          console.error('Error adding item to cart:', error);
          set({ isLoading: false });
        }
      },

      updateItemQuantity: async (lineId: string, quantity: number) => {
        const { cart } = get();
        if (!cart) return;

        set({ isLoading: true });

        try {
          if (quantity === 0) {
            const updatedCart = await removeFromCart(cart.id, [lineId]);
            set({ cart: updatedCart, isLoading: false });
          } else {
            const updatedCart = await updateCart(cart.id, [{ id: lineId, quantity }]);
            set({ cart: updatedCart, isLoading: false });
          }
        } catch (error) {
          console.error('Error updating cart item:', error);
          set({ isLoading: false });
        }
      },

      removeItem: async (lineId: string) => {
        const { cart } = get();
        if (!cart) return;

        set({ isLoading: true });

        try {
          const updatedCart = await removeFromCart(cart.id, [lineId]);
          set({ cart: updatedCart, isLoading: false });
        } catch (error) {
          console.error('Error removing cart item:', error);
          set({ isLoading: false });
        }
      },
    }),
    {
      name: 'cart-storage',
      storage: createJSONStorage(() => localStorage),
      partialize: () => ({}), // Don't persist cart data, only cart ID in localStorage
    }
  )
);

// Helper hooks
export function useCartItems(): CartItem[] {
  const cart = useCartStore((state) => state.cart);
  return cart?.lines.edges.map((edge) => edge.node) || [];
}

export function useCartTotal(): { amount: string; currencyCode: string } | null {
  const cart = useCartStore((state) => state.cart);
  return cart?.cost.totalAmount || null;
}

export function useCartQuantity(): number {
  const cart = useCartStore((state) => state.cart);
  return cart?.totalQuantity || 0;
}
