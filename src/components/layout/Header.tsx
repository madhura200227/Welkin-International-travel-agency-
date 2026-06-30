"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

const navigation = [
  { name: "Home", href: "/" },
  {
    name: "About",
    href: "/about",
  },
  {
    name: "Packages",
    href: "/packages",
    children: [
      { name: "International Tours", href: "/packages/international" },
      { name: "Domestic Holidays", href: "/packages/domestic" },
      { name: "Luxury Holidays", href: "/packages/luxury" },
      { name: "Honeymoon Packages", href: "/packages/honeymoon" },
      { name: "Family Tours", href: "/packages/family" },
      { name: "Group Tours", href: "/packages/group" },
      { name: "Pilgrimage Tours", href: "/packages/pilgrimage" },
      { name: "Adventure Tours", href: "/packages/adventure" },
    ],
  },
  {
    name: "Destinations",
    href: "/destinations",
    children: [
      { name: "Dubai", href: "/destinations/dubai" },
      { name: "Singapore", href: "/destinations/singapore" },
      { name: "Thailand", href: "/destinations/thailand" },
      { name: "Malaysia", href: "/destinations/malaysia" },
      { name: "Europe", href: "/destinations/europe" },
      { name: "Bali", href: "/destinations/bali" },
      { name: "Japan", href: "/destinations/japan" },
      { name: "Kashmir", href: "/destinations/kashmir" },
      { name: "Kerala", href: "/destinations/kerala" },
      { name: "Goa", href: "/destinations/goa" },
    ],
  },
  { name: "Visa Services", href: "/visa-services" },
  { name: "Corporate Travel", href: "/corporate-travel" },
  { name: "Insights", href: "/insights" },
  { name: "Contact", href: "/contact" },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  return (
    <header
      id="site-header"
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        backgroundColor: isScrolled ? "rgba(255,255,255,0.97)" : "transparent",
        borderBottom: isScrolled ? "1px solid var(--color-medium-grey)" : "1px solid transparent",
        boxShadow: isScrolled ? "var(--shadow-sm)" : "none",
      }}
    >
      <div className="container-welkin">
        <nav className="flex items-center justify-between" style={{ height: isScrolled ? "72px" : "88px", transition: "height 0.3s ease" }}>
          {/* Logo */}
          <Link href="/" id="logo" className="flex items-center gap-3 shrink-0">
            <div
              style={{
                width: "40px",
                height: "40px",
                borderRadius: "var(--radius-md)",
                backgroundColor: "var(--color-navy-800)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "var(--color-gold-400)",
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
                  color: isScrolled ? "var(--color-navy-800)" : "#ffffff",
                  transition: "color 0.3s ease",
                  display: "block",
                  lineHeight: 1.2,
                }}
              >
                Welkin
              </span>
              <span
                style={{
                  fontFamily: "var(--font-sans)",
                  fontWeight: 400,
                  fontSize: "var(--font-size-xs)",
                  color: isScrolled ? "var(--color-body-grey)" : "rgba(255,255,255,0.75)",
                  transition: "color 0.3s ease",
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  display: "block",
                  lineHeight: 1.2,
                }}
              >
                International Travels
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {navigation.map((item) => (
              <div
                key={item.name}
                className="relative"
                onMouseEnter={() => item.children && setActiveDropdown(item.name)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <Link
                  href={item.href}
                  id={`nav-${item.name.toLowerCase().replace(/\s+/g, "-")}`}
                  className="inline-flex items-center gap-1 transition-colors duration-200"
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: "var(--font-size-sm)",
                    fontWeight: 500,
                    color: isScrolled ? "var(--color-charcoal)" : "rgba(255,255,255,0.9)",
                    padding: "var(--spacing-2) var(--spacing-3)",
                    borderRadius: "var(--radius-md)",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = isScrolled ? "var(--color-navy-600)" : "#ffffff";
                    e.currentTarget.style.backgroundColor = isScrolled ? "var(--color-navy-50)" : "rgba(255,255,255,0.1)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = isScrolled ? "var(--color-charcoal)" : "rgba(255,255,255,0.9)";
                    e.currentTarget.style.backgroundColor = "transparent";
                  }}
                >
                  {item.name}
                  {item.children && (
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" style={{ opacity: 0.6 }}>
                      <path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                </Link>

                {/* Dropdown */}
                {item.children && activeDropdown === item.name && (
                  <div
                    style={{
                      position: "absolute",
                      top: "100%",
                      left: 0,
                      minWidth: "220px",
                      backgroundColor: "#ffffff",
                      border: "1px solid var(--color-medium-grey)",
                      borderRadius: "var(--radius-lg)",
                      boxShadow: "var(--shadow-lg)",
                      padding: "var(--spacing-2)",
                      animation: "fadeIn 0.15s ease-out",
                    }}
                  >
                    {item.children.map((child) => (
                      <Link
                        key={child.name}
                        href={child.href}
                        id={`nav-dropdown-${child.name.toLowerCase().replace(/\s+/g, "-")}`}
                        className="block transition-colors duration-150"
                        style={{
                          padding: "var(--spacing-2) var(--spacing-3)",
                          fontSize: "var(--font-size-sm)",
                          color: "var(--color-charcoal)",
                          borderRadius: "var(--radius-md)",
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.backgroundColor = "var(--color-navy-50)";
                          e.currentTarget.style.color = "var(--color-navy-700)";
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.backgroundColor = "transparent";
                          e.currentTarget.style.color = "var(--color-charcoal)";
                        }}
                      >
                        {child.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Desktop CTA */}
          <Link
            href="/contact"
            id="header-cta"
            className="hidden lg:inline-flex items-center transition-all duration-200"
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: "var(--font-size-sm)",
              fontWeight: 600,
              padding: "var(--spacing-2) var(--spacing-5)",
              borderRadius: "var(--radius-md)",
              backgroundColor: "var(--color-gold-500)",
              color: "#ffffff",
              letterSpacing: "0.01em",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = "var(--color-gold-600)";
              e.currentTarget.style.transform = "translateY(-1px)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "var(--color-gold-500)";
              e.currentTarget.style.transform = "translateY(0)";
            }}
          >
            Free Consultation
          </Link>

          {/* Mobile Menu Toggle */}
          <button
            id="mobile-menu-toggle"
            className="lg:hidden flex flex-col justify-center items-center gap-1.5"
            style={{
              width: "40px",
              height: "40px",
              borderRadius: "var(--radius-md)",
              border: "none",
              background: "transparent",
              cursor: "pointer",
            }}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle navigation menu"
            aria-expanded={isMobileMenuOpen}
          >
            <span
              style={{
                width: "22px",
                height: "2px",
                backgroundColor: isScrolled ? "var(--color-charcoal)" : "#ffffff",
                transition: "all 0.3s ease",
                transform: isMobileMenuOpen ? "rotate(45deg) translate(4px, 4px)" : "none",
              }}
            />
            <span
              style={{
                width: "22px",
                height: "2px",
                backgroundColor: isScrolled ? "var(--color-charcoal)" : "#ffffff",
                transition: "all 0.3s ease",
                opacity: isMobileMenuOpen ? 0 : 1,
              }}
            />
            <span
              style={{
                width: "22px",
                height: "2px",
                backgroundColor: isScrolled ? "var(--color-charcoal)" : "#ffffff",
                transition: "all 0.3s ease",
                transform: isMobileMenuOpen ? "rotate(-45deg) translate(4px, -4px)" : "none",
              }}
            />
          </button>
        </nav>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div
          id="mobile-menu"
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: "#ffffff",
            zIndex: 40,
            overflowY: "auto",
            paddingTop: "88px",
          }}
        >
          <div className="container-welkin" style={{ paddingTop: "var(--spacing-8)", paddingBottom: "var(--spacing-8)" }}>
            {navigation.map((item) => (
              <div key={item.name} style={{ borderBottom: "1px solid var(--color-medium-grey)" }}>
                <Link
                  href={item.href}
                  onClick={() => !item.children && setIsMobileMenuOpen(false)}
                  style={{
                    display: "block",
                    padding: "var(--spacing-4) 0",
                    fontFamily: "var(--font-sans)",
                    fontSize: "var(--font-size-lg)",
                    fontWeight: 500,
                    color: "var(--color-navy-800)",
                  }}
                >
                  {item.name}
                </Link>
                {item.children && (
                  <div style={{ paddingLeft: "var(--spacing-4)", paddingBottom: "var(--spacing-3)" }}>
                    {item.children.map((child) => (
                      <Link
                        key={child.name}
                        href={child.href}
                        onClick={() => setIsMobileMenuOpen(false)}
                        style={{
                          display: "block",
                          padding: "var(--spacing-2) 0",
                          fontSize: "var(--font-size-sm)",
                          color: "var(--color-body-grey)",
                        }}
                      >
                        {child.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div style={{ marginTop: "var(--spacing-8)" }}>
              <Link
                href="/contact"
                onClick={() => setIsMobileMenuOpen(false)}
                style={{
                  display: "block",
                  textAlign: "center",
                  padding: "var(--spacing-4)",
                  borderRadius: "var(--radius-md)",
                  backgroundColor: "var(--color-gold-500)",
                  color: "#ffffff",
                  fontWeight: 600,
                  fontSize: "var(--font-size-base)",
                }}
              >
                Book Free Consultation
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Keyframe for dropdown */}
      <style jsx global>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-4px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </header>
  );
}
