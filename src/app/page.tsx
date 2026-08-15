import Image from "next/image";
import Link from "next/link";
import { getCategories, getNewArrivals, getFeaturedProducts } from "@/lib/data";
import { CategoryTile } from "@/components/CategoryTile";
import { ProductCard } from "@/components/ProductCard";
import { AnimatedSection } from "@/components/AnimatedSection";

export default function HomePage() {
  const categories = getCategories();
  const newArrivals = getNewArrivals();
  const featured = getFeaturedProducts();

  return (
    <>
      {/* ─── Hero Section ──────────────────────────────────────────── */}
      <section className="relative h-screen min-h-[600px] flex items-end">
        <Image
          src="/images/hero/hero-main.png"
          alt="SAI MANASA KIDS — Fashion editorial"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 via-charcoal/20 to-transparent" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 pb-16 lg:pb-24 w-full">
          <AnimatedSection>
            <p className="font-sans text-xs font-light tracking-[0.4em] uppercase text-cream/70 mb-4">
              Curated Collections
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-7xl text-cream leading-[1.1] max-w-2xl">
              Where Tradition Meets Contemporary Elegance
            </h2>
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <Link
                href="/kids"
                className="inline-flex items-center justify-center bg-cream text-charcoal font-sans text-sm font-light tracking-[0.1em] uppercase px-8 py-4 hover:bg-cream-dark transition-colors duration-300"
              >
                Explore Collections
              </Link>
              <Link
                href="/lookbook"
                className="inline-flex items-center justify-center border border-cream/40 text-cream font-sans text-sm font-light tracking-[0.1em] uppercase px-8 py-4 hover:bg-cream/10 transition-colors duration-300"
              >
                View Lookbook
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ─── Brand Statement ───────────────────────────────────────── */}
      <section className="py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <AnimatedSection>
            <div className="max-w-3xl mx-auto text-center">
              <p className="font-sans text-xs font-light tracking-[0.4em] uppercase text-muted mb-6">
                Our Philosophy
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-charcoal leading-[1.2] mb-6">
                Clothing That Tells a Story
              </h2>
              <p className="font-sans text-base font-light leading-relaxed text-charcoal/70 max-w-xl mx-auto">
                Every piece in our collection is chosen with intention — blending 
                heritage craftsmanship with contemporary sensibility. We believe 
                fashion should feel personal, not mass-produced.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ─── Category Tiles ────────────────────────────────────────── */}
      <section className="pb-20 lg:pb-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <AnimatedSection>
            <div className="flex items-center justify-between mb-10">
              <div>
                <p className="font-sans text-xs font-light tracking-[0.4em] uppercase text-muted mb-2">
                  Shop By
                </p>
                <h2 className="font-serif text-3xl lg:text-4xl text-charcoal">
                  Collections
                </h2>
              </div>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6">
            {categories.map((category, i) => (
              <AnimatedSection key={category.slug} delay={i * 0.1}>
                <CategoryTile category={category} index={i} />
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ─── New Arrivals Strip ────────────────────────────────────── */}
      <section className="py-20 lg:py-32 bg-charcoal">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <AnimatedSection>
            <div className="flex items-end justify-between mb-10">
              <div>
                <p className="font-sans text-xs font-light tracking-[0.4em] uppercase text-cream/40 mb-2">
                  Just In
                </p>
                <h2 className="font-serif text-3xl lg:text-4xl text-cream">
                  New Arrivals
                </h2>
              </div>
              <Link
                href="/kids"
                className="hidden sm:inline-flex font-sans text-xs font-light tracking-[0.15em] uppercase text-cream/60 hover:text-cream transition-colors duration-300 border-b border-cream/20 hover:border-cream/60 pb-1"
              >
                View all
              </Link>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {newArrivals.slice(0, 4).map((product, i) => (
              <AnimatedSection key={product.id} delay={i * 0.1}>
                <div className="[&_h3]:text-cream [&_p]:text-cream/50 [&_.group:hover_h3]:text-cream/80">
                  <ProductCard product={product} />
                </div>
              </AnimatedSection>
            ))}
          </div>

          <div className="mt-10 text-center sm:hidden">
            <Link
              href="/kids"
              className="font-sans text-xs font-light tracking-[0.15em] uppercase text-cream/60 hover:text-cream transition-colors duration-300 border-b border-cream/20 pb-1"
            >
              View all new arrivals
            </Link>
          </div>
        </div>
      </section>

      {/* ─── Featured Looks Strip ──────────────────────────────────── */}
      <section className="py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <AnimatedSection>
            <div className="flex items-end justify-between mb-10">
              <div>
                <p className="font-sans text-xs font-light tracking-[0.4em] uppercase text-muted mb-2">
                  Editor&apos;s Pick
                </p>
                <h2 className="font-serif text-3xl lg:text-4xl text-charcoal">
                  Featured Looks
                </h2>
              </div>
              <Link
                href="/lookbook"
                className="hidden sm:inline-flex font-sans text-xs font-light tracking-[0.15em] uppercase text-muted hover:text-charcoal transition-colors duration-300 border-b border-border hover:border-charcoal pb-1"
              >
                View lookbook
              </Link>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featured.slice(0, 4).map((product, i) => (
              <AnimatedSection key={product.id} delay={i * 0.1}>
                <ProductCard product={product} />
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Store CTA Banner ──────────────────────────────────────── */}
      <section className="py-20 lg:py-32 border-t border-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <AnimatedSection>
            <div className="text-center max-w-2xl mx-auto">
              <p className="font-sans text-xs font-light tracking-[0.4em] uppercase text-muted mb-4">
                Experience In Person
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-charcoal mb-6">
                Visit Our Stores
              </h2>
              <p className="font-sans text-base font-light leading-relaxed text-charcoal/60 mb-10">
                Nothing compares to feeling the fabric, seeing the drape, and 
                discovering your perfect fit in person. Our style consultants 
                are here to help.
              </p>
              <Link
                href="/visit-us"
                className="inline-flex items-center justify-center border border-charcoal text-charcoal font-sans text-sm font-light tracking-[0.1em] uppercase px-8 py-4 hover:bg-charcoal hover:text-cream transition-all duration-300"
              >
                Find a Store
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
