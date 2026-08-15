import Link from "next/link";
import { getBrand } from "@/lib/data";

export function Footer() {
  const brand = getBrand();

  return (
    <footer className="bg-charcoal text-cream/80">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16 lg:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <h3 className="font-serif text-2xl text-cream mb-4">
              SAI MANASA
              <span className="block text-sm font-sans font-light tracking-[0.3em] text-cream/50 mt-1">
                KIDS
              </span>
            </h3>
            <p className="font-sans text-sm font-light leading-relaxed text-cream/60 max-w-xs">
              {brand.tagline}
            </p>
          </div>

          {/* Collections */}
          <div>
            <h4 className="font-sans text-xs font-medium tracking-[0.2em] uppercase text-cream/40 mb-6">
              Collections
            </h4>
            <ul className="space-y-3">
              {[
                { href: "/kids", label: "Kids" },
                { href: "/ladies", label: "Ladies" },
                { href: "/gents", label: "Gents" },
                { href: "/lookbook", label: "Lookbook" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-sans text-sm font-light text-cream/60 hover:text-cream transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Visit */}
          <div>
            <h4 className="font-sans text-xs font-medium tracking-[0.2em] uppercase text-cream/40 mb-6">
              Visit Us
            </h4>
            <ul className="space-y-3">
              <li>
                <p className="font-sans text-sm font-light text-cream/60 leading-relaxed">
                  D.NO-3/717, Nagari Street
                  <br />
                  Srikalahasti, Andhra Pradesh 517644
                </p>
              </li>
              <li>
                <p className="font-sans text-sm font-light text-cream/60 leading-relaxed">
                  Phone: +91 8333019526
                  <br />
                  Alt: +91 8008609435
                </p>
              </li>
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h4 className="font-sans text-xs font-medium tracking-[0.2em] uppercase text-cream/40 mb-6">
              Connect
            </h4>
            <ul className="space-y-3">
              <li>
                <a
                  href={brand.socialLinks.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-sans text-sm font-light text-cream/60 hover:text-cream transition-colors duration-300"
                >
                  Instagram
                </a>
              </li>
              <li>
                <a
                  href={brand.socialLinks.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-sans text-sm font-light text-cream/60 hover:text-cream transition-colors duration-300"
                >
                  Facebook
                </a>
              </li>
              <li>
                <Link
                  href="/visit-us"
                  className="font-sans text-sm font-light text-cream/60 hover:text-cream transition-colors duration-300"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-cream/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-sans text-xs font-light text-cream/30">
            © {new Date().getFullYear()} SAI MANASA KIDS. All rights reserved.
          </p>
          <p className="font-sans text-xs font-light text-cream/30">
            Crafted with care in India
          </p>
        </div>
      </div>
    </footer>
  );
}
