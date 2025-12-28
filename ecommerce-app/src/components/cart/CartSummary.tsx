"use client";

import React from "react";
import Link from "next/link";
import { useAppSelector } from "@/store/hooks";
import { selectCartItems } from "@/store/slices/cartSlice";
import { formatPrice, calculateCartTotals } from "@/lib/utils";
import { Button } from "@/components/ui/Button";

interface CartSummaryProps {
  showCheckoutButton?: boolean;
}

export function CartSummary({ showCheckoutButton = true }: CartSummaryProps) {
  const cartItems = useAppSelector(selectCartItems);
  const { subtotal, shipping, tax, total, itemCount } =
    calculateCartTotals(cartItems);

  return (
    <div className="bg-gradient-to-br from-slate-800/80 via-slate-800/60 to-slate-900/80 backdrop-blur-md border border-slate-700/30 rounded-2xl p-6">
      <h2 className="text-xl font-semibold text-white mb-6">Order Summary</h2>

      <div className="space-y-4">
        {/* Subtotal */}
        <div className="flex justify-between text-slate-300">
          <span>Subtotal ({itemCount} items)</span>
          <span>{formatPrice(subtotal)}</span>
        </div>

        {/* Shipping */}
        <div className="flex justify-between text-slate-300">
          <span>Shipping</span>
          <span className={shipping === 0 ? "text-emerald-400" : ""}>
            {shipping === 0 ? "Free" : formatPrice(shipping)}
          </span>
        </div>

        {/* Free Shipping Progress */}
        {shipping > 0 && subtotal < 100 && (
          <div className="bg-slate-800/50 rounded-xl p-3">
            <div className="flex items-center gap-2 mb-2">
              <svg
                className="w-5 h-5 text-emerald-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <span className="text-sm text-slate-300">
                Add {formatPrice(100 - subtotal)} more for free shipping!
              </span>
            </div>
            <div className="h-2 bg-slate-700/50 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-emerald-500 to-teal-500 transition-all duration-300"
                style={{ width: `${Math.min((subtotal / 100) * 100, 100)}%` }}
              />
            </div>
          </div>
        )}

        {/* Tax */}
        <div className="flex justify-between text-slate-300">
          <span>Estimated Tax</span>
          <span>{formatPrice(tax)}</span>
        </div>

        {/* Divider */}
        <div className="border-t border-slate-700/50 pt-4">
          <div className="flex justify-between items-center">
            <span className="text-lg font-semibold text-white">Total</span>
            <span className="text-2xl font-bold bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
              {formatPrice(total)}
            </span>
          </div>
        </div>

        {/* Checkout Button */}
        {showCheckoutButton && (
          <Link href="/checkout" className="block mt-6">
            <Button fullWidth size="lg">
              Proceed to Checkout
              <svg
                className="w-5 h-5 ml-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </Button>
          </Link>
        )}

        {/* Trust badges */}
        <div className="flex items-center justify-center gap-4 pt-4 text-slate-500">
          <div className="flex items-center gap-1.5 text-xs">
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
              />
            </svg>
            Secure Checkout
          </div>
          <div className="flex items-center gap-1.5 text-xs">
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
              />
            </svg>
            Buyer Protection
          </div>
        </div>
      </div>
    </div>
  );
}
