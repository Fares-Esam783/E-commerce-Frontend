"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { CartItem as CartItemType } from "@/types";
import { useAppDispatch } from "@/store/hooks";
import { updateQuantity, removeFromCart } from "@/store/slices/cartSlice";
import { formatPrice } from "@/lib/utils";

interface CartItemProps {
  item: CartItemType;
  compact?: boolean;
}

export function CartItem({ item, compact = false }: CartItemProps) {
  const dispatch = useAppDispatch();
  const { product, quantity } = item;

  const handleQuantityChange = (newQuantity: number) => {
    dispatch(updateQuantity({ productId: product.id, quantity: newQuantity }));
  };

  const handleRemove = () => {
    dispatch(removeFromCart(product.id));
  };

  if (compact) {
    return (
      <div className="flex gap-3 py-3 border-b border-slate-700/50 last:border-0">
        <div className="relative w-16 h-16 bg-white/5 rounded-lg overflow-hidden flex-shrink-0">
          <Image
            src={product.image}
            alt={product.title}
            fill
            className="object-contain p-2"
            sizes="64px"
          />
        </div>
        <div className="flex-1 min-w-0">
          <Link
            href={`/product/${product.id}`}
            className="text-sm text-white hover:text-emerald-400 line-clamp-2 transition-colors"
          >
            {product.title}
          </Link>
          <div className="flex items-center justify-between mt-1">
            <span className="text-sm text-slate-400">Qty: {quantity}</span>
            <span className="text-sm font-semibold text-emerald-400">
              {formatPrice(product.price * quantity)}
            </span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex gap-4 p-4 bg-slate-800/30 rounded-xl border border-slate-700/30">
      {/* Product Image */}
      <Link
        href={`/product/${product.id}`}
        className="relative w-24 h-24 md:w-32 md:h-32 bg-white/5 rounded-xl overflow-hidden flex-shrink-0 group"
      >
        <Image
          src={product.image}
          alt={product.title}
          fill
          className="object-contain p-3 transition-transform duration-300 group-hover:scale-110"
          sizes="(max-width: 768px) 96px, 128px"
        />
      </Link>

      {/* Product Details */}
      <div className="flex-1 min-w-0 flex flex-col">
        <Link
          href={`/product/${product.id}`}
          className="text-white hover:text-emerald-400 font-medium line-clamp-2 transition-colors"
        >
          {product.title}
        </Link>
        <span className="text-sm text-slate-500 mt-1">{product.category}</span>

        <div className="flex items-center gap-4 mt-auto pt-3">
          {/* Quantity Controls */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => handleQuantityChange(quantity - 1)}
              disabled={quantity <= 1}
              className="w-8 h-8 flex items-center justify-center rounded-lg bg-slate-700/50 text-white hover:bg-slate-600/50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              aria-label="Decrease quantity"
            >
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
                  d="M20 12H4"
                />
              </svg>
            </button>
            <span className="w-12 text-center text-white font-medium">
              {quantity}
            </span>
            <button
              onClick={() => handleQuantityChange(quantity + 1)}
              className="w-8 h-8 flex items-center justify-center rounded-lg bg-slate-700/50 text-white hover:bg-slate-600/50 transition-colors"
              aria-label="Increase quantity"
            >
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
                  d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                />
              </svg>
            </button>
          </div>

          {/* Remove Button */}
          <button
            onClick={handleRemove}
            className="p-2 text-slate-400 hover:text-red-400 transition-colors"
            aria-label="Remove item"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Price */}
      <div className="text-right flex-shrink-0">
        <div className="text-lg font-bold bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
          {formatPrice(product.price * quantity)}
        </div>
        {quantity > 1 && (
          <div className="text-sm text-slate-500">
            {formatPrice(product.price)} each
          </div>
        )}
      </div>
    </div>
  );
}
