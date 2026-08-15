"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import type { Category } from "@/lib/data";

interface CategoryTileProps {
  category: Category;
  index?: number;
}

export function CategoryTile({ category, index = 0 }: CategoryTileProps) {
  return (
    <Link href={`/${category.slug}`} className="group block relative">
      <div className="relative aspect-[3/4] lg:aspect-[4/5] overflow-hidden">
        <motion.div
          className="w-full h-full"
          whileHover={{ scale: 1.03 }}
          transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <Image
            src={category.tileImage}
            alt={category.name}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 33vw"
            priority={index < 3}
          />
        </motion.div>

        {/* Dark gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-charcoal/10 to-transparent" />

        {/* Label */}
        <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-8">
          <h3 className="font-serif text-3xl lg:text-4xl text-cream mb-2">
            {category.name}
          </h3>
          <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
            <span className="font-sans text-xs font-light tracking-[0.15em] uppercase text-cream/80">
              Explore collection
            </span>
            <motion.span
              className="text-cream/80"
              initial={{ x: 0 }}
              whileHover={{ x: 4 }}
            >
              →
            </motion.span>
          </div>
        </div>
      </div>
    </Link>
  );
}
