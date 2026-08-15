import type { Metadata } from "next";
import { getStores } from "@/lib/data";
import { AnimatedSection } from "@/components/AnimatedSection";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Visit Us — SAI MANASA KIDS",
  description:
    "Find our store in Srikalahasti, Tirupati District. Visit SAI MANASA KIDS for a personal styling experience.",
};

export default function VisitUsPage() {
  const stores = getStores();

  return (
    <div className="mt-16 lg:mt-20">
      {/* ─── Page Header ─────────────────────────────────────────── */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <AnimatedSection>
            <div className="max-w-2xl">
              <p className="font-sans text-xs font-light tracking-[0.4em] uppercase text-muted mb-4">
                Find Us
              </p>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-charcoal leading-[1.1]">
                Visit Our Stores
              </h1>
              <p className="font-sans text-base font-light leading-relaxed text-charcoal/60 mt-6 max-w-lg">
                Experience our collections in person. Our style consultants are 
                here to help you find the perfect piece for every occasion.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ─── Map Section ─────────────────────────────────────────── */}
      <section className="px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection>
            <div className="relative w-full h-[300px] lg:h-[450px] border border-border overflow-hidden">
              <iframe
                src="https://maps.google.com/maps?q=SAI+MANASA+KIDS,+Nagari+Street,+Srikalahasti&t=&z=18&ie=UTF8&iwloc=B&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="SAI MANASA KIDS Store Location — Srikalahasti"
              />
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ─── Store Cards ─────────────────────────────────────────── */}
      <section className="py-16 lg:py-24">
        <div className="max-w-3xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 gap-8 lg:gap-12">
            {stores.map((store, i) => (
              <AnimatedSection key={store.id} delay={i * 0.1}>
                <div className="border border-border p-8 lg:p-10 space-y-6">
                  <h3 className="font-serif text-2xl text-charcoal">
                    {store.name}
                  </h3>

                  <div className="space-y-4">
                    <div>
                      <h4 className="font-sans text-xs font-medium tracking-[0.2em] uppercase text-muted mb-2">
                        Address
                      </h4>
                      <p className="font-sans text-sm font-light text-charcoal leading-relaxed">
                        {store.address}
                        <br />
                        {store.city}, {store.state} {store.pincode}
                      </p>
                    </div>

                    <div>
                      <h4 className="font-sans text-xs font-medium tracking-[0.2em] uppercase text-muted mb-2">
                        Hours
                      </h4>
                      <p className="font-sans text-sm font-light text-charcoal">
                        Mon–Fri: {store.hours.weekdays}
                      </p>
                      <p className="font-sans text-sm font-light text-charcoal">
                        Sat–Sun: {store.hours.weekends}
                      </p>
                    </div>

                    <div>
                      <h4 className="font-sans text-xs font-medium tracking-[0.2em] uppercase text-muted mb-2">
                        Phone
                      </h4>
                      <a
                        href={`tel:${store.phone}`}
                        className="font-sans text-sm font-light text-accent hover:text-charcoal transition-colors duration-300"
                      >
                        {store.phone}
                      </a>
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Contact Form ────────────────────────────────────────── */}
      <section className="py-16 lg:py-24 bg-charcoal">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="max-w-xl mx-auto">
            <AnimatedSection>
              <div className="text-center mb-10">
                <p className="font-sans text-xs font-light tracking-[0.4em] uppercase text-cream/40 mb-4">
                  Get in Touch
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl text-cream">
                  Send Us a Message
                </h2>
                <p className="font-sans text-sm font-light text-cream/50 mt-4">
                  Have a question or want to schedule a private styling 
                  session? We&apos;d love to hear from you.
                </p>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.15}>
              <ContactForm />
            </AnimatedSection>
          </div>
        </div>
      </section>
    </div>
  );
}
