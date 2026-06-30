"use client";

import Link from "next/link";
import FadeIn from "@/components/ui/FadeIn";

const destinations = [
  {
    name: "Dubai",
    country: "United Arab Emirates",
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&q=80",
    href: "/destinations/dubai",
    tag: "Luxury",
  },
  {
    name: "Singapore",
    country: "Southeast Asia",
    image: "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=800&q=80",
    href: "/destinations/singapore",
    tag: "Family",
  },
  {
    name: "Bali",
    country: "Indonesia",
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&q=80",
    href: "/destinations/bali",
    tag: "Honeymoon",
  },
  {
    name: "Europe",
    country: "Multi-Country",
    image: "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=800&q=80",
    href: "/destinations/europe",
    tag: "Culture",
  },
  {
    name: "Japan",
    country: "East Asia",
    image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800&q=80",
    href: "/destinations/japan",
    tag: "Trending",
  },
  {
    name: "Thailand",
    country: "Southeast Asia",
    image: "https://images.unsplash.com/photo-1528181304800-259b08848526?w=800&q=80",
    href: "/destinations/thailand",
    tag: "Adventure",
  },
  {
    name: "Malaysia",
    country: "Southeast Asia",
    image: "https://images.unsplash.com/photo-1596422846543-75c6fc197f07?w=800&q=80",
    href: "/destinations/malaysia",
    tag: "City Break",
  },
  {
    name: "Kashmir",
    country: "India",
    image: "https://images.unsplash.com/photo-1587474260584-136574528ed5?w=800&q=80",
    href: "/destinations/kashmir",
    tag: "Domestic",
  },
  {
    name: "Kerala",
    country: "India",
    image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=800&q=80",
    href: "/destinations/kerala",
    tag: "Nature",
  },
  {
    name: "Goa",
    country: "India",
    image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800&q=80",
    href: "/destinations/goa",
    tag: "Beach",
  },
];

export default function DestinationsContent() {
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
            <span className="section-label" style={{ color: "var(--color-gold-400)", justifyContent: "center" }}>Discover the World</span>
            <h1 style={{ color: "#ffffff", fontSize: "clamp(2rem, 5vw, 3.5rem)", maxWidth: "800px", margin: "0 auto" }}>
              Explore Our Destinations
            </h1>
            <hr className="divider-gold" style={{ margin: "var(--spacing-4) auto var(--spacing-6)" }} />
            <p style={{ color: "rgba(255,255,255,0.7)", fontSize: "var(--font-size-lg)", maxWidth: "600px", margin: "0 auto" }}>
              From pristine beaches to vibrant cities, we curate extraordinary travel experiences across the globe.
            </p>
          </FadeIn>
        </div>
      </section>

      <section className="section-padding" style={{ backgroundColor: "#ffffff" }}>
        <div className="container-welkin">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {destinations.map((dest, i) => (
              <FadeIn key={dest.name} delay={i * 0.05}>
                <Link
                  href={dest.href}
                  className="block relative overflow-hidden group"
                  style={{
                    borderRadius: "var(--radius-lg)",
                    aspectRatio: "4/5",
                  }}
                >
                  <img
                    src={dest.image}
                    alt={`${dest.name} travel destination`}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      transition: "transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)",
                    }}
                    className="group-hover:scale-105"
                    loading="lazy"
                  />
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      background: "linear-gradient(to top, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0) 60%)",
                    }}
                  />
                  <span
                    style={{
                      position: "absolute",
                      top: "var(--spacing-4)",
                      left: "var(--spacing-4)",
                      padding: "var(--spacing-1) var(--spacing-3)",
                      backgroundColor: "rgba(255,255,255,0.2)",
                      backdropFilter: "blur(4px)",
                      color: "#ffffff",
                      fontFamily: "var(--font-sans)",
                      fontSize: "var(--font-size-xs)",
                      fontWeight: 600,
                      borderRadius: "var(--radius-sm)",
                      letterSpacing: "0.03em",
                    }}
                  >
                    {dest.tag}
                  </span>
                  <div
                    style={{
                      position: "absolute",
                      bottom: 0,
                      left: 0,
                      right: 0,
                      padding: "var(--spacing-6)",
                    }}
                  >
                    <h3
                      style={{
                        fontFamily: "var(--font-serif)",
                        fontSize: "var(--font-size-2xl)",
                        fontWeight: 600,
                        color: "#ffffff",
                        marginBottom: "var(--spacing-1)",
                      }}
                    >
                      {dest.name}
                    </h3>
                    <p
                      style={{
                        fontFamily: "var(--font-sans)",
                        fontSize: "var(--font-size-sm)",
                        color: "rgba(255,255,255,0.7)",
                      }}
                    >
                      {dest.country}
                    </p>
                  </div>
                </Link>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
