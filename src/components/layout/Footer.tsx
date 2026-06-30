import Link from "next/link";

const footerLinks = {
  services: [
    { name: "International Tours", href: "/packages/international" },
    { name: "Domestic Holidays", href: "/packages/domestic" },
    { name: "Visa Assistance", href: "/visa-services" },
    { name: "Passport Services", href: "/visa-services#passport" },
    { name: "Corporate Travel", href: "/corporate-travel" },
    { name: "Honeymoon Packages", href: "/packages/honeymoon" },
  ],
  destinations: [
    { name: "Dubai", href: "/destinations/dubai" },
    { name: "Singapore", href: "/destinations/singapore" },
    { name: "Thailand", href: "/destinations/thailand" },
    { name: "Europe", href: "/destinations/europe" },
    { name: "Bali", href: "/destinations/bali" },
    { name: "Kashmir", href: "/destinations/kashmir" },
  ],
  company: [
    { name: "About Us", href: "/about" },
    { name: "Testimonials", href: "/testimonials" },
    { name: "Travel Insights", href: "/insights" },
    { name: "Contact Us", href: "/contact" },
    { name: "Privacy Policy", href: "/privacy" },
    { name: "Terms & Conditions", href: "/terms" },
  ],
};

export default function Footer() {
  return (
    <footer
      id="site-footer"
      style={{
        backgroundColor: "var(--color-navy-900)",
        color: "rgba(255, 255, 255, 0.7)",
      }}
    >
      {/* Main Footer */}
      <div className="container-welkin" style={{ paddingTop: "var(--spacing-16)", paddingBottom: "var(--spacing-12)" }}>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3" style={{ marginBottom: "var(--spacing-6)" }}>
              <div
                style={{
                  width: "44px",
                  height: "44px",
                  borderRadius: "var(--radius-md)",
                  backgroundColor: "var(--color-gold-500)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#ffffff",
                  fontFamily: "var(--font-serif)",
                  fontWeight: 700,
                  fontSize: "var(--font-size-xl)",
                }}
              >
                W
              </div>
              <div>
                <span
                  style={{
                    fontFamily: "var(--font-serif)",
                    fontWeight: 600,
                    fontSize: "var(--font-size-lg)",
                    color: "#ffffff",
                    display: "block",
                    lineHeight: 1.2,
                  }}
                >
                  Welkin International
                </span>
                <span
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: "var(--font-size-xs)",
                    color: "rgba(255,255,255,0.5)",
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    display: "block",
                  }}
                >
                  Travels
                </span>
              </div>
            </div>
            <p
              style={{
                fontSize: "var(--font-size-sm)",
                lineHeight: 1.8,
                color: "rgba(255,255,255,0.55)",
                maxWidth: "340px",
                marginBottom: "var(--spacing-6)",
              }}
            >
              Your trusted partner for global travel experiences. Delivering personalized travel planning, visa assistance, and unforgettable journeys since our founding in Pune.
            </p>
            {/* Contact Info */}
            <div style={{ display: "flex", flexDirection: "column", gap: "var(--spacing-3)" }}>
              <a
                href="tel:+919XXXXXXXXX"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "var(--spacing-3)",
                  fontSize: "var(--font-size-sm)",
                  color: "rgba(255,255,255,0.7)",
                }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                +91 9XXXXXXXXX
              </a>
              <a
                href="mailto:info@welkintravels.com"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "var(--spacing-3)",
                  fontSize: "var(--font-size-sm)",
                  color: "rgba(255,255,255,0.7)",
                }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
                info@welkintravels.com
              </a>
              <div
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: "var(--spacing-3)",
                  fontSize: "var(--font-size-sm)",
                  color: "rgba(255,255,255,0.7)",
                }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginTop: "2px", flexShrink: 0 }}>
                  <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                Pune, Maharashtra, India
              </div>
            </div>
          </div>

          {/* Services */}
          <div className="lg:col-span-2 lg:col-start-6">
            <h4
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: "var(--font-size-sm)",
                fontWeight: 600,
                color: "#ffffff",
                textTransform: "uppercase",
                letterSpacing: "0.1em",
                marginBottom: "var(--spacing-6)",
              }}
            >
              Services
            </h4>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "var(--spacing-3)" }}>
              {footerLinks.services.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    style={{ fontSize: "var(--font-size-sm)", color: "rgba(255,255,255,0.55)", transition: "color 0.2s" }}
                    className="hover:text-white"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Destinations */}
          <div className="lg:col-span-2">
            <h4
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: "var(--font-size-sm)",
                fontWeight: 600,
                color: "#ffffff",
                textTransform: "uppercase",
                letterSpacing: "0.1em",
                marginBottom: "var(--spacing-6)",
              }}
            >
              Destinations
            </h4>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "var(--spacing-3)" }}>
              {footerLinks.destinations.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    style={{ fontSize: "var(--font-size-sm)", color: "rgba(255,255,255,0.55)", transition: "color 0.2s" }}
                    className="hover:text-white"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div className="lg:col-span-2">
            <h4
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: "var(--font-size-sm)",
                fontWeight: 600,
                color: "#ffffff",
                textTransform: "uppercase",
                letterSpacing: "0.1em",
                marginBottom: "var(--spacing-6)",
              }}
            >
              Company
            </h4>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "var(--spacing-3)" }}>
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    style={{ fontSize: "var(--font-size-sm)", color: "rgba(255,255,255,0.55)", transition: "color 0.2s" }}
                    className="hover:text-white"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div
        style={{
          borderTop: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        <div
          className="container-welkin"
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "var(--spacing-3)",
            alignItems: "center",
            justifyContent: "space-between",
            paddingTop: "var(--spacing-6)",
            paddingBottom: "var(--spacing-6)",
            fontSize: "var(--font-size-xs)",
            color: "rgba(255,255,255,0.4)",
          }}
        >
          <p>&copy; {new Date().getFullYear()} Welkin International Travels. All rights reserved.</p>
          <p>Pune, Maharashtra, India · IATA Accredited</p>
        </div>
      </div>
    </footer>
  );
}
