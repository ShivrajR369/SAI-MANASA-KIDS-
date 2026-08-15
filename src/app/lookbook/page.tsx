import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getLookbookEntries, getProductBySlug } from "@/lib/data";
import { AnimatedSection } from "@/components/AnimatedSection";

export const metadata: Metadata = {
  title: "Lookbook — SAI MANASA KIDS",
  description:
    "Editorial outfit stories and styled collections. Discover curated looks from SAI MANASA KIDS.",
};

export default function LookbookPage() {
  const entries = getLookbookEntries();

  return (
    <div className="mt-16 lg:mt-20">
      {/* ─── Page Header ─────────────────────────────────────────── */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <AnimatedSection>
            <div className="max-w-2xl">
              <p className="font-sans text-xs font-light tracking-[0.4em] uppercase text-muted mb-4">
                Editorial
              </p>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-charcoal leading-[1.1]">
                Lookbook
              </h1>
              <p className="font-sans text-base font-light leading-relaxed text-charcoal/60 mt-6 max-w-lg">
                Styled outfit stories — because great clothing deserves to be 
                seen in context. Each edit is a mood, a moment, a feeling.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ─── Lookbook Entries ────────────────────────────────────── */}
      {entries.map((entry, entryIndex) => (
        <section
          key={entry.id}
          className={`py-16 lg:py-24 ${
            entryIndex % 2 === 1 ? "bg-charcoal" : ""
          }`}
        >
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            {/* Entry header */}
            <AnimatedSection>
              <div
                className={`max-w-xl mb-12 ${
                  entryIndex % 2 === 1 ? "text-cream" : ""
                }`}
              >
                <p
                  className={`font-sans text-xs font-light tracking-[0.4em] uppercase mb-3 ${
                    entryIndex % 2 === 1 ? "text-cream/40" : "text-muted"
                  }`}
                >
                  {entry.season}
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl leading-[1.1] mb-4">
                  {entry.title}
                </h2>
                <p
                  className={`font-sans text-sm font-light leading-relaxed ${
                    entryIndex % 2 === 1 ? "text-cream/60" : "text-charcoal/60"
                  }`}
                >
                  {entry.description}
                </p>
              </div>
            </AnimatedSection>

            {/* Editorial image grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
              {/* Large image */}
              {entry.images[0] && (
                <AnimatedSection className="lg:col-span-7">
                  <div className="relative aspect-[4/5] overflow-hidden">
                    <Image
                      src={entry.images[0]}
                      alt={`${entry.title} — Look 1`}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 58vw"
                    />
                  </div>
                </AnimatedSection>
              )}

              {/* Stacked smaller images */}
              <div className="lg:col-span-5 space-y-4 lg:space-y-6">
                {entry.images[1] && (
                  <AnimatedSection delay={0.15}>
                    <div className="relative aspect-[3/2] overflow-hidden">
                      <Image
                        src={entry.images[1]}
                        alt={`${entry.title} — Look 2`}
                        fill
                        className="object-cover"
                        sizes="(max-width: 1024px) 100vw, 42vw"
                      />
                    </div>
                  </AnimatedSection>
                )}
                {entry.images[2] && (
                  <AnimatedSection delay={0.25}>
                    <div className="relative aspect-[3/2] overflow-hidden">
                      <Image
                        src={entry.images[2]}
                        alt={`${entry.title} — Look 3`}
                        fill
                        className="object-cover"
                        sizes="(max-width: 1024px) 100vw, 42vw"
                      />
                    </div>
                  </AnimatedSection>
                )}
              </div>
            </div>

            {/* Featured products from this look */}
            {entry.productSlugs.length > 0 && (
              <AnimatedSection>
                <div className="mt-10 flex flex-wrap gap-6">
                  <span
                    className={`font-sans text-xs font-light tracking-[0.2em] uppercase self-center ${
                      entryIndex % 2 === 1 ? "text-cream/40" : "text-muted"
                    }`}
                  >
                    Shop the look:
                  </span>
                  {entry.productSlugs.map((slug) => {
                    const product = getProductBySlug(slug);
                    if (!product) return null;
                    return (
                      <Link
                        key={slug}
                        href={`/product/${slug}`}
                        className={`font-sans text-sm font-light border-b pb-0.5 transition-colors duration-300 ${
                          entryIndex % 2 === 1
                            ? "text-cream/70 border-cream/20 hover:text-cream hover:border-cream/60"
                            : "text-charcoal/70 border-charcoal/20 hover:text-charcoal hover:border-charcoal"
                        }`}
                      >
                        {product.name}
                      </Link>
                    );
                  })}
                </div>
              </AnimatedSection>
            )}
          </div>
        </section>
      ))}
    </div>
  );
}
