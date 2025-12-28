import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { CartItem, CartState, Product } from "@/types";
import { storage } from "@/lib/utils";

const CART_STORAGE_KEY = "ecommerce-cart";

const initialState: CartState = {
  items: [],
  isOpen: false,
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    // Initialize cart from localStorage
    initializeCart: (state) => {
      const savedCart = storage.get<CartItem[]>(CART_STORAGE_KEY, []);
      state.items = savedCart;
    },

    // Add item to cart
    addToCart: (
      state,
      action: PayloadAction<{ product: Product; quantity?: number }>
    ) => {
      const { product, quantity = 1 } = action.payload;
      const existingItem = state.items.find(
        (item) => item.product.id === product.id
      );

      if (existingItem) {
        existingItem.quantity += quantity;
      } else {
        state.items.push({ product, quantity });
      }

      storage.set(CART_STORAGE_KEY, state.items);
    },

    // Remove item from cart
    removeFromCart: (state, action: PayloadAction<number>) => {
      const productId = action.payload;
      state.items = state.items.filter((item) => item.product.id !== productId);
      storage.set(CART_STORAGE_KEY, state.items);
    },

    // Update item quantity
    updateQuantity: (
      state,
      action: PayloadAction<{ productId: number; quantity: number }>
    ) => {
      const { productId, quantity } = action.payload;
      const item = state.items.find((item) => item.product.id === productId);

      if (item) {
        if (quantity <= 0) {
          state.items = state.items.filter(
            (item) => item.product.id !== productId
          );
        } else {
          item.quantity = quantity;
        }
        storage.set(CART_STORAGE_KEY, state.items);
      }
    },

    // Clear entire cart
    clearCart: (state) => {
      state.items = [];
      storage.remove(CART_STORAGE_KEY);
    },

    // Toggle cart drawer
    toggleCart: (state) => {
      state.isOpen = !state.isOpen;
    },

    // Open cart drawer
    openCart: (state) => {
      state.isOpen = true;
    },

    // Close cart drawer
    closeCart: (state) => {
      state.isOpen = false;
    },
  },
});

export const {
  initializeCart,
  addToCart,
  removeFromCart,
  updateQuantity,
  clearCart,
  toggleCart,
  openCart,
  closeCart,
} = cartSlice.actions;

export default cartSlice.reducer;

// Selectors
export const selectCartItems = (state: { cart: CartState }) => state.cart.items;
export const selectCartItemCount = (state: { cart: CartState }) =>
  state.cart.items.reduce((sum, item) => sum + item.quantity, 0);
export const selectCartSubtotal = (state: { cart: CartState }) =>
  state.cart.items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
export const selectIsCartOpen = (state: { cart: CartState }) =>
  state.cart.isOpen;
export const selectIsInCart = (state: { cart: CartState }, productId: number) =>
  state.cart.items.some((item) => item.product.id === productId);
