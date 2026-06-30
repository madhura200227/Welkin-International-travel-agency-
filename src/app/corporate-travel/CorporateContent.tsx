"use client";

import Link from "next/link";
import FadeIn from "@/components/ui/FadeIn";

const services = [
  {
    title: "Flight Management",
    description: "24/7 assistance with domestic and international flight bookings, rescheduling, and cancellations. We secure corporate fares and optimize routes for cost-efficiency.",
  },
  {
    title: "Hotel Reservations",
    description: "Access to a global network of partner hotels with exclusive corporate rates. We ensure your employees stay in safe, comfortable, and business-friendly accommodations.",
  },
  {
    title: "MICE Travel",
    description: "End-to-end management for Meetings, Incentives, Conferences, and Exhibitions. From venue sourcing to logistics and group travel coordination.",
  },
  {
    title: "Visa & Documentation",
    description: "Dedicated corporate visa desk to ensure your executives have their business visas, work permits, and travel insurance sorted well in advance.",
  },
  {
    title: "Dedicated Account Manager",
    description: "A single point of contact for your company to handle all inquiries, emergencies, and customized reporting for expense management.",
  },
  {
    title: "Ground Transportation",
    description: "Reliable airport transfers, car rentals, and chauffeur services seamlessly integrated into the business travel itinerary.",
  }
];

export default function CorporateContent() {
  return (
    <main>
      {/* ═══════════════ PAGE HEADER ═══════════════ */}
      <section
        style={{
          position: "relative",
          paddingTop: "var(--spacing-32)",
          paddingBottom: "var(--spacing-20)",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: "url('https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=1920&q=80')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div style={{ position: "absolute", inset: 0, backgroundColor: "rgba(13, 21, 34, 0.82)" }} />
        <div className="container-welkin" style={{ position: "relative", zIndex: 10 }}>
          <FadeIn>
            <span className="section-label" style={{ color: "var(--color-gold-400)" }}>Corporate Travel</span>
            <h1 style={{ color: "#ffffff", fontSize: "clamp(2rem, 5vw, 3.5rem)", maxWidth: "800px" }}>
              Streamlined Travel Solutions for Your Business
            </h1>
            <hr className="divider-gold" />
            <p style={{ color: "rgba(255,255,255,0.7)", fontSize: "var(--font-size-lg)", maxWidth: "600px", marginBottom: "var(--spacing-8)" }}>
              We simplify corporate travel management, ensuring your team travels safely, comfortably, and cost-effectively, allowing you to focus on your core business.
            </p>
            <Link
              href="/contact"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "var(--spacing-2)",
                padding: "var(--spacing-4) var(--spacing-8)",
                backgroundColor: "var(--color-gold-500)",
                color: "#ffffff",
                fontFamily: "var(--font-sans)",
                fontWeight: 600,
                fontSize: "var(--font-size-base)",
                borderRadius: "var(--radius-md)",
                transition: "background-color 0.2s ease",
              }}
              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = "var(--color-gold-600)"}
              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = "var(--color-gold-500)"}
            >
              Set Up Corporate Account
            </Link>
          </FadeIn>
        </div>
      </section>

      {/* ═══════════════ SERVICES GRID ═══════════════ */}
      <section className="section-padding" style={{ backgroundColor: "#ffffff" }}>
        <div className="container-welkin">
          <FadeIn>
            <div style={{ textAlign: "center", maxWidth: "600px", margin: "0 auto var(--spacing-16)" }}>
              <span className="section-label">Our Capabilities</span>
              <h2>Comprehensive Management</h2>
              <hr className="divider-gold" style={{ margin: "var(--spacing-4) auto var(--spacing-6)" }} />
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, i) => (
              <FadeIn key={i} delay={i * 0.05}>
                <div
                  style={{
                    padding: "var(--spacing-8)",
                    border: "1px solid var(--color-medium-grey)",
                    borderRadius: "var(--radius-lg)",
                    height: "100%",
                    transition: "box-shadow 0.3s ease",
                    backgroundColor: "var(--color-soft-grey)",
                  }}
                  className="hover:shadow-md hover:border-navy-200"
                >
                  <div
                    style={{
                      width: "48px",
                      height: "48px",
                      borderRadius: "var(--radius-md)",
                      backgroundColor: "var(--color-navy-800)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      marginBottom: "var(--spacing-5)",
                    }}
                  >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--color-gold-400)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </div>
                  <h3 style={{ fontFamily: "var(--font-sans)", fontSize: "var(--font-size-lg)", fontWeight: 600, color: "var(--color-navy-800)", marginBottom: "var(--spacing-3)" }}>
                    {service.title}
                  </h3>
                  <p style={{ fontSize: "var(--font-size-sm)", color: "var(--color-body-grey)", lineHeight: 1.6 }}>
                    {service.description}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════ WHY CHOOSE US ═══════════════ */}
      <section className="section-padding" style={{ backgroundColor: "var(--color-navy-900)" }}>
        <div className="container-welkin">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <FadeIn direction="right">
              <div>
                <span className="section-label" style={{ color: "var(--color-gold-400)" }}>The Welkin Advantage</span>
                <h2 style={{ color: "#ffffff", marginBottom: "var(--spacing-4)" }}>Why Partner With Us?</h2>
                <hr className="divider-gold" />
                <p style={{ color: "rgba(255,255,255,0.7)", fontSize: "var(--font-size-base)", marginBottom: "var(--spacing-8)", maxWidth: "560px" }}>
                  Corporate travel requires precision, reliability, and round-the-clock availability. Our corporate travel desk is designed to act as an extension of your company.
                </p>

                <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "var(--spacing-4)" }}>
                  {[
                    "Significant cost savings through negotiated corporate fares.",
                    "Detailed MIS reports for transparent expense tracking.",
                    "24/7 dedicated emergency support for travelling employees.",
                    "Strict adherence to your company's travel policies.",
                  ].map((point, i) => (
                    <li key={i} style={{ display: "flex", alignItems: "flex-start", gap: "var(--spacing-3)", color: "rgba(255,255,255,0.9)", fontSize: "var(--font-size-sm)" }}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--color-gold-400)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, marginTop: "2px" }}>
                        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                        <polyline points="22 4 12 14.01 9 11.01" />
                      </svg>
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>

            <FadeIn direction="left">
              <div style={{ position: "relative", borderRadius: "var(--radius-lg)", overflow: "hidden", aspectRatio: "4/3" }}>
                <img
                  src="https://images.unsplash.com/photo-1556761175-5973dc0f32b7?w=800&q=80"
                  alt="Corporate meeting"
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  loading="lazy"
                />
              </div>
            </FadeIn>
          </div>
        </div>
      </section>
    </main>
  );
}
