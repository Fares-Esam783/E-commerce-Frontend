import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import { Product, ProductsState, ProductFilters, LoadingState } from "@/types";
import { getProducts, getCategories } from "@/lib/api";

const initialFilters: ProductFilters = {
  category: "",
  sortBy: "default",
  searchQuery: "",
  priceRange: {
    min: 0,
    max: 1000,
  },
};

const initialState: ProductsState = {
  items: [],
  status: "idle",
  error: null,
  filters: initialFilters,
  categories: [],
};

// Async thunk to fetch products
export const fetchProducts = createAsyncThunk(
  "products/fetchProducts",
  async () => {
    const products = await getProducts();
    return products;
  }
);

// Async thunk to fetch categories
export const fetchCategories = createAsyncThunk(
  "products/fetchCategories",
  async () => {
    const categories = await getCategories();
    return categories;
  }
);

const productsSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.filters.searchQuery = action.payload;
    },

    setCategory: (state, action: PayloadAction<string>) => {
      state.filters.category = action.payload;
    },

    setSortBy: (state, action: PayloadAction<ProductFilters["sortBy"]>) => {
      state.filters.sortBy = action.payload;
    },

    setPriceRange: (
      state,
      action: PayloadAction<{ min: number; max: number }>
    ) => {
      state.filters.priceRange = action.payload;
    },

    resetFilters: (state) => {
      state.filters = initialFilters;
    },

    setStatus: (state, action: PayloadAction<LoadingState>) => {
      state.status = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch products
      .addCase(fetchProducts.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message || "Failed to fetch products";
      })
      // Fetch categories
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.categories = action.payload;
      });
  },
});

export const {
  setSearchQuery,
  setCategory,
  setSortBy,
  setPriceRange,
  resetFilters,
  setStatus,
} = productsSlice.actions;

export default productsSlice.reducer;

// Selectors
export const selectAllProducts = (state: { products: ProductsState }) =>
  state.products.items;
export const selectProductsStatus = (state: { products: ProductsState }) =>
  state.products.status;
export const selectProductsError = (state: { products: ProductsState }) =>
  state.products.error;
export const selectFilters = (state: { products: ProductsState }) =>
  state.products.filters;
export const selectCategories = (state: { products: ProductsState }) =>
  state.products.categories;

// Filtered and sorted products selector
export const selectFilteredProducts = (state: {
  products: ProductsState;
}): Product[] => {
  const { items, filters } = state.products;

  let filtered = [...items];

  // Filter by search query
  if (filters.searchQuery) {
    const query = filters.searchQuery.toLowerCase();
    filtered = filtered.filter(
      (product) =>
        product.title.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query)
    );
  }

  // Filter by category
  if (filters.category) {
    filtered = filtered.filter(
      (product) => product.category === filters.category
    );
  }

  // Filter by price range
  filtered = filtered.filter(
    (product) =>
      product.price >= filters.priceRange.min &&
      product.price <= filters.priceRange.max
  );

  // Sort products
  switch (filters.sortBy) {
    case "price-asc":
      filtered.sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      filtered.sort((a, b) => b.price - a.price);
      break;
    case "rating":
      filtered.sort((a, b) => b.rating.rate - a.rating.rate);
      break;
    default:
      // Keep original order
      break;
  }

  return filtered;
};
