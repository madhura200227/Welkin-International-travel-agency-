"use client";

import Link from "next/link";
import FadeIn from "@/components/ui/FadeIn";

const packages = [
  {
    id: "pkg-1",
    title: "Best of Europe Highlights",
    destination: "Europe",
    duration: "10 Days / 9 Nights",
    price: "From ₹1,85,000",
    image: "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=800&q=80",
    href: "/contact",
    tag: "Best Seller",
    highlights: ["Eiffel Tower Visit", "Swiss Alps Excursion", "Venice Gondola Ride"],
  },
  {
    id: "pkg-2",
    title: "Mesmerizing Maldives",
    destination: "Maldives",
    duration: "5 Days / 4 Nights",
    price: "From ₹95,000",
    image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=800&q=80",
    href: "/contact",
    tag: "Honeymoon",
    highlights: ["Water Villa Stay", "Sunset Cruise", "Snorkeling Tour"],
  },
  {
    id: "pkg-3",
    title: "Fascinating Bali",
    destination: "Indonesia",
    duration: "7 Days / 6 Nights",
    price: "From ₹65,000",
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&q=80",
    href: "/contact",
    tag: "Romantic",
    highlights: ["Ubud Swing", "Uluwatu Sunset", "Nusa Penida Day Trip"],
  },
  {
    id: "pkg-4",
    title: "Dubai Extravaganza",
    destination: "UAE",
    duration: "6 Days / 5 Nights",
    price: "From ₹55,000",
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&q=80",
    href: "/contact",
    tag: "Family",
    highlights: ["Burj Khalifa Level 124", "Desert Safari", "Dhow Cruise Dinner"],
  },
  {
    id: "pkg-5",
    title: "Swiss Alpine Magic",
    destination: "Switzerland",
    duration: "8 Days / 7 Nights",
    price: "From ₹1,65,000",
    image: "https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?w=800&q=80",
    href: "/contact",
    tag: "Luxury",
    highlights: ["Mt. Titlis", "Jungfraujoch", "Glacier Express"],
  },
  {
    id: "pkg-6",
    title: "Magical Kashmir",
    destination: "India",
    duration: "6 Days / 5 Nights",
    price: "From ₹35,000",
    image: "https://images.unsplash.com/photo-1587474260584-136574528ed5?w=800&q=80",
    href: "/contact",
    tag: "Domestic",
    highlights: ["Dal Lake Shikara", "Gulmarg Gondola", "Pahalgam Valley"],
  }
];

export default function PackagesContent() {
  return (
    <main>
      <section
        style={{
          position: "relative",
          paddingTop: "var(--spacing-32)",
          paddingBottom: "var(--spacing-20)",
          backgroundColor: "var(--color-navy-900)",
        }}
      >
        <div className="container-welkin" style={{ position: "relative", zIndex: 10, textAlign: "center" }}>
          <FadeIn>
            <span className="section-label" style={{ color: "var(--color-gold-400)", justifyContent: "center" }}>Curated Experiences</span>
            <h1 style={{ color: "#ffffff", fontSize: "clamp(2rem, 5vw, 3.5rem)", maxWidth: "800px", margin: "0 auto" }}>
              Holiday Packages
            </h1>
            <hr className="divider-gold" style={{ margin: "var(--spacing-4) auto var(--spacing-6)" }} />
            <p style={{ color: "rgba(255,255,255,0.7)", fontSize: "var(--font-size-lg)", maxWidth: "600px", margin: "0 auto" }}>
              Discover our handpicked travel packages designed to offer the perfect blend of leisure, adventure, and luxury.
            </p>
          </FadeIn>
        </div>
      </section>

      <section className="section-padding" style={{ backgroundColor: "#ffffff" }}>
        <div className="container-welkin">
          {/* Filters Placeholder */}
          <FadeIn delay={0.1}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--spacing-4)", marginBottom: "var(--spacing-12)", justifyContent: "center" }}>
              {["All Packages", "International", "Domestic", "Honeymoon", "Family", "Luxury"].map((filter, i) => (
                <button
                  key={i}
                  style={{
                    padding: "var(--spacing-2) var(--spacing-5)",
                    backgroundColor: i === 0 ? "var(--color-navy-800)" : "#ffffff",
                    color: i === 0 ? "#ffffff" : "var(--color-charcoal)",
                    border: `1px solid ${i === 0 ? "var(--color-navy-800)" : "var(--color-medium-grey)"}`,
                    borderRadius: "20px",
                    fontFamily: "var(--font-sans)",
                    fontSize: "var(--font-size-sm)",
                    fontWeight: 500,
                    cursor: "pointer",
                    transition: "all 0.2s ease",
                  }}
                  onMouseEnter={(e) => {
                    if (i !== 0) e.currentTarget.style.borderColor = "var(--color-navy-400)";
                  }}
                  onMouseLeave={(e) => {
                    if (i !== 0) e.currentTarget.style.borderColor = "var(--color-medium-grey)";
                  }}
                >
                  {filter}
                </button>
              ))}
            </div>
          </FadeIn>

          {/* Packages Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {packages.map((pkg, i) => (
              <FadeIn key={pkg.id} delay={i * 0.05}>
                <div
                  style={{
                    borderRadius: "var(--radius-lg)",
                    overflow: "hidden",
                    border: "1px solid var(--color-medium-grey)",
                    backgroundColor: "#ffffff",
                    display: "flex",
                    flexDirection: "column",
                    height: "100%",
                    transition: "transform 0.3s ease, box-shadow 0.3s ease",
                  }}
                  className="hover:shadow-lg hover:-translate-y-1"
                >
                  <div style={{ position: "relative", aspectRatio: "16/10" }}>
                    <img
                      src={pkg.image}
                      alt={pkg.title}
                      style={{ width: "100%", height: "100%", objectFit: "cover" }}
                      loading="lazy"
                    />
                    <span
                      style={{
                        position: "absolute",
                        top: "var(--spacing-4)",
                        left: "var(--spacing-4)",
                        padding: "var(--spacing-1) var(--spacing-3)",
                        backgroundColor: "var(--color-gold-500)",
                        color: "#ffffff",
                        fontFamily: "var(--font-sans)",
                        fontSize: "var(--font-size-xs)",
                        fontWeight: 600,
                        borderRadius: "var(--radius-sm)",
                        letterSpacing: "0.03em",
                      }}
                    >
                      {pkg.tag}
                    </span>
                  </div>
                  
                  <div style={{ padding: "var(--spacing-6)", display: "flex", flexDirection: "column", flex: 1 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "var(--spacing-3)" }}>
                      <div>
                        <p style={{ fontSize: "var(--font-size-xs)", color: "var(--color-body-grey)", textTransform: "uppercase", letterSpacing: "0.05em", fontWeight: 600, marginBottom: "2px" }}>
                          {pkg.destination}
                        </p>
                        <h3 style={{ fontFamily: "var(--font-serif)", fontSize: "var(--font-size-xl)", fontWeight: 600, color: "var(--color-navy-800)", lineHeight: 1.3 }}>
                          {pkg.title}
                        </h3>
                      </div>
                    </div>
                    
                    <div style={{ display: "flex", alignItems: "center", gap: "var(--spacing-2)", fontSize: "var(--font-size-sm)", color: "var(--color-body-grey)", marginBottom: "var(--spacing-5)" }}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="12" r="10" />
                        <polyline points="12 6 12 12 16 14" />
                      </svg>
                      {pkg.duration}
                    </div>

                    <ul style={{ listStyle: "none", padding: 0, margin: "0 0 var(--spacing-6)", display: "flex", flexDirection: "column", gap: "var(--spacing-2)", flex: 1 }}>
                      {pkg.highlights.map((highlight, j) => (
                        <li key={j} style={{ display: "flex", alignItems: "flex-start", gap: "var(--spacing-2)", fontSize: "var(--font-size-sm)", color: "var(--color-charcoal)" }}>
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--color-emerald-500)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginTop: "2px", flexShrink: 0 }}>
                            <polyline points="20 6 9 17 4 12" />
                          </svg>
                          {highlight}
                        </li>
                      ))}
                    </ul>

                    <div style={{ paddingTop: "var(--spacing-4)", borderTop: "1px solid var(--color-medium-grey)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <div>
                        <p style={{ fontSize: "var(--font-size-xs)", color: "var(--color-body-grey)", marginBottom: "-2px" }}>Starting from</p>
                        <p style={{ fontFamily: "var(--font-sans)", fontSize: "var(--font-size-lg)", fontWeight: 700, color: "var(--color-navy-800)" }}>{pkg.price}</p>
                      </div>
                      <Link
                        href={pkg.href}
                        style={{
                          padding: "var(--spacing-2) var(--spacing-4)",
                          backgroundColor: "var(--color-navy-800)",
                          color: "#ffffff",
                          fontFamily: "var(--font-sans)",
                          fontSize: "var(--font-size-sm)",
                          fontWeight: 600,
                          borderRadius: "var(--radius-sm)",
                          transition: "background-color 0.2s ease",
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.backgroundColor = "var(--color-navy-600)"}
                        onMouseLeave={(e) => e.currentTarget.style.backgroundColor = "var(--color-navy-800)"}
                      >
                        Inquire
                      </Link>
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
