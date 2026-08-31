import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { CartItem, Product } from '@/types';

interface CartState {
  items: CartItem[];
  isOpen: boolean;
}

const initialState: CartState = {
  items: [],
  isOpen: false,
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action: PayloadAction<{ product: Product; quantity?: number; size?: string; color?: string }>) => {
      const { product, quantity = 1, size, color } = action.payload;
      const existingItem = state.items.find(
        item => item.product.id === product.id && item.size === size && item.color === color
      );
      if (existingItem) {
        existingItem.quantity += quantity;
      } else {
        state.items.push({ product, quantity, size, color });
      }
    },
    removeFromCart: (state, action: PayloadAction<{ productId: string; size?: string; color?: string }>) => {
      const { productId, size, color } = action.payload;
      state.items = state.items.filter(
        item => !(item.product.id === productId && item.size === size && item.color === color)
      );
    },
    updateQuantity: (state, action: PayloadAction<{ productId: string; quantity: number; size?: string; color?: string }>) => {
      const { productId, quantity, size, color } = action.payload;
      const item = state.items.find(
        item => item.product.id === productId && item.size === size && item.color === color
      );
      if (item) {
        item.quantity = Math.max(0, quantity);
        if (item.quantity === 0) {
          state.items = state.items.filter(i => i !== item);
        }
      }
    },
    clearCart: (state) => {
      state.items = [];
    },
    toggleCart: (state) => {
      state.isOpen = !state.isOpen;
    },
    openCart: (state) => {
      state.isOpen = true;
    },
    closeCart: (state) => {
      state.isOpen = false;
    },
  },
});

export const { addToCart, removeFromCart, updateQuantity, clearCart, toggleCart, openCart, closeCart } = cartSlice.actions;

// Selectors
export const selectCartItems = (state: { cart: CartState }) => state.cart.items;
export const selectCartCount = (state: { cart: CartState }) => 
  state.cart.items.reduce((sum, item) => sum + item.quantity, 0);
export const selectCartTotal = (state: { cart: CartState }) => 
  state.cart.items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
export const selectCartOriginalTotal = (state: { cart: CartState }) => 
  state.cart.items.reduce((sum, item) => sum + item.product.originalPrice * item.quantity, 0);
export const selectIsCartOpen = (state: { cart: CartState }) => state.cart.isOpen;

export default cartSlice.reducer;
