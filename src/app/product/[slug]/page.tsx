import type { Metadata } from "next";
import Link from "next/link";
import {
  getProducts,
  getProductBySlug,
  getRelatedProducts,
} from "@/lib/data";
import { ImageGallery } from "@/components/ImageGallery";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { ProductCard } from "@/components/ProductCard";
import { AnimatedSection } from "@/components/AnimatedSection";
import { notFound } from "next/navigation";

// Generate static paths for all products
export function generateStaticParams() {
  const products = getProducts();
  return products.map((p) => ({ slug: p.slug }));
}

// Dynamic metadata
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Product Not Found" };

  return {
    title: `${product.name} — SAI MANASA KIDS`,
    description: product.description,
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const relatedProducts = getRelatedProducts(slug, 4);

  return (
    <div className="mt-16 lg:mt-20">
      {/* ─── Breadcrumb ──────────────────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-6">
        <nav className="font-sans text-xs font-light tracking-wide text-muted">
          <Link href="/" className="hover:text-charcoal transition-colors">
            Home
          </Link>
          <span className="mx-2">/</span>
          <Link
            href={`/${product.category}`}
            className="hover:text-charcoal transition-colors capitalize"
          >
            {product.category}
          </Link>
          <span className="mx-2">/</span>
          <span className="text-charcoal">{product.name}</span>
        </nav>
      </div>

      {/* ─── Product Main ────────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 pb-16 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
          {/* Left: Image Gallery */}
          <AnimatedSection>
            <ImageGallery
              images={product.images}
              productName={product.name}
            />
          </AnimatedSection>

          {/* Right: Product Info */}
          <AnimatedSection delay={0.2}>
            <div className="lg:sticky lg:top-28 space-y-8">
              {/* Category & subcollection */}
              <div>
                <p className="font-sans text-xs font-light tracking-[0.3em] uppercase text-muted mb-3">
                  {product.category} · {product.subcollection}
                </p>
                <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-charcoal leading-[1.15]">
                  {product.name}
                </h1>
              </div>

              {/* Description */}
              <p className="font-sans text-base font-light leading-relaxed text-charcoal/70">
                {product.description}
              </p>

              {/* Fabric */}
              <div>
                <h3 className="font-sans text-xs font-medium tracking-[0.2em] uppercase text-muted mb-2">
                  Fabric & Material
                </h3>
                <p className="font-sans text-sm font-light text-charcoal">
                  {product.fabric}
                </p>
              </div>

              {/* Sizes */}
              <div>
                <h3 className="font-sans text-xs font-medium tracking-[0.2em] uppercase text-muted mb-3">
                  Available Sizes
                </h3>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => (
                    <span
                      key={size}
                      className="font-sans text-sm font-light text-charcoal border border-border px-4 py-2"
                    >
                      {size}
                    </span>
                  ))}
                </div>
              </div>

              {/* Colors */}
              <div>
                <h3 className="font-sans text-xs font-medium tracking-[0.2em] uppercase text-muted mb-3">
                  Available Colors
                </h3>
                <div className="flex flex-wrap gap-3">
                  {product.colors.map((color) => (
                    <div key={color.hex} className="flex items-center gap-2">
                      <span
                        className="w-6 h-6 border border-border/50"
                        style={{ backgroundColor: color.hex }}
                        title={color.name}
                      />
                      <span className="font-sans text-xs font-light text-charcoal/70">
                        {color.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Divider */}
              <div className="border-t border-border" />

              {/* CTAs */}
              <div className="space-y-3">
                <WhatsAppButton
                  productName={product.name}
                  variant="primary"
                  className="w-full"
                />
                <Link
                  href="/visit-us"
                  className="flex items-center justify-center gap-2 w-full border border-charcoal text-charcoal font-sans text-sm font-light tracking-[0.1em] uppercase px-8 py-4 hover:bg-charcoal hover:text-cream transition-all duration-300"
                >
                  Check Availability in Store
                </Link>
              </div>

              {/* Care note */}
              <p className="font-sans text-[11px] font-light text-muted leading-relaxed">
                Enquire via WhatsApp for pricing, custom sizing, and delivery 
                options. Our team typically responds within 2 hours during 
                business hours.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ─── You May Also Like ───────────────────────────────────── */}
      {relatedProducts.length > 0 && (
        <section className="border-t border-border py-16 lg:py-24">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <AnimatedSection>
              <div className="mb-10">
                <p className="font-sans text-xs font-light tracking-[0.4em] uppercase text-muted mb-2">
                  More from {product.category}
                </p>
                <h2 className="font-serif text-3xl lg:text-4xl text-charcoal">
                  You May Also Like
                </h2>
              </div>
            </AnimatedSection>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((p, i) => (
                <AnimatedSection key={p.id} delay={i * 0.1}>
                  <ProductCard product={p} />
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
