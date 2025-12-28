"use client";

import { Provider } from "react-redux";
import { store } from "@/store";
import { useEffect } from "react";
import { initializeCart } from "@/store/slices/cartSlice";
import { initializeWishlist } from "@/store/slices/wishlistSlice";

function StoreInitializer() {
  useEffect(() => {
    store.dispatch(initializeCart());
    store.dispatch(initializeWishlist());
  }, []);

  return null;
}

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <Provider store={store}>
      <StoreInitializer />
      {children}
    </Provider>
  );
}
