import Link from "next/link";
import { auth, signOut } from "@/auth";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await auth();

  // If there's no session, it means we are either on the login page or the middleware didn't run properly.
  // The middleware handles redirecting unauthenticated users from /admin routes.
  if (!session) {
    return <>{children}</>;
  }

  return (
    <div style={{ display: "flex", minHeight: "100vh", backgroundColor: "var(--color-navy-50)" }}>
      {/* Sidebar Navigation */}
      <aside
        style={{
          width: "260px",
          backgroundColor: "var(--color-navy-900)",
          color: "#ffffff",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <div style={{ padding: "var(--spacing-6)", borderBottom: "1px solid rgba(255,255,255,0.1)" }}>
          <h2 style={{ fontFamily: "var(--font-serif)", fontSize: "var(--font-size-xl)", color: "var(--color-gold-400)" }}>
            Welkin CMS
          </h2>
          <p style={{ fontSize: "var(--font-size-xs)", color: "rgba(255,255,255,0.5)", marginTop: "var(--spacing-1)" }}>
            Admin Dashboard
          </p>
        </div>

        <nav style={{ flex: 1, padding: "var(--spacing-6) 0" }}>
          <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
            {[
              { label: "Dashboard", href: "/admin", icon: "M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" },
              { label: "Holiday Packages", href: "/admin/packages", icon: "M22 12h-4l-3 9L9 3l-3 9H2" },
              { label: "Destinations", href: "/admin/destinations", icon: "M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" },
              { label: "Leads & Inquiries", href: "/admin/leads", icon: "M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" },
              { label: "Visa Requests", href: "/admin/visas", icon: "M4 22h14a2 2 0 0 0 2-2V7.5L14.5 2H6a2 2 0 0 0-2 2v4" },
              { label: "Blog & Content", href: "/admin/blog", icon: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" },
              { label: "Testimonials", href: "/admin/testimonials", icon: "M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" },
            ].map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "var(--spacing-3)",
                    padding: "var(--spacing-3) var(--spacing-6)",
                    color: "rgba(255,255,255,0.7)",
                    textDecoration: "none",
                    fontFamily: "var(--font-sans)",
                    fontSize: "var(--font-size-sm)",
                    fontWeight: 500,
                    transition: "all 0.2s",
                  }}
                  className="hover:bg-navy-800 hover:text-white"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d={item.icon} />
                  </svg>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div style={{ padding: "var(--spacing-6)", borderTop: "1px solid rgba(255,255,255,0.1)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "var(--spacing-3)", marginBottom: "var(--spacing-4)" }}>
            <div style={{ width: "32px", height: "32px", borderRadius: "50%", backgroundColor: "var(--color-gold-500)", display: "flex", alignItems: "center", justifyContent: "center", color: "#ffffff", fontWeight: 600 }}>
              {session.user?.name?.charAt(0) || "A"}
            </div>
            <div>
              <p style={{ fontSize: "var(--font-size-sm)", fontWeight: 600, color: "#ffffff" }}>{session.user?.name}</p>
              <p style={{ fontSize: "var(--font-size-xs)", color: "rgba(255,255,255,0.5)" }}>{(session.user as any)?.role}</p>
            </div>
          </div>
          
          {/* Note: Server actions must be used in a form for proper execution in App Router components */}
          <form
            action={async () => {
              "use server";
              await signOut();
            }}
          >
            <button
              type="submit"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "var(--spacing-2)",
                width: "100%",
                padding: "var(--spacing-2) var(--spacing-3)",
                backgroundColor: "transparent",
                border: "1px solid rgba(255,255,255,0.2)",
                borderRadius: "var(--radius-md)",
                color: "#ffffff",
                fontSize: "var(--font-size-xs)",
                cursor: "pointer",
                transition: "background-color 0.2s",
              }}
              className="hover:bg-navy-800"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                <polyline points="16 17 21 12 16 7" />
                <line x1="21" y1="12" x2="9" y2="12" />
              </svg>
              Sign Out
            </button>
          </form>
        </div>
      </aside>

      {/* Main Content Area */}
      <main style={{ flex: 1, display: "flex", flexDirection: "column", minHeight: "100vh" }}>
        {/* Top Header */}
        <header
          style={{
            height: "64px",
            backgroundColor: "#ffffff",
            borderBottom: "1px solid var(--color-medium-grey)",
            display: "flex",
            alignItems: "center",
            padding: "0 var(--spacing-8)",
            justifyContent: "space-between",
          }}
        >
          <div style={{ fontFamily: "var(--font-sans)", fontSize: "var(--font-size-sm)", color: "var(--color-body-grey)", fontWeight: 500 }}>
            {new Date().toLocaleDateString("en-US", { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </div>
          <div style={{ display: "flex", gap: "var(--spacing-4)" }}>
            <Link
              href="/"
              target="_blank"
              style={{
                fontSize: "var(--font-size-xs)",
                color: "var(--color-navy-600)",
                textDecoration: "underline",
              }}
            >
              View Live Website
            </Link>
          </div>
        </header>

        {/* Page Content */}
        <div style={{ padding: "var(--spacing-8)", flex: 1, overflowY: "auto" }}>
          {children}
        </div>
      </main>
    </div>
  );
}
