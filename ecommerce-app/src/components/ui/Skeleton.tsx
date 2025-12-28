import React from "react";
import { cn } from "@/lib/utils";

interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "text" | "circular" | "rectangular";
  width?: string | number;
  height?: string | number;
  animation?: "pulse" | "wave" | "none";
}

export function Skeleton({
  variant = "rectangular",
  width,
  height,
  animation = "pulse",
  className,
  ...props
}: SkeletonProps) {
  const variantStyles = {
    text: "rounded",
    circular: "rounded-full",
    rectangular: "rounded-xl",
  };

  const animationStyles = {
    pulse: "animate-pulse",
    wave: "animate-shimmer",
    none: "",
  };

  return (
    <div
      className={cn(
        "bg-slate-700/50",
        variantStyles[variant],
        animationStyles[animation],
        className
      )}
      style={{
        width: width,
        height: height,
      }}
      {...props}
    />
  );
}

// Product Card Skeleton
export function ProductCardSkeleton() {
  return (
    <div className="bg-slate-800/50 rounded-2xl p-4 space-y-4">
      {/* Image skeleton */}
      <Skeleton className="w-full h-48" />
      {/* Category badge skeleton */}
      <Skeleton className="w-20 h-5" />
      {/* Title skeleton */}
      <Skeleton className="w-full h-6" />
      <Skeleton className="w-3/4 h-6" />
      {/* Price and rating skeleton */}
      <div className="flex justify-between items-center">
        <Skeleton className="w-20 h-8" />
        <Skeleton className="w-16 h-5" />
      </div>
      {/* Button skeleton */}
      <Skeleton className="w-full h-10" />
    </div>
  );
}

// Product Grid Skeleton
export function ProductGridSkeleton({ count = 8 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {Array.from({ length: count }).map((_, i) => (
        <ProductCardSkeleton key={i} />
      ))}
    </div>
  );
}

// Cart Item Skeleton
export function CartItemSkeleton() {
  return (
    <div className="flex gap-4 p-4 bg-slate-800/50 rounded-xl">
      <Skeleton className="w-20 h-20 flex-shrink-0" />
      <div className="flex-1 space-y-2">
        <Skeleton className="w-full h-5" />
        <Skeleton className="w-1/2 h-5" />
        <Skeleton className="w-20 h-6" />
      </div>
      <Skeleton className="w-8 h-8" variant="circular" />
    </div>
  );
}

// Product Detail Skeleton
export function ProductDetailSkeleton() {
  return (
    <div className="grid md:grid-cols-2 gap-8">
      {/* Image gallery skeleton */}
      <div className="space-y-4">
        <Skeleton className="w-full aspect-square" />
        <div className="flex gap-2">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="w-20 h-20" />
          ))}
        </div>
      </div>
      {/* Product info skeleton */}
      <div className="space-y-6">
        <Skeleton className="w-24 h-6" />
        <Skeleton className="w-full h-10" />
        <Skeleton className="w-3/4 h-10" />
        <Skeleton className="w-32 h-8" />
        <div className="flex gap-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <Skeleton key={i} className="w-5 h-5" variant="circular" />
          ))}
        </div>
        <div className="space-y-2">
          <Skeleton className="w-full h-4" />
          <Skeleton className="w-full h-4" />
          <Skeleton className="w-3/4 h-4" />
        </div>
        <div className="flex gap-4">
          <Skeleton className="flex-1 h-12" />
          <Skeleton className="w-12 h-12" />
        </div>
      </div>
    </div>
  );
}

// Text skeleton lines
export function TextSkeleton({ lines = 3 }: { lines?: number }) {
  return (
    <div className="space-y-2">
      {Array.from({ length: lines }).map((_, i) => (
        <Skeleton
          key={i}
          className="h-4"
          style={{ width: i === lines - 1 ? "60%" : "100%" }}
        />
      ))}
    </div>
  );
}
