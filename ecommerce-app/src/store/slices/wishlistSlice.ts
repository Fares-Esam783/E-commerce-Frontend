import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { WishlistItem, WishlistState, Product } from "@/types";
import { storage } from "@/lib/utils";

const WISHLIST_STORAGE_KEY = "ecommerce-wishlist";

const initialState: WishlistState = {
  items: [],
};

const wishlistSlice = createSlice({
  name: "wishlist",
  initialState,
  reducers: {
    // Initialize wishlist from localStorage
    initializeWishlist: (state) => {
      const savedWishlist = storage.get<WishlistItem[]>(
        WISHLIST_STORAGE_KEY,
        []
      );
      state.items = savedWishlist;
    },

    // Add item to wishlist
    addToWishlist: (state, action: PayloadAction<Product>) => {
      const product = action.payload;
      const exists = state.items.some((item) => item.id === product.id);

      if (!exists) {
        state.items.push(product);
        storage.set(WISHLIST_STORAGE_KEY, state.items);
      }
    },

    // Remove item from wishlist
    removeFromWishlist: (state, action: PayloadAction<number>) => {
      const productId = action.payload;
      state.items = state.items.filter((item) => item.id !== productId);
      storage.set(WISHLIST_STORAGE_KEY, state.items);
    },

    // Toggle item in wishlist
    toggleWishlist: (state, action: PayloadAction<Product>) => {
      const product = action.payload;
      const existingIndex = state.items.findIndex(
        (item) => item.id === product.id
      );

      if (existingIndex >= 0) {
        state.items.splice(existingIndex, 1);
      } else {
        state.items.push(product);
      }

      storage.set(WISHLIST_STORAGE_KEY, state.items);
    },

    // Clear entire wishlist
    clearWishlist: (state) => {
      state.items = [];
      storage.remove(WISHLIST_STORAGE_KEY);
    },
  },
});

export const {
  initializeWishlist,
  addToWishlist,
  removeFromWishlist,
  toggleWishlist,
  clearWishlist,
} = wishlistSlice.actions;

export default wishlistSlice.reducer;

// Selectors
export const selectWishlistItems = (state: { wishlist: WishlistState }) =>
  state.wishlist.items;
export const selectWishlistCount = (state: { wishlist: WishlistState }) =>
  state.wishlist.items.length;
export const selectIsInWishlist = (
  state: { wishlist: WishlistState },
  productId: number
) => state.wishlist.items.some((item) => item.id === productId);
