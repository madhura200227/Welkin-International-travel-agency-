"use client";

import FadeIn from "@/components/ui/FadeIn";

const coreValues = [
  { title: "Integrity", description: "Transparent pricing and honest advice in every interaction." },
  { title: "Excellence", description: "We strive for perfection in every itinerary and service we deliver." },
  { title: "Customer First", description: "Your comfort and satisfaction are at the heart of everything we do." },
  { title: "Innovation", description: "Embracing technology to deliver smarter, smoother travel experiences." },
  { title: "Reliability", description: "Consistent, dependable service that our clients have trusted for over 15 years." },
  { title: "Global Reach", description: "Deep partnerships with airlines, hotels, and tourism boards worldwide." },
];

const milestones = [
  { year: "2009", event: "Founded in Pune with a vision to make international travel accessible and well-planned." },
  { year: "2012", event: "Expanded visa assistance services to cover 30+ countries." },
  { year: "2015", event: "Launched dedicated corporate travel management division." },
  { year: "2018", event: "Crossed 5,000 happy travellers milestone; introduced luxury holiday packages." },
  { year: "2021", event: "Digitized operations with online booking and AI-powered travel recommendations." },
  { year: "2024", event: "Serving 50+ destinations, trusted by 10,000+ travellers across Maharashtra." },
];

export default function AboutContent() {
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
            backgroundImage: "url('https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=1920&q=80')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div style={{ position: "absolute", inset: 0, backgroundColor: "rgba(13, 21, 34, 0.8)" }} />
        <div className="container-welkin" style={{ position: "relative", zIndex: 10 }}>
          <FadeIn>
            <span className="section-label" style={{ color: "var(--color-gold-400)" }}>About Us</span>
            <h1 style={{ color: "#ffffff", fontSize: "clamp(2rem, 5vw, 3rem)", maxWidth: "640px" }}>
              Pune&apos;s Trusted Travel Consultancy Since 2009
            </h1>
            <hr className="divider-gold" />
            <p style={{ color: "rgba(255,255,255,0.7)", fontSize: "var(--font-size-lg)", maxWidth: "560px" }}>
              We don&apos;t just book tickets. We design experiences that create memories for a lifetime.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* ═══════════════ COMPANY OVERVIEW ═══════════════ */}
      <section className="section-padding" style={{ backgroundColor: "#ffffff" }}>
        <div className="container-welkin">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <FadeIn direction="left">
              <div
                style={{
                  borderRadius: "var(--radius-lg)",
                  overflow: "hidden",
                  aspectRatio: "4/3",
                }}
              >
                <img
                  src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=800&q=80"
                  alt="Welkin International Travels team"
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  loading="lazy"
                />
              </div>
            </FadeIn>

            <FadeIn direction="right">
              <div>
                <span className="section-label">Company Overview</span>
                <h2 style={{ marginBottom: "var(--spacing-4)" }}>Our Story</h2>
                <hr className="divider-gold" />
                <p style={{ marginBottom: "var(--spacing-4)", fontSize: "var(--font-size-base)" }}>
                  Welkin International Travels was established in Pune with a clear mission: to provide reliable, well-planned, and affordable travel services to individuals, families, and businesses.
                </p>
                <p style={{ marginBottom: "var(--spacing-4)", fontSize: "var(--font-size-base)" }}>
                  Over the years, we have grown from a small travel consultancy into one of Pune&apos;s most respected names in international and domestic travel planning, visa assistance, and corporate travel management.
                </p>
                <p style={{ fontSize: "var(--font-size-base)" }}>
                  Our experienced team of travel consultants combines local expertise with global partnerships to deliver personalized journeys that exceed expectations — every single time.
                </p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ═══════════════ MISSION & VISION ═══════════════ */}
      <section className="section-padding" style={{ backgroundColor: "var(--color-soft-grey)" }}>
        <div className="container-welkin">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <FadeIn delay={0}>
              <div
                style={{
                  padding: "var(--spacing-10)",
                  backgroundColor: "#ffffff",
                  borderRadius: "var(--radius-lg)",
                  border: "1px solid var(--color-medium-grey)",
                  height: "100%",
                }}
              >
                <div
                  style={{
                    width: "52px",
                    height: "52px",
                    borderRadius: "var(--radius-lg)",
                    backgroundColor: "var(--color-navy-50)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: "var(--spacing-5)",
                  }}
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--color-navy-600)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10" />
                    <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20M2 12h20" />
                  </svg>
                </div>
                <h3 style={{ marginBottom: "var(--spacing-4)", fontSize: "var(--font-size-2xl)" }}>Our Mission</h3>
                <p style={{ fontSize: "var(--font-size-base)", lineHeight: 1.8 }}>
                  To make international and domestic travel accessible, affordable, and stress-free for every client — through expert consultation, meticulous planning, and unwavering support at every stage of the journey.
                </p>
              </div>
            </FadeIn>

            <FadeIn delay={0.1}>
              <div
                style={{
                  padding: "var(--spacing-10)",
                  backgroundColor: "var(--color-navy-800)",
                  borderRadius: "var(--radius-lg)",
                  height: "100%",
                }}
              >
                <div
                  style={{
                    width: "52px",
                    height: "52px",
                    borderRadius: "var(--radius-lg)",
                    backgroundColor: "rgba(255,255,255,0.1)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: "var(--spacing-5)",
                  }}
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--color-gold-400)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                </div>
                <h3 style={{ color: "#ffffff", marginBottom: "var(--spacing-4)", fontSize: "var(--font-size-2xl)" }}>Our Vision</h3>
                <p style={{ color: "rgba(255,255,255,0.7)", fontSize: "var(--font-size-base)", lineHeight: 1.8 }}>
                  To be recognized as Maharashtra&apos;s leading travel consultancy, known for creating unforgettable travel experiences, pioneering digital travel solutions, and setting the gold standard in customer service for the travel industry.
                </p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ═══════════════ CORE VALUES ═══════════════ */}
      <section className="section-padding" style={{ backgroundColor: "#ffffff" }}>
        <div className="container-welkin">
          <FadeIn>
            <div style={{ textAlign: "center", maxWidth: "560px", margin: "0 auto var(--spacing-12)" }}>
              <span className="section-label">Our Principles</span>
              <h2>Core Values</h2>
              <hr className="divider-gold" style={{ margin: "var(--spacing-4) auto var(--spacing-6)" }} />
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {coreValues.map((val, i) => (
              <FadeIn key={val.title} delay={i * 0.05}>
                <div
                  style={{
                    padding: "var(--spacing-8)",
                    borderLeft: "3px solid var(--color-gold-400)",
                    backgroundColor: "var(--color-soft-grey)",
                    borderRadius: "0 var(--radius-md) var(--radius-md) 0",
                  }}
                >
                  <h4
                    style={{
                      fontFamily: "var(--font-sans)",
                      fontSize: "var(--font-size-base)",
                      fontWeight: 600,
                      color: "var(--color-navy-800)",
                      marginBottom: "var(--spacing-2)",
                    }}
                  >
                    {val.title}
                  </h4>
                  <p style={{ fontSize: "var(--font-size-sm)", lineHeight: 1.7 }}>
                    {val.description}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════ TIMELINE ═══════════════ */}
      <section className="section-padding" style={{ backgroundColor: "var(--color-soft-grey)" }}>
        <div className="container-welkin">
          <FadeIn>
            <div style={{ textAlign: "center", maxWidth: "560px", margin: "0 auto var(--spacing-12)" }}>
              <span className="section-label">Our Journey</span>
              <h2>Milestones</h2>
              <hr className="divider-gold" style={{ margin: "var(--spacing-4) auto var(--spacing-6)" }} />
            </div>
          </FadeIn>

          <div style={{ maxWidth: "720px", margin: "0 auto" }}>
            {milestones.map((m, i) => (
              <FadeIn key={m.year} delay={i * 0.08}>
                <div
                  style={{
                    display: "flex",
                    gap: "var(--spacing-6)",
                    paddingBottom: i < milestones.length - 1 ? "var(--spacing-8)" : 0,
                    position: "relative",
                  }}
                >
                  {/* Timeline line */}
                  {i < milestones.length - 1 && (
                    <div
                      style={{
                        position: "absolute",
                        left: "23px",
                        top: "48px",
                        bottom: 0,
                        width: "1px",
                        backgroundColor: "var(--color-medium-grey)",
                      }}
                    />
                  )}
                  {/* Year dot */}
                  <div style={{ flexShrink: 0, display: "flex", flexDirection: "column", alignItems: "center" }}>
                    <div
                      style={{
                        width: "48px",
                        height: "48px",
                        borderRadius: "50%",
                        backgroundColor: "var(--color-navy-800)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "var(--color-gold-400)",
                        fontFamily: "var(--font-sans)",
                        fontSize: "var(--font-size-xs)",
                        fontWeight: 700,
                      }}
                    >
                      {m.year}
                    </div>
                  </div>
                  {/* Content */}
                  <div style={{ paddingTop: "var(--spacing-3)" }}>
                    <p style={{ fontSize: "var(--font-size-base)", color: "var(--color-charcoal)", lineHeight: 1.7 }}>
                      {m.event}
                    </p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════ CERTIFICATIONS ═══════════════ */}
      <section className="section-padding" style={{ backgroundColor: "#ffffff" }}>
        <div className="container-welkin">
          <FadeIn>
            <div style={{ textAlign: "center", maxWidth: "560px", margin: "0 auto var(--spacing-12)" }}>
              <span className="section-label">Credentials</span>
              <h2>Business Certifications</h2>
              <hr className="divider-gold" style={{ margin: "var(--spacing-4) auto var(--spacing-6)" }} />
              <p style={{ fontSize: "var(--font-size-base)" }}>
                We are a fully licensed and accredited travel consultancy, ensuring you travel with confidence.
              </p>
            </div>
          </FadeIn>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              "Registered Travel Agency",
              "IATA Accredited",
              "GST Registered",
              "Ministry of Tourism",
            ].map((cert, i) => (
              <FadeIn key={cert} delay={i * 0.05}>
                <div
                  style={{
                    padding: "var(--spacing-6)",
                    textAlign: "center",
                    border: "1px solid var(--color-medium-grey)",
                    borderRadius: "var(--radius-lg)",
                  }}
                >
                  <div
                    style={{
                      width: "48px",
                      height: "48px",
                      borderRadius: "50%",
                      backgroundColor: "var(--color-emerald-50)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      margin: "0 auto var(--spacing-4)",
                    }}
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--color-emerald-600)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 2 L15 8 L22 9 L17 14 L18 21 L12 18 L6 21 L7 14 L2 9 L9 8 Z" />
                    </svg>
                  </div>
                  <p
                    style={{
                      fontFamily: "var(--font-sans)",
                      fontSize: "var(--font-size-sm)",
                      fontWeight: 600,
                      color: "var(--color-navy-800)",
                    }}
                  >
                    {cert}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
