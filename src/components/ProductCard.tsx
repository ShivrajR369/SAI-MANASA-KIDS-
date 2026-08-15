"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import type { Product } from "@/lib/data";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Link href={`/product/${product.slug}`} className="group block">
      <div className="relative aspect-[3/4] overflow-hidden bg-cream-dark">
        <motion.div
          className="w-full h-full"
          whileHover={{ scale: 1.04 }}
          transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </motion.div>

        {/* New badge */}
        {product.new && (
          <div className="absolute top-4 left-4">
            <span className="font-sans text-[10px] font-medium tracking-[0.2em] uppercase bg-charcoal text-cream px-3 py-1.5">
              New
            </span>
          </div>
        )}
      </div>

      <div className="mt-4 space-y-1">
        <h3 className="font-serif text-lg text-charcoal group-hover:text-accent transition-colors duration-300">
          {product.name}
        </h3>
        <p className="font-sans text-xs font-light tracking-wide text-muted">
          {product.fabric}
        </p>
        <p className="font-sans text-xs font-light text-accent pt-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          View details →
        </p>
      </div>
    </Link>
  );
}
