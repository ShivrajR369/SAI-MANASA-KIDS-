"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

interface ImageGalleryProps {
  images: string[];
  productName: string;
}

export function ImageGallery({ images, productName }: ImageGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);

  return (
    <div className="space-y-4">
      {/* Main image */}
      <div className="relative aspect-[3/4] overflow-hidden bg-cream-dark">
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedIndex}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="w-full h-full"
          >
            <Image
              src={images[selectedIndex]}
              alt={`${productName} — Image ${selectedIndex + 1}`}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
              priority
            />
          </motion.div>
        </AnimatePresence>

        {/* Navigation arrows (mobile swipe hint) */}
        {images.length > 1 && (
          <>
            <button
              onClick={() =>
                setSelectedIndex(
                  selectedIndex === 0 ? images.length - 1 : selectedIndex - 1
                )
              }
              className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center bg-cream/80 backdrop-blur-sm text-charcoal hover:bg-cream transition-colors"
              aria-label="Previous image"
            >
              ←
            </button>
            <button
              onClick={() =>
                setSelectedIndex(
                  selectedIndex === images.length - 1 ? 0 : selectedIndex + 1
                )
              }
              className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center bg-cream/80 backdrop-blur-sm text-charcoal hover:bg-cream transition-colors"
              aria-label="Next image"
            >
              →
            </button>
          </>
        )}

        {/* Image counter */}
        <div className="absolute bottom-4 right-4">
          <span className="font-sans text-xs font-light tracking-wider bg-cream/80 backdrop-blur-sm text-charcoal px-3 py-1.5">
            {selectedIndex + 1} / {images.length}
          </span>
        </div>
      </div>

      {/* Thumbnails */}
      <div className="flex gap-2 overflow-x-auto hide-scrollbar">
        {images.map((img, i) => (
          <button
            key={i}
            onClick={() => setSelectedIndex(i)}
            className={`
              relative w-20 h-20 flex-shrink-0 overflow-hidden
              transition-all duration-300
              ${
                i === selectedIndex
                  ? "ring-1 ring-charcoal"
                  : "opacity-50 hover:opacity-80"
              }
            `}
          >
            <Image
              src={img}
              alt={`${productName} thumbnail ${i + 1}`}
              fill
              className="object-cover"
              sizes="80px"
            />
          </button>
        ))}
      </div>
    </div>
  );
}
