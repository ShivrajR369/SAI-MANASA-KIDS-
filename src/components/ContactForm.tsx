"use client";

export function ContactForm() {
  return (
    <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
      <div>
        <label
          htmlFor="contact-name"
          className="block font-sans text-xs font-medium tracking-[0.15em] uppercase text-cream/50 mb-2"
        >
          Name
        </label>
        <input
          id="contact-name"
          type="text"
          placeholder="Your full name"
          className="w-full bg-transparent border border-cream/20 text-cream font-sans text-sm font-light px-5 py-3.5 placeholder:text-cream/25 focus:border-cream/50 focus:outline-none transition-colors duration-300"
        />
      </div>

      <div>
        <label
          htmlFor="contact-phone"
          className="block font-sans text-xs font-medium tracking-[0.15em] uppercase text-cream/50 mb-2"
        >
          Phone
        </label>
        <input
          id="contact-phone"
          type="tel"
          placeholder="+91 XXXXX XXXXX"
          className="w-full bg-transparent border border-cream/20 text-cream font-sans text-sm font-light px-5 py-3.5 placeholder:text-cream/25 focus:border-cream/50 focus:outline-none transition-colors duration-300"
        />
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block font-sans text-xs font-medium tracking-[0.15em] uppercase text-cream/50 mb-2"
        >
          Message
        </label>
        <textarea
          id="contact-message"
          rows={5}
          placeholder="Tell us how we can help..."
          className="w-full bg-transparent border border-cream/20 text-cream font-sans text-sm font-light px-5 py-3.5 placeholder:text-cream/25 focus:border-cream/50 focus:outline-none transition-colors duration-300 resize-none"
        />
      </div>

      <button
        type="submit"
        className="w-full bg-cream text-charcoal font-sans text-sm font-light tracking-[0.1em] uppercase px-8 py-4 hover:bg-cream-dark transition-colors duration-300"
      >
        Send Message
      </button>
    </form>
  );
}
