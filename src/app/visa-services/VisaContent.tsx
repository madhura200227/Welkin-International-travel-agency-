"use client";

import Link from "next/link";
import FadeIn from "@/components/ui/FadeIn";

const visaTypes = [
  {
    title: "Tourist Visa",
    description: "For leisure travel and sightseeing. We help you prepare a strong application with the right itinerary and financial documents.",
  },
  {
    title: "Business Visa",
    description: "For attending conferences, meetings, or exploring business opportunities. Includes guidance on invitation letters and employer NOCs.",
  },
  {
    title: "Student Visa",
    description: "End-to-end guidance for study abroad visas, including financial documentation and interview preparation.",
  },
  {
    title: "Family Visit Visa",
    description: "For visiting relatives abroad. We assist in compiling sponsorship documents and establishing strong ties to your home country.",
  }
];

const passportServices = [
  "New Passport Application",
  "Passport Renewal",
  "Passport Reissue (Lost/Damaged)",
  "Name/Address Correction",
  "Tatkal Passport Service",
  "Minor Passport Application"
];

const popularCountries = [
  "United States (B1/B2)",
  "United Kingdom (Standard Visitor)",
  "Schengen Area (27 European Countries)",
  "Australia (Subclass 600)",
  "Canada (Temporary Resident Visa)",
  "Dubai (UAE Transit & Tourist)",
  "Singapore (E-Visa)",
  "Japan (Temporary Visitor)"
];

export default function VisaContent() {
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
            backgroundImage: "url('https://images.unsplash.com/photo-1555899434-94d1368aa7af?w=1920&q=80')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div style={{ position: "absolute", inset: 0, backgroundColor: "rgba(13, 21, 34, 0.82)" }} />
        <div className="container-welkin" style={{ position: "relative", zIndex: 10 }}>
          <FadeIn>
            <span className="section-label" style={{ color: "var(--color-gold-400)" }}>Visa & Passport</span>
            <h1 style={{ color: "#ffffff", fontSize: "clamp(2rem, 5vw, 3.5rem)", maxWidth: "800px" }}>
              Expert Visa Assistance for Global Travel
            </h1>
            <hr className="divider-gold" />
            <p style={{ color: "rgba(255,255,255,0.7)", fontSize: "var(--font-size-lg)", maxWidth: "600px" }}>
              Navigate complex visa processes with ease. With a 98% approval rate, our experts ensure your application is flawless.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* ═══════════════ VISA ASSISTANCE ═══════════════ */}
      <section className="section-padding" style={{ backgroundColor: "#ffffff" }}>
        <div className="container-welkin">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <FadeIn>
              <div>
                <span className="section-label">Visa Services</span>
                <h2 style={{ marginBottom: "var(--spacing-4)" }}>Comprehensive Visa Support</h2>
                <hr className="divider-gold" />
                <p style={{ fontSize: "var(--font-size-base)", marginBottom: "var(--spacing-8)", maxWidth: "560px" }}>
                  Applying for a visa can be overwhelming. We simplify the process by providing step-by-step guidance, document verification, and expert consultation to maximize your chances of approval.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {visaTypes.map((type, i) => (
                    <div key={i} style={{ backgroundColor: "var(--color-navy-50)", padding: "var(--spacing-6)", borderRadius: "var(--radius-md)" }}>
                      <h4 style={{ fontFamily: "var(--font-sans)", fontSize: "var(--font-size-base)", fontWeight: 600, color: "var(--color-navy-800)", marginBottom: "var(--spacing-2)" }}>
                        {type.title}
                      </h4>
                      <p style={{ fontSize: "var(--font-size-sm)", color: "var(--color-body-grey)", lineHeight: 1.6 }}>
                        {type.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn>

            <FadeIn delay={0.2} direction="left">
              <div style={{ backgroundColor: "var(--color-soft-grey)", padding: "var(--spacing-10)", borderRadius: "var(--radius-lg)", border: "1px solid var(--color-medium-grey)" }}>
                <h3 style={{ fontSize: "var(--font-size-2xl)", marginBottom: "var(--spacing-6)", color: "var(--color-navy-800)" }}>
                  Popular Destinations
                </h3>
                <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "var(--spacing-4)" }}>
                  {popularCountries.map((country, i) => (
                    <li key={i} style={{ display: "flex", alignItems: "center", gap: "var(--spacing-3)", fontSize: "var(--font-size-base)", color: "var(--color-charcoal)" }}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--color-emerald-600)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
                        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                        <polyline points="22 4 12 14.01 9 11.01" />
                      </svg>
                      {country}
                    </li>
                  ))}
                </ul>
                <div style={{ marginTop: "var(--spacing-8)" }}>
                  <Link
                    href="/contact"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "var(--spacing-2)",
                      padding: "var(--spacing-3) var(--spacing-6)",
                      backgroundColor: "var(--color-gold-500)",
                      color: "#ffffff",
                      fontFamily: "var(--font-sans)",
                      fontWeight: 600,
                      fontSize: "var(--font-size-sm)",
                      borderRadius: "var(--radius-md)",
                      transition: "all 0.2s ease",
                    }}
                  >
                    Check Visa Eligibility
                  </Link>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ═══════════════ PASSPORT SERVICES ═══════════════ */}
      <section id="passport" className="section-padding" style={{ backgroundColor: "var(--color-navy-900)" }}>
        <div className="container-welkin">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <FadeIn direction="right">
              <div style={{ position: "relative", borderRadius: "var(--radius-lg)", overflow: "hidden", aspectRatio: "4/3" }}>
                <img
                  src="https://images.unsplash.com/photo-1544644181-1484b3fdfc62?w=800&q=80"
                  alt="Passport and travel documents"
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  loading="lazy"
                />
              </div>
            </FadeIn>

            <FadeIn direction="left">
              <div>
                <span className="section-label" style={{ color: "var(--color-gold-400)" }}>Passport Services</span>
                <h2 style={{ color: "#ffffff", marginBottom: "var(--spacing-4)" }}>Hassle-Free Passport Assistance</h2>
                <hr className="divider-gold" />
                <p style={{ color: "rgba(255,255,255,0.7)", fontSize: "var(--font-size-base)", marginBottom: "var(--spacing-8)", maxWidth: "560px" }}>
                  Your passport is your gateway to the world. We provide end-to-end assistance for passport applications, ensuring your documents are in perfect order for submission.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {passportServices.map((service, i) => (
                    <div key={i} style={{ display: "flex", alignItems: "center", gap: "var(--spacing-3)", backgroundColor: "rgba(255,255,255,0.05)", padding: "var(--spacing-4)", borderRadius: "var(--radius-md)", border: "1px solid rgba(255,255,255,0.1)" }}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--color-gold-400)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
                         <path d="M4 2v20h16V2H4z" />
                         <circle cx="12" cy="10" r="3" />
                         <path d="M8 18h8" />
                      </svg>
                      <span style={{ color: "#ffffff", fontSize: "var(--font-size-sm)", fontFamily: "var(--font-sans)", fontWeight: 500 }}>
                        {service}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ═══════════════ PROCESS ═══════════════ */}
      <section className="section-padding" style={{ backgroundColor: "#ffffff" }}>
        <div className="container-welkin">
          <FadeIn>
            <div style={{ textAlign: "center", maxWidth: "600px", margin: "0 auto var(--spacing-16)" }}>
              <span className="section-label">How It Works</span>
              <h2>Our Proven Process</h2>
              <hr className="divider-gold" style={{ margin: "var(--spacing-4) auto var(--spacing-6)" }} />
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: "01", title: "Consultation", desc: "We review your profile, travel plans, and determine the exact visa requirements." },
              { step: "02", title: "Documentation", desc: "We provide a tailored checklist and help you compile error-free documents." },
              { step: "03", title: "Submission", desc: "We handle form filling, appointment scheduling, and fee payments." },
              { step: "04", title: "Approval", desc: "Track your application status until your approved visa is delivered." }
            ].map((s, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div style={{ position: "relative", padding: "var(--spacing-8)", backgroundColor: "var(--color-soft-grey)", borderRadius: "var(--radius-lg)", height: "100%", textAlign: "center" }}>
                   <div style={{ position: "absolute", top: "-20px", left: "50%", transform: "translateX(-50%)", width: "40px", height: "40px", backgroundColor: "var(--color-navy-800)", color: "var(--color-gold-400)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-sans)", fontWeight: 700, fontSize: "var(--font-size-sm)" }}>
                     {s.step}
                   </div>
                   <h4 style={{ fontFamily: "var(--font-sans)", fontSize: "var(--font-size-lg)", fontWeight: 600, color: "var(--color-navy-800)", marginBottom: "var(--spacing-3)", marginTop: "var(--spacing-4)" }}>
                     {s.title}
                   </h4>
                   <p style={{ fontSize: "var(--font-size-sm)", color: "var(--color-body-grey)", lineHeight: 1.6 }}>
                     {s.desc}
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
