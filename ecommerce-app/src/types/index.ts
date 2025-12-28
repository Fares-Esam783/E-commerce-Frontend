// Product types from Fake Store API
export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: {
    rate: number;
    count: number;
  };
}

// Cart item type
export interface CartItem {
  product: Product;
  quantity: number;
}

// Wishlist item is just a product
export interface WishlistItem extends Product {}

// Filter state
export interface ProductFilters {
  category: string;
  sortBy: "default" | "price-asc" | "price-desc" | "rating";
  searchQuery: string;
  priceRange: {
    min: number;
    max: number;
  };
}

// API response states
export type LoadingState = "idle" | "loading" | "succeeded" | "failed";

// Products state for Redux
export interface ProductsState {
  items: Product[];
  status: LoadingState;
  error: string | null;
  filters: ProductFilters;
  categories: string[];
}

// Cart state for Redux
export interface CartState {
  items: CartItem[];
  isOpen: boolean;
}

// Wishlist state for Redux
export interface WishlistState {
  items: WishlistItem[];
}

// Root state type
export interface RootState {
  products: ProductsState;
  cart: CartState;
  wishlist: WishlistState;
}

// Checkout form data
export interface CheckoutFormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  paymentMethod: "card" | "paypal" | "cod";
}

// Order summary
export interface OrderSummary {
  items: CartItem[];
  subtotal: number;
  shipping: number;
  tax: number;
  total: number;
}
