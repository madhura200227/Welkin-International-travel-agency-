"use client";

import { useState } from "react";
import FadeIn from "@/components/ui/FadeIn";

const inquiryTypes = [
  "International Holiday Package",
  "Domestic Holiday Package",
  "Visa Assistance",
  "Passport Services",
  "Corporate Travel",
  "Honeymoon Package",
  "Cruise Holiday",
  "Flight Booking",
  "Hotel Booking",
  "Other",
];

export default function ContactContent() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    inquiryType: "",
    destination: "",
    travelDate: "",
    travelers: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1500);
  };

  const inputStyle: React.CSSProperties = {
    width: "100%",
    padding: "var(--spacing-3) var(--spacing-4)",
    border: "1px solid var(--color-medium-grey)",
    borderRadius: "var(--radius-md)",
    fontFamily: "var(--font-sans)",
    fontSize: "var(--font-size-sm)",
    color: "var(--color-charcoal)",
    backgroundColor: "#ffffff",
    transition: "border-color 0.2s ease",
    outline: "none",
  };

  const labelStyle: React.CSSProperties = {
    display: "block",
    fontFamily: "var(--font-sans)",
    fontSize: "var(--font-size-sm)",
    fontWeight: 500,
    color: "var(--color-navy-800)",
    marginBottom: "var(--spacing-2)",
  };

  return (
    <main>
      {/* Page Header */}
      <section
        style={{
          position: "relative",
          paddingTop: "var(--spacing-32)",
          paddingBottom: "var(--spacing-20)",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: "url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1920&q=80')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div style={{ position: "absolute", inset: 0, backgroundColor: "rgba(13, 21, 34, 0.82)" }} />
        <div className="container-welkin" style={{ position: "relative", zIndex: 10 }}>
          <FadeIn>
            <span className="section-label" style={{ color: "var(--color-gold-400)" }}>Contact Us</span>
            <h1 style={{ color: "#ffffff", fontSize: "clamp(2rem, 5vw, 3rem)", maxWidth: "640px" }}>
              Let&apos;s Plan Your Next Journey
            </h1>
            <hr className="divider-gold" />
            <p style={{ color: "rgba(255,255,255,0.7)", fontSize: "var(--font-size-lg)", maxWidth: "520px" }}>
              Reach out for a free consultation. Our travel experts are ready to assist you.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Contact Content */}
      <section className="section-padding" style={{ backgroundColor: "#ffffff" }}>
        <div className="container-welkin">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Form */}
            <div className="lg:col-span-7">
              <FadeIn>
                <h2 style={{ fontSize: "var(--font-size-2xl)", marginBottom: "var(--spacing-2)" }}>
                  Travel Inquiry Form
                </h2>
                <p style={{ marginBottom: "var(--spacing-8)", fontSize: "var(--font-size-base)" }}>
                  Fill in the details below and our team will get back to you within 2 hours.
                </p>

                {isSubmitted ? (
                  <div
                    style={{
                      padding: "var(--spacing-10)",
                      textAlign: "center",
                      backgroundColor: "var(--color-emerald-50)",
                      borderRadius: "var(--radius-lg)",
                      border: "1px solid var(--color-emerald-200)",
                    }}
                  >
                    <div
                      style={{
                        width: "56px",
                        height: "56px",
                        borderRadius: "50%",
                        backgroundColor: "var(--color-emerald-100)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        margin: "0 auto var(--spacing-4)",
                      }}
                    >
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--color-emerald-600)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </div>
                    <h3 style={{ fontSize: "var(--font-size-xl)", marginBottom: "var(--spacing-2)" }}>
                      Thank You!
                    </h3>
                    <p style={{ fontSize: "var(--font-size-base)" }}>
                      Your inquiry has been submitted. Our travel consultant will contact you shortly.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} id="contact-form">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6" style={{ marginBottom: "var(--spacing-6)" }}>
                      <div>
                        <label htmlFor="name" style={labelStyle}>Full Name *</label>
                        <input id="name" name="name" type="text" required value={formData.name} onChange={handleChange} style={inputStyle} placeholder="Your full name" onFocus={(e) => e.currentTarget.style.borderColor = "var(--color-navy-400)"} onBlur={(e) => e.currentTarget.style.borderColor = "var(--color-medium-grey)"} />
                      </div>
                      <div>
                        <label htmlFor="email" style={labelStyle}>Email Address *</label>
                        <input id="email" name="email" type="email" required value={formData.email} onChange={handleChange} style={inputStyle} placeholder="you@example.com" onFocus={(e) => e.currentTarget.style.borderColor = "var(--color-navy-400)"} onBlur={(e) => e.currentTarget.style.borderColor = "var(--color-medium-grey)"} />
                      </div>
                      <div>
                        <label htmlFor="phone" style={labelStyle}>Phone Number *</label>
                        <input id="phone" name="phone" type="tel" required value={formData.phone} onChange={handleChange} style={inputStyle} placeholder="+91 XXXXX XXXXX" onFocus={(e) => e.currentTarget.style.borderColor = "var(--color-navy-400)"} onBlur={(e) => e.currentTarget.style.borderColor = "var(--color-medium-grey)"} />
                      </div>
                      <div>
                        <label htmlFor="inquiryType" style={labelStyle}>Inquiry Type *</label>
                        <select id="inquiryType" name="inquiryType" required value={formData.inquiryType} onChange={handleChange} style={{ ...inputStyle, cursor: "pointer" }} onFocus={(e) => e.currentTarget.style.borderColor = "var(--color-navy-400)"} onBlur={(e) => e.currentTarget.style.borderColor = "var(--color-medium-grey)"}>
                          <option value="">Select inquiry type</option>
                          {inquiryTypes.map((type) => (
                            <option key={type} value={type}>{type}</option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label htmlFor="destination" style={labelStyle}>Preferred Destination</label>
                        <input id="destination" name="destination" type="text" value={formData.destination} onChange={handleChange} style={inputStyle} placeholder="e.g. Dubai, Europe, Bali" onFocus={(e) => e.currentTarget.style.borderColor = "var(--color-navy-400)"} onBlur={(e) => e.currentTarget.style.borderColor = "var(--color-medium-grey)"} />
                      </div>
                      <div>
                        <label htmlFor="travelDate" style={labelStyle}>Tentative Travel Date</label>
                        <input id="travelDate" name="travelDate" type="date" value={formData.travelDate} onChange={handleChange} style={inputStyle} onFocus={(e) => e.currentTarget.style.borderColor = "var(--color-navy-400)"} onBlur={(e) => e.currentTarget.style.borderColor = "var(--color-medium-grey)"} />
                      </div>
                    </div>
                    <div style={{ marginBottom: "var(--spacing-6)" }}>
                      <label htmlFor="travelers" style={labelStyle}>Number of Travellers</label>
                      <input id="travelers" name="travelers" type="text" value={formData.travelers} onChange={handleChange} style={inputStyle} placeholder="e.g. 2 Adults, 1 Child" onFocus={(e) => e.currentTarget.style.borderColor = "var(--color-navy-400)"} onBlur={(e) => e.currentTarget.style.borderColor = "var(--color-medium-grey)"} />
                    </div>
                    <div style={{ marginBottom: "var(--spacing-8)" }}>
                      <label htmlFor="message" style={labelStyle}>Additional Details</label>
                      <textarea id="message" name="message" rows={4} value={formData.message} onChange={handleChange} style={{ ...inputStyle, resize: "vertical" }} placeholder="Tell us about your travel preferences, budget, or any specific requirements..." onFocus={(e) => e.currentTarget.style.borderColor = "var(--color-navy-400)"} onBlur={(e) => e.currentTarget.style.borderColor = "var(--color-medium-grey)"} />
                    </div>
                    <button
                      type="submit"
                      id="submit-inquiry"
                      disabled={isSubmitting}
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "var(--spacing-2)",
                        padding: "var(--spacing-4) var(--spacing-8)",
                        backgroundColor: isSubmitting ? "var(--color-navy-400)" : "var(--color-navy-800)",
                        color: "#ffffff",
                        fontFamily: "var(--font-sans)",
                        fontWeight: 600,
                        fontSize: "var(--font-size-base)",
                        borderRadius: "var(--radius-md)",
                        border: "none",
                        cursor: isSubmitting ? "not-allowed" : "pointer",
                        transition: "background-color 0.2s ease",
                      }}
                    >
                      {isSubmitting ? "Submitting..." : "Submit Inquiry"}
                      {!isSubmitting && (
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M5 12h14M12 5l7 7-7 7" />
                        </svg>
                      )}
                    </button>
                  </form>
                )}
              </FadeIn>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-5">
              <FadeIn delay={0.15}>
                <div style={{ display: "flex", flexDirection: "column", gap: "var(--spacing-8)" }}>
                  {/* Office Details */}
                  <div
                    style={{
                      padding: "var(--spacing-8)",
                      backgroundColor: "var(--color-navy-800)",
                      borderRadius: "var(--radius-lg)",
                      color: "#ffffff",
                    }}
                  >
                    <h3 style={{ color: "#ffffff", fontSize: "var(--font-size-xl)", marginBottom: "var(--spacing-6)" }}>
                      Office Details
                    </h3>
                    <div style={{ display: "flex", flexDirection: "column", gap: "var(--spacing-5)" }}>
                      <div style={{ display: "flex", gap: "var(--spacing-3)" }}>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--color-gold-400)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, marginTop: "2px" }}>
                          <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                          <circle cx="12" cy="10" r="3" />
                        </svg>
                        <div>
                          <p style={{ fontWeight: 500, marginBottom: "2px", fontSize: "var(--font-size-sm)" }}>Address</p>
                          <p style={{ color: "rgba(255,255,255,0.6)", fontSize: "var(--font-size-sm)" }}>
                            Pune, Maharashtra, India
                          </p>
                        </div>
                      </div>
                      <div style={{ display: "flex", gap: "var(--spacing-3)" }}>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--color-gold-400)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, marginTop: "2px" }}>
                          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                        </svg>
                        <div>
                          <p style={{ fontWeight: 500, marginBottom: "2px", fontSize: "var(--font-size-sm)" }}>Phone</p>
                          <p style={{ color: "rgba(255,255,255,0.6)", fontSize: "var(--font-size-sm)" }}>
                            +91 9XXXXXXXXX
                          </p>
                        </div>
                      </div>
                      <div style={{ display: "flex", gap: "var(--spacing-3)" }}>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--color-gold-400)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, marginTop: "2px" }}>
                          <rect x="2" y="4" width="20" height="16" rx="2" />
                          <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                        </svg>
                        <div>
                          <p style={{ fontWeight: 500, marginBottom: "2px", fontSize: "var(--font-size-sm)" }}>Email</p>
                          <p style={{ color: "rgba(255,255,255,0.6)", fontSize: "var(--font-size-sm)" }}>
                            info@welkintravels.com
                          </p>
                        </div>
                      </div>
                      <div style={{ display: "flex", gap: "var(--spacing-3)" }}>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--color-gold-400)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, marginTop: "2px" }}>
                          <circle cx="12" cy="12" r="10" />
                          <polyline points="12 6 12 12 16 14" />
                        </svg>
                        <div>
                          <p style={{ fontWeight: 500, marginBottom: "2px", fontSize: "var(--font-size-sm)" }}>Business Hours</p>
                          <p style={{ color: "rgba(255,255,255,0.6)", fontSize: "var(--font-size-sm)" }}>
                            Mon – Sat: 10:00 AM – 7:00 PM<br />
                            Sunday: By Appointment
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* WhatsApp */}
                  <a
                    href="https://wa.me/919XXXXXXXXX"
                    target="_blank"
                    rel="noopener noreferrer"
                    id="whatsapp-contact"
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "var(--spacing-4)",
                      padding: "var(--spacing-6)",
                      backgroundColor: "#25D366",
                      borderRadius: "var(--radius-lg)",
                      color: "#ffffff",
                      transition: "opacity 0.2s",
                    }}
                  >
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                    <div>
                      <p style={{ fontWeight: 600, fontSize: "var(--font-size-base)" }}>Chat on WhatsApp</p>
                      <p style={{ fontSize: "var(--font-size-sm)", opacity: 0.85 }}>Get instant travel assistance</p>
                    </div>
                  </a>

                  {/* Emergency */}
                  <div
                    style={{
                      padding: "var(--spacing-6)",
                      backgroundColor: "var(--color-soft-grey)",
                      borderRadius: "var(--radius-lg)",
                      border: "1px solid var(--color-medium-grey)",
                    }}
                  >
                    <h4
                      style={{
                        fontFamily: "var(--font-sans)",
                        fontSize: "var(--font-size-sm)",
                        fontWeight: 600,
                        color: "var(--color-navy-800)",
                        marginBottom: "var(--spacing-3)",
                      }}
                    >
                      Emergency Travel Contact
                    </h4>
                    <p style={{ fontSize: "var(--font-size-sm)", lineHeight: 1.7 }}>
                      For urgent travel assistance outside business hours, call our emergency helpline:
                    </p>
                    <a
                      href="tel:+919XXXXXXXXX"
                      style={{
                        display: "inline-block",
                        marginTop: "var(--spacing-3)",
                        fontWeight: 600,
                        color: "var(--color-navy-700)",
                        fontSize: "var(--font-size-lg)",
                      }}
                    >
                      +91 9XXXXXXXXX
                    </a>
                  </div>
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* Google Map Placeholder */}
      <section>
        <div
          style={{
            width: "100%",
            height: "400px",
            backgroundColor: "var(--color-medium-grey)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div style={{ textAlign: "center" }}>
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="var(--color-body-grey)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <p style={{ marginTop: "var(--spacing-3)", color: "var(--color-body-grey)", fontSize: "var(--font-size-sm)" }}>
              Google Maps Integration<br />
              <span style={{ fontSize: "var(--font-size-xs)" }}>Welkin International Travels, Pune</span>
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
