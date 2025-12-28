"use client";

import React, { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  fetchProducts,
  fetchCategories,
  selectFilteredProducts,
  selectProductsStatus,
  selectProductsError,
  setCategory,
  setSortBy,
  setSearchQuery,
} from "@/store/slices/productsSlice";
import { ProductGrid } from "@/components/products/ProductGrid";
import {
  ProductFilters,
  MobileFilterButton,
} from "@/components/products/ProductFilters";
import { SearchBar } from "@/components/products/SearchBar";
import { Modal } from "@/components/ui/Modal";

function ProductsContent() {
  const dispatch = useAppDispatch();
  const searchParams = useSearchParams();
  const products = useAppSelector(selectFilteredProducts);
  const status = useAppSelector(selectProductsStatus);
  const error = useAppSelector(selectProductsError);
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  // Initialize filters from URL params
  useEffect(() => {
    const category = searchParams.get("category") || "";
    const sort =
      (searchParams.get("sort") as
        | "default"
        | "price-asc"
        | "price-desc"
        | "rating") || "default";
    const search = searchParams.get("search") || "";

    dispatch(setCategory(category));
    dispatch(setSortBy(sort));
    dispatch(setSearchQuery(search));
  }, [searchParams, dispatch]);

  // Fetch products on mount
  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchProducts());
      dispatch(fetchCategories());
    }
  }, [status, dispatch]);

  if (error) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-md mx-auto text-center">
          <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-red-500/20 flex items-center justify-center">
            <svg
              className="w-10 h-10 text-red-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
              />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">
            Something went wrong
          </h2>
          <p className="text-slate-400 mb-6">{error}</p>
          <button
            onClick={() => dispatch(fetchProducts())}
            className="px-6 py-3 bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-semibold rounded-xl hover:from-emerald-600 hover:to-teal-600 transition-all"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 lg:py-12">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
          All Products
        </h1>
        <p className="text-slate-400">Showing {products.length} products</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar Filters - Desktop */}
        <aside className="hidden lg:block w-64 flex-shrink-0">
          <div className="sticky top-24">
            <ProductFilters />
          </div>
        </aside>

        {/* Main Content */}
        <div className="flex-1">
          {/* Mobile Search & Filters */}
          <div className="lg:hidden mb-6 space-y-4">
            <SearchBar />
            <MobileFilterButton onClick={() => setShowMobileFilters(true)} />
          </div>

          {/* Products Grid */}
          <ProductGrid
            products={products}
            isLoading={status === "loading"}
            emptyMessage="No products match your filters"
          />
        </div>
      </div>

      {/* Mobile Filters Modal */}
      <Modal
        isOpen={showMobileFilters}
        onClose={() => setShowMobileFilters(false)}
        title="Filters"
        size="full"
      >
        <ProductFilters />
      </Modal>
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense
      fallback={
        <div className="container mx-auto px-4 py-16 text-center">
          <div className="animate-spin w-8 h-8 border-2 border-emerald-500 border-t-transparent rounded-full mx-auto" />
        </div>
      }
    >
      <ProductsContent />
    </Suspense>
  );
}
