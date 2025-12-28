"use client";

import React, { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface ImageGalleryProps {
  images: string[];
  alt: string;
}

export function ImageGallery({ images, alt }: ImageGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);

  // For Fake Store API, we only have one image, so we'll create a fake gallery effect
  const galleryImages = images.length > 0 ? images : [];

  if (galleryImages.length === 0) {
    return (
      <div className="aspect-square bg-slate-800/50 rounded-2xl flex items-center justify-center">
        <span className="text-slate-500">No image available</span>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Main Image */}
      <div
        className={cn(
          "relative aspect-square bg-white/5 rounded-2xl overflow-hidden cursor-zoom-in border border-slate-700/30",
          isZoomed && "cursor-zoom-out"
        )}
        onClick={() => setIsZoomed(!isZoomed)}
      >
        <Image
          src={galleryImages[selectedIndex]}
          alt={alt}
          fill
          className={cn(
            "object-contain p-8 transition-transform duration-500",
            isZoomed && "scale-150"
          )}
          sizes="(max-width: 768px) 100vw, 50vw"
          priority
        />

        {/* Zoom indicator */}
        <div className="absolute bottom-4 right-4 p-2 bg-slate-900/80 backdrop-blur-sm rounded-lg text-slate-400">
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            {isZoomed ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM13 10H7"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7"
              />
            )}
          </svg>
        </div>
      </div>

      {/* Thumbnails */}
      {galleryImages.length > 1 && (
        <div className="flex gap-3 overflow-x-auto pb-2">
          {galleryImages.map((image, index) => (
            <button
              key={index}
              onClick={() => {
                setSelectedIndex(index);
                setIsZoomed(false);
              }}
              className={cn(
                "relative flex-shrink-0 w-20 h-20 rounded-xl overflow-hidden border-2 transition-all duration-200",
                selectedIndex === index
                  ? "border-emerald-500 ring-2 ring-emerald-500/30"
                  : "border-slate-700/50 hover:border-slate-600"
              )}
            >
              <Image
                src={image}
                alt={`${alt} - Thumbnail ${index + 1}`}
                fill
                className="object-contain p-2"
                sizes="80px"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
