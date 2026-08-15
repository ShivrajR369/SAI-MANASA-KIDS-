"use client";

import { useState } from "react";
import Image from "next/image";
import { getCategoryBySlug, getProductsByCategory } from "@/lib/data";
import { ProductCard } from "@/components/ProductCard";
import { AnimatedSection } from "@/components/AnimatedSection";
import { notFound } from "next/navigation";

interface CategoryPageProps {
  categorySlug: string;
}

export function CategoryPage({ categorySlug }: CategoryPageProps) {
  const category = getCategoryBySlug(categorySlug);
  if (!category) notFound();

  const allProducts = getProductsByCategory(categorySlug);
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredProducts =
    activeFilter === "All"
      ? allProducts
      : allProducts.filter((p) => p.subcollection === activeFilter);

  return (
    <>
      {/* ─── Hero Banner ───────────────────────────────────────────── */}
      <section className="relative h-[50vh] min-h-[400px] flex items-end mt-16 lg:mt-20">
        <Image
          src={category.heroImage}
          alt={`${category.name} Collection`}
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 via-charcoal/20 to-transparent" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 pb-12 lg:pb-16 w-full">
          <AnimatedSection>
            <p className="font-sans text-xs font-light tracking-[0.4em] uppercase text-cream/60 mb-3">
              Collection
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-cream">
              {category.name}
            </h1>
            <p className="font-sans text-sm font-light text-cream/70 mt-3 max-w-lg">
              {category.description}
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* ─── Filters + Grid ────────────────────────────────────────── */}
      <section className="py-12 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          {/* Sub-collection filters */}
          <AnimatedSection>
            <div className="flex items-center gap-2 overflow-x-auto hide-scrollbar pb-8 border-b border-border mb-10">
              <button
                onClick={() => setActiveFilter("All")}
                className={`
                  flex-shrink-0 font-sans text-sm font-light tracking-wide px-5 py-2.5
                  transition-all duration-300
                  ${
                    activeFilter === "All"
                      ? "bg-charcoal text-cream"
                      : "text-charcoal/60 hover:text-charcoal border border-border hover:border-charcoal/30"
                  }
                `}
              >
                All
              </button>
              {category.subcollections.map((sub) => (
                <button
                  key={sub}
                  onClick={() => setActiveFilter(sub)}
                  className={`
                    flex-shrink-0 font-sans text-sm font-light tracking-wide px-5 py-2.5
                    transition-all duration-300
                    ${
                      activeFilter === sub
                        ? "bg-charcoal text-cream"
                        : "text-charcoal/60 hover:text-charcoal border border-border hover:border-charcoal/30"
                    }
                  `}
                >
                  {sub}
                </button>
              ))}
            </div>
          </AnimatedSection>

          {/* Product grid */}
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12">
              {filteredProducts.map((product, i) => (
                <AnimatedSection key={product.id} delay={i * 0.05}>
                  <ProductCard product={product} />
                </AnimatedSection>
              ))}
            </div>
          ) : (
            <div className="py-20 text-center">
              <p className="font-serif text-2xl text-charcoal/40">
                Coming soon
              </p>
              <p className="font-sans text-sm font-light text-muted mt-2">
                New pieces in this collection are on their way.
              </p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
