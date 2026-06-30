"use client";

import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FadeIn from "@/components/ui/FadeIn";

/* ────────────────────────────────────────────
   DATA
   ──────────────────────────────────────────── */

const services = [
  {
    title: "International Tours",
    description: "Curated international holiday packages to destinations across Asia, Europe, Middle East, and beyond.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
        <path d="M2 12h20" />
      </svg>
    ),
    href: "/packages/international",
  },
  {
    title: "Domestic Holidays",
    description: "Explore India's finest destinations — from the Himalayas to Kerala's backwaters and Rajasthan's heritage.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="m3 11 19-9-9 19-2-8-8-2z" />
      </svg>
    ),
    href: "/packages/domestic",
  },
  {
    title: "Visa Assistance",
    description: "End-to-end visa processing for tourist, business, student, and family visit visas across 50+ countries.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="M7 15h0M2 9.5h20" />
      </svg>
    ),
    href: "/visa-services",
  },
  {
    title: "Passport Services",
    description: "New passport applications, renewals, reissues, and name corrections with expert guidance.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 2v20h16V2H4z" />
        <circle cx="12" cy="10" r="3" />
        <path d="M8 18h8" />
      </svg>
    ),
    href: "/visa-services#passport",
  },
  {
    title: "Corporate Travel",
    description: "Comprehensive business travel management — flights, hotels, conferences, and dedicated account support.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
        <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
      </svg>
    ),
    href: "/corporate-travel",
  },
  {
    title: "Honeymoon Packages",
    description: "Romantic getaways designed for newlyweds — Maldives, Bali, Switzerland, Mauritius, and more.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
      </svg>
    ),
    href: "/packages/honeymoon",
  },
  {
    title: "Cruise Holidays",
    description: "Luxury cruise packages across the Mediterranean, Southeast Asia, and Indian Ocean routes.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 21c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1 .6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" />
        <path d="M19.38 20A11.6 11.6 0 0 0 21 14l-9-4-9 4c0 2.9.94 5.34 2.81 7.76" />
        <path d="M19 13V7a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v6" />
        <path d="M12 10V2" />
      </svg>
    ),
    href: "/packages/cruise",
  },
  {
    title: "Hotel Booking",
    description: "Best-rate guaranteed hotel reservations worldwide — from boutique stays to luxury resorts.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2Z" />
        <path d="M9 22v-4h6v4M8 6h.01M16 6h.01M12 6h.01M12 10h.01M8 10h.01M16 10h.01M12 14h.01M8 14h.01M16 14h.01" />
      </svg>
    ),
    href: "/contact",
  },
  {
    title: "Flight Reservations",
    description: "Domestic and international flight bookings at competitive fares with flexible cancellation policies.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z" />
      </svg>
    ),
    href: "/contact",
  },
];

const featuredDestinations = [
  {
    name: "Dubai",
    country: "United Arab Emirates",
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&q=80",
    href: "/destinations/dubai",
    tag: "Popular",
  },
  {
    name: "Singapore",
    country: "Southeast Asia",
    image: "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=800&q=80",
    href: "/destinations/singapore",
    tag: "Trending",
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
    tag: "Luxury",
  },
  {
    name: "Kashmir",
    country: "India",
    image: "https://images.unsplash.com/photo-1587474260584-136574528ed5?w=800&q=80",
    href: "/destinations/kashmir",
    tag: "Domestic",
  },
  {
    name: "Thailand",
    country: "Southeast Asia",
    image: "https://images.unsplash.com/photo-1528181304800-259b08848526?w=800&q=80",
    href: "/destinations/thailand",
    tag: "Family",
  },
];

const stats = [
  { value: "15+", label: "Years of Experience" },
  { value: "10,000+", label: "Happy Travellers" },
  { value: "50+", label: "Destinations Served" },
  { value: "98%", label: "Client Satisfaction" },
];

const testimonials = [
  {
    name: "Priya & Rahul Sharma",
    location: "Pune",
    text: "Welkin planned our entire Europe honeymoon. Every detail was perfect — from the flights to the boutique hotels. We didn't have to worry about a thing.",
    rating: 5,
    trip: "Europe Honeymoon",
  },
  {
    name: "Anjali Deshmukh",
    location: "Pune",
    text: "Their visa assistance service is outstanding. Got my UK visa approved on the first attempt. The team guided me through every document requirement.",
    rating: 5,
    trip: "UK Tourist Visa",
  },
  {
    name: "Rajesh Kulkarni",
    location: "Mumbai",
    text: "We've been using Welkin for our company's travel needs for three years. Reliable, professional, and always cost-effective. Highly recommended for corporate travel.",
    rating: 5,
    trip: "Corporate Travel",
  },
];

/* ────────────────────────────────────────────
   PAGE COMPONENT
   ──────────────────────────────────────────── */

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        {/* ═══════════════ HERO ═══════════════ */}
        <section
          id="hero"
          style={{
            position: "relative",
            minHeight: "100vh",
            display: "flex",
            alignItems: "center",
            overflow: "hidden",
          }}
        >
          {/* Background Image */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              backgroundImage: "url('https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=1920&q=85')",
              backgroundSize: "cover",
              backgroundPosition: "center",
              backgroundRepeat: "no-repeat",
            }}
          />
          {/* Overlay */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: "linear-gradient(to bottom, rgba(13, 21, 34, 0.65) 0%, rgba(13, 21, 34, 0.75) 50%, rgba(13, 21, 34, 0.85) 100%)",
            }}
          />

          <div className="container-welkin" style={{ position: "relative", zIndex: 10, paddingTop: "var(--spacing-32)", paddingBottom: "var(--spacing-20)" }}>
            <div style={{ maxWidth: "720px" }}>
              <FadeIn delay={0.1}>
                <span className="section-label" style={{ color: "var(--color-gold-400)" }}>
                  Pune&apos;s Trusted Travel Consultancy
                </span>
              </FadeIn>

              <FadeIn delay={0.2}>
                <h1
                  style={{
                    color: "#ffffff",
                    fontSize: "clamp(2rem, 5vw, 3.5rem)",
                    lineHeight: 1.15,
                    marginBottom: "var(--spacing-6)",
                    fontWeight: 600,
                  }}
                >
                  Your Trusted Partner for
                  <br />
                  <span style={{ color: "var(--color-gold-400)" }}>Global Travel Experiences.</span>
                </h1>
              </FadeIn>

              <FadeIn delay={0.3}>
                <p
                  style={{
                    color: "rgba(255, 255, 255, 0.75)",
                    fontSize: "var(--font-size-lg)",
                    lineHeight: 1.8,
                    maxWidth: "600px",
                    marginBottom: "var(--spacing-10)",
                  }}
                >
                  International holidays, visa assistance, customized itineraries, passport services, corporate travel, and complete travel planning under one roof.
                </p>
              </FadeIn>

              <FadeIn delay={0.4}>
                <div style={{ display: "flex", gap: "var(--spacing-4)", flexWrap: "wrap" }}>
                  <Link
                    href="/contact"
                    id="hero-cta-primary"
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
                      transition: "all 0.2s ease",
                    }}
                  >
                    Book a Free Consultation
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </Link>
                  <Link
                    href="/packages"
                    id="hero-cta-secondary"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "var(--spacing-2)",
                      padding: "var(--spacing-4) var(--spacing-8)",
                      border: "1px solid rgba(255, 255, 255, 0.3)",
                      color: "#ffffff",
                      fontFamily: "var(--font-sans)",
                      fontWeight: 500,
                      fontSize: "var(--font-size-base)",
                      borderRadius: "var(--radius-md)",
                      transition: "all 0.2s ease",
                    }}
                  >
                    Explore Holiday Packages
                  </Link>
                </div>
              </FadeIn>
            </div>
          </div>
        </section>

        {/* ═══════════════ STATS BAR ═══════════════ */}
        <section
          id="stats"
          style={{
            backgroundColor: "var(--color-navy-800)",
            padding: "var(--spacing-10) 0",
          }}
        >
          <div className="container-welkin">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, i) => (
                <FadeIn key={stat.label} delay={i * 0.1}>
                  <div style={{ textAlign: "center" }}>
                    <div
                      style={{
                        fontFamily: "var(--font-serif)",
                        fontSize: "var(--font-size-3xl)",
                        fontWeight: 700,
                        color: "var(--color-gold-400)",
                        marginBottom: "var(--spacing-1)",
                      }}
                    >
                      {stat.value}
                    </div>
                    <div
                      style={{
                        fontFamily: "var(--font-sans)",
                        fontSize: "var(--font-size-sm)",
                        color: "rgba(255,255,255,0.6)",
                        fontWeight: 400,
                      }}
                    >
                      {stat.label}
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════════ SERVICES ═══════════════ */}
        <section id="services" className="section-padding" style={{ backgroundColor: "#ffffff" }}>
          <div className="container-welkin">
            <FadeIn>
              <div style={{ textAlign: "center", maxWidth: "640px", margin: "0 auto var(--spacing-16)" }}>
                <span className="section-label">Our Services</span>
                <h2 style={{ marginBottom: "var(--spacing-4)" }}>
                  Complete Travel Solutions
                </h2>
                <hr className="divider-gold" style={{ margin: "var(--spacing-4) auto var(--spacing-6)" }} />
                <p style={{ fontSize: "var(--font-size-lg)" }}>
                  From planning your dream holiday to handling every travel document, we manage it all so you can focus on the experience.
                </p>
              </div>
            </FadeIn>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.map((service, i) => (
                <FadeIn key={service.title} delay={i * 0.05}>
                  <Link
                    href={service.href}
                    id={`service-${service.title.toLowerCase().replace(/\s+/g, "-")}`}
                    className="block h-full"
                    style={{
                      padding: "var(--spacing-8)",
                      border: "1px solid var(--color-medium-grey)",
                      borderRadius: "var(--radius-lg)",
                      transition: "all 0.25s ease",
                      backgroundColor: "#ffffff",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = "var(--color-navy-200)";
                      e.currentTarget.style.boxShadow = "var(--shadow-md)";
                      e.currentTarget.style.transform = "translateY(-2px)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = "var(--color-medium-grey)";
                      e.currentTarget.style.boxShadow = "none";
                      e.currentTarget.style.transform = "translateY(0)";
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
                        color: "var(--color-navy-600)",
                        marginBottom: "var(--spacing-5)",
                      }}
                    >
                      {service.icon}
                    </div>
                    <h3
                      style={{
                        fontSize: "var(--font-size-lg)",
                        fontWeight: 600,
                        marginBottom: "var(--spacing-3)",
                        color: "var(--color-navy-800)",
                      }}
                    >
                      {service.title}
                    </h3>
                    <p style={{ fontSize: "var(--font-size-sm)", lineHeight: 1.7 }}>
                      {service.description}
                    </p>
                  </Link>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════════ FEATURED DESTINATIONS ═══════════════ */}
        <section id="destinations" className="section-padding" style={{ backgroundColor: "var(--color-soft-grey)" }}>
          <div className="container-welkin">
            <FadeIn>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "var(--spacing-12)", flexWrap: "wrap", gap: "var(--spacing-4)" }}>
                <div>
                  <span className="section-label">Destinations</span>
                  <h2>Popular Destinations</h2>
                  <hr className="divider-gold" />
                </div>
                <Link
                  href="/destinations"
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: "var(--font-size-sm)",
                    fontWeight: 600,
                    color: "var(--color-navy-600)",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "var(--spacing-2)",
                    transition: "color 0.2s",
                  }}
                >
                  View All Destinations
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            </FadeIn>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredDestinations.map((dest, i) => (
                <FadeIn key={dest.name} delay={i * 0.08}>
                  <Link
                    href={dest.href}
                    id={`destination-${dest.name.toLowerCase()}`}
                    className="block relative overflow-hidden group"
                    style={{
                      borderRadius: "var(--radius-lg)",
                      aspectRatio: "4/3",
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
                        background: "linear-gradient(to top, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0) 50%)",
                      }}
                    />
                    {/* Tag */}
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
                      {dest.tag}
                    </span>
                    {/* Info */}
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

        {/* ═══════════════ WHY CHOOSE US ═══════════════ */}
        <section id="why-choose-us" className="section-padding" style={{ backgroundColor: "#ffffff" }}>
          <div className="container-welkin">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              {/* Image */}
              <FadeIn direction="left">
                <div
                  style={{
                    position: "relative",
                    borderRadius: "var(--radius-lg)",
                    overflow: "hidden",
                    aspectRatio: "4/3",
                  }}
                >
                  <img
                    src="https://images.unsplash.com/photo-1522199755839-a2bacb67c546?w=800&q=80"
                    alt="Travel consultation meeting"
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                    loading="lazy"
                  />
                  {/* Accent border */}
                  <div
                    style={{
                      position: "absolute",
                      bottom: "-8px",
                      right: "-8px",
                      width: "60%",
                      height: "60%",
                      border: "3px solid var(--color-gold-400)",
                      borderRadius: "var(--radius-lg)",
                      zIndex: -1,
                    }}
                  />
                </div>
              </FadeIn>

              {/* Content */}
              <FadeIn direction="right">
                <div>
                  <span className="section-label">Why Welkin</span>
                  <h2 style={{ marginBottom: "var(--spacing-4)" }}>
                    Why Clients Trust Us
                  </h2>
                  <hr className="divider-gold" />
                  <p style={{ fontSize: "var(--font-size-base)", marginBottom: "var(--spacing-8)" }}>
                    With over 15 years of experience in the travel industry, we have built lasting relationships by prioritizing transparency, personalization, and reliability.
                  </p>

                  <div style={{ display: "flex", flexDirection: "column", gap: "var(--spacing-6)" }}>
                    {[
                      { title: "Personalized Itineraries", desc: "Every trip is custom-designed around your preferences, budget, and travel style." },
                      { title: "Expert Visa Guidance", desc: "98% visa approval rate with meticulous documentation and embassy liaison." },
                      { title: "24/7 Travel Support", desc: "Dedicated support throughout your journey — before, during, and after travel." },
                      { title: "Best Price Guarantee", desc: "Competitive pricing with no hidden charges. Transparent quotations every time." },
                    ].map((item) => (
                      <div key={item.title} style={{ display: "flex", gap: "var(--spacing-4)" }}>
                        <div
                          style={{
                            width: "32px",
                            height: "32px",
                            borderRadius: "50%",
                            backgroundColor: "var(--color-emerald-50)",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            flexShrink: 0,
                            marginTop: "2px",
                          }}
                        >
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--color-emerald-600)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="20 6 9 17 4 12" />
                          </svg>
                        </div>
                        <div>
                          <h4
                            style={{
                              fontFamily: "var(--font-sans)",
                              fontSize: "var(--font-size-base)",
                              fontWeight: 600,
                              color: "var(--color-navy-800)",
                              marginBottom: "var(--spacing-1)",
                            }}
                          >
                            {item.title}
                          </h4>
                          <p style={{ fontSize: "var(--font-size-sm)", lineHeight: 1.7 }}>
                            {item.desc}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </FadeIn>
            </div>
          </div>
        </section>

        {/* ═══════════════ TESTIMONIALS ═══════════════ */}
        <section id="testimonials" className="section-padding" style={{ backgroundColor: "var(--color-navy-900)" }}>
          <div className="container-welkin">
            <FadeIn>
              <div style={{ textAlign: "center", maxWidth: "600px", margin: "0 auto var(--spacing-12)" }}>
                <span className="section-label" style={{ color: "var(--color-gold-400)" }}>Testimonials</span>
                <h2 style={{ color: "#ffffff", marginBottom: "var(--spacing-4)" }}>What Our Travellers Say</h2>
                <hr className="divider-gold" style={{ margin: "0 auto" }} />
              </div>
            </FadeIn>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {testimonials.map((t, i) => (
                <FadeIn key={t.name} delay={i * 0.1}>
                  <div
                    style={{
                      padding: "var(--spacing-8)",
                      borderRadius: "var(--radius-lg)",
                      backgroundColor: "rgba(255,255,255,0.04)",
                      border: "1px solid rgba(255,255,255,0.08)",
                      height: "100%",
                      display: "flex",
                      flexDirection: "column",
                    }}
                  >
                    {/* Stars */}
                    <div style={{ display: "flex", gap: "2px", marginBottom: "var(--spacing-4)" }}>
                      {Array.from({ length: t.rating }).map((_, j) => (
                        <svg key={j} width="16" height="16" viewBox="0 0 24 24" fill="var(--color-gold-400)" stroke="none">
                          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                        </svg>
                      ))}
                    </div>

                    <p
                      style={{
                        color: "rgba(255,255,255,0.75)",
                        fontSize: "var(--font-size-sm)",
                        lineHeight: 1.8,
                        marginBottom: "var(--spacing-6)",
                        flex: 1,
                        fontStyle: "italic",
                      }}
                    >
                      &ldquo;{t.text}&rdquo;
                    </p>

                    <div>
                      <div
                        style={{
                          fontFamily: "var(--font-sans)",
                          fontWeight: 600,
                          color: "#ffffff",
                          fontSize: "var(--font-size-sm)",
                        }}
                      >
                        {t.name}
                      </div>
                      <div
                        style={{
                          fontFamily: "var(--font-sans)",
                          fontSize: "var(--font-size-xs)",
                          color: "rgba(255,255,255,0.45)",
                          marginTop: "2px",
                        }}
                      >
                        {t.location} · {t.trip}
                      </div>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════════ CTA BANNER ═══════════════ */}
        <section
          id="cta-banner"
          style={{
            position: "relative",
            padding: "var(--spacing-20) 0",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: 0,
              backgroundImage: "url('https://images.unsplash.com/photo-1488085061387-422e29b40080?w=1920&q=80')",
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              backgroundColor: "rgba(13, 21, 34, 0.8)",
            }}
          />
          <div className="container-welkin" style={{ position: "relative", zIndex: 10, textAlign: "center" }}>
            <FadeIn>
              <h2
                style={{
                  color: "#ffffff",
                  fontSize: "clamp(1.75rem, 4vw, 2.5rem)",
                  marginBottom: "var(--spacing-4)",
                }}
              >
                Ready to Plan Your Next Journey?
              </h2>
              <p
                style={{
                  color: "rgba(255,255,255,0.7)",
                  fontSize: "var(--font-size-lg)",
                  maxWidth: "560px",
                  margin: "0 auto var(--spacing-8)",
                }}
              >
                Speak with our travel consultants and get a personalized quote for your dream vacation.
              </p>
              <div style={{ display: "flex", gap: "var(--spacing-4)", justifyContent: "center", flexWrap: "wrap" }}>
                <Link
                  href="/contact"
                  id="cta-consultation"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "var(--spacing-2)",
                    padding: "var(--spacing-4) var(--spacing-8)",
                    backgroundColor: "var(--color-gold-500)",
                    color: "#ffffff",
                    fontWeight: 600,
                    borderRadius: "var(--radius-md)",
                    fontSize: "var(--font-size-base)",
                  }}
                >
                  Get Free Consultation
                </Link>
                <a
                  href="https://wa.me/919XXXXXXXXX"
                  id="cta-whatsapp"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "var(--spacing-2)",
                    padding: "var(--spacing-4) var(--spacing-8)",
                    backgroundColor: "#25D366",
                    color: "#ffffff",
                    fontWeight: 600,
                    borderRadius: "var(--radius-md)",
                    fontSize: "var(--font-size-base)",
                  }}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  WhatsApp Us
                </a>
              </div>
            </FadeIn>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
