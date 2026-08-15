import productsData from "../../data/products.json";

// ─── Type Definitions ────────────────────────────────────────────────

export interface ColorSwatch {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: string;
  subcollection: string;
  fabric: string;
  description: string;
  sizes: string[];
  colors: ColorSwatch[];
  images: string[];
  featured: boolean;
  new: boolean;
  tags: string[];
}

export interface Category {
  slug: string;
  name: string;
  description: string;
  heroImage: string;
  tileImage: string;
  subcollections: string[];
}

export interface LookbookEntry {
  id: string;
  title: string;
  season: string;
  description: string;
  images: string[];
  productSlugs: string[];
}

export interface StoreHours {
  weekdays: string;
  weekends: string;
}

export interface Store {
  id: string;
  name: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  phone: string;
  hours: StoreHours;
  mapEmbedUrl: string;
}

export interface Brand {
  name: string;
  tagline: string;
  description: string;
  whatsappNumber: string;
  socialLinks: {
    instagram: string;
    facebook: string;
  };
}

// ─── Data Access Helpers ─────────────────────────────────────────────
// These functions abstract the data source. When migrating to a CMS,
// replace the JSON import with API calls — the rest of the app stays the same.

const data = productsData as {
  brand: Brand;
  categories: Category[];
  products: Product[];
  lookbook: LookbookEntry[];
  stores: Store[];
};

export function getBrand(): Brand {
  return data.brand;
}

export function getCategories(): Category[] {
  return data.categories;
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return data.categories.find((c) => c.slug === slug);
}

export function getProducts(): Product[] {
  return data.products;
}

export function getProductBySlug(slug: string): Product | undefined {
  return data.products.find((p) => p.slug === slug);
}

export function getProductsByCategory(categorySlug: string): Product[] {
  return data.products.filter((p) => p.category === categorySlug);
}

export function getProductsBySubcollection(
  categorySlug: string,
  subcollection: string
): Product[] {
  return data.products.filter(
    (p) => p.category === categorySlug && p.subcollection === subcollection
  );
}

export function getFeaturedProducts(): Product[] {
  return data.products.filter((p) => p.featured);
}

export function getNewArrivals(): Product[] {
  return data.products.filter((p) => p.new);
}

export function getRelatedProducts(
  currentSlug: string,
  limit: number = 4
): Product[] {
  const current = getProductBySlug(currentSlug);
  if (!current) return [];

  return data.products
    .filter(
      (p) => p.slug !== currentSlug && p.category === current.category
    )
    .slice(0, limit);
}

export function getLookbookEntries(): LookbookEntry[] {
  return data.lookbook;
}

export function getStores(): Store[] {
  return data.stores;
}

export function getWhatsAppLink(productName: string): string {
  const phone = data.brand.whatsappNumber.replace(/[^0-9]/g, "");
  const message = encodeURIComponent(
    `Hi, I'm interested in "${productName}" from SAI MANASA KIDS. Could you share availability and pricing details?`
  );
  return `https://wa.me/${phone}?text=${message}`;
}
