import { auth } from "@/auth";

export const metadata = {
  title: "Admin Dashboard | Welkin CMS",
};

export default async function AdminDashboardPage() {
  const session = await auth();

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "var(--spacing-8)" }}>
        <div>
          <h1 style={{ fontFamily: "var(--font-serif)", fontSize: "var(--font-size-3xl)", color: "var(--color-navy-800)", marginBottom: "var(--spacing-2)" }}>
            Welcome back, {session?.user?.name || "Admin"}
          </h1>
          <p style={{ color: "var(--color-body-grey)", fontSize: "var(--font-size-sm)" }}>
            Here&apos;s what&apos;s happening across your platform today.
          </p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {[
          { label: "New Inquiries", value: "12", change: "+3 today", trend: "up" },
          { label: "Active Packages", value: "48", change: "2 pending review", trend: "neutral" },
          { label: "Visa Requests", value: "24", change: "+5 this week", trend: "up" },
          { label: "Total Views", value: "2.4k", change: "+12% vs last week", trend: "up" },
        ].map((stat, i) => (
          <div key={i} style={{ backgroundColor: "#ffffff", padding: "var(--spacing-6)", borderRadius: "var(--radius-lg)", border: "1px solid var(--color-medium-grey)" }}>
            <p style={{ fontSize: "var(--font-size-sm)", color: "var(--color-body-grey)", fontWeight: 500, marginBottom: "var(--spacing-2)" }}>{stat.label}</p>
            <div style={{ display: "flex", alignItems: "baseline", gap: "var(--spacing-3)", marginBottom: "var(--spacing-2)" }}>
              <span style={{ fontSize: "var(--font-size-3xl)", fontWeight: 700, color: "var(--color-navy-800)" }}>{stat.value}</span>
            </div>
            <p style={{ fontSize: "var(--font-size-xs)", color: stat.trend === "up" ? "var(--color-emerald-600)" : "var(--color-body-grey)", fontWeight: 500 }}>
              {stat.change}
            </p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Inquiries */}
        <div style={{ backgroundColor: "#ffffff", borderRadius: "var(--radius-lg)", border: "1px solid var(--color-medium-grey)", overflow: "hidden" }}>
          <div style={{ padding: "var(--spacing-5) var(--spacing-6)", borderBottom: "1px solid var(--color-medium-grey)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <h3 style={{ fontSize: "var(--font-size-base)", fontWeight: 600, color: "var(--color-navy-800)" }}>Recent Inquiries</h3>
            <button style={{ fontSize: "var(--font-size-xs)", color: "var(--color-navy-600)", fontWeight: 500, background: "none", border: "none", cursor: "pointer" }}>View All</button>
          </div>
          <div style={{ padding: "0 var(--spacing-6)" }}>
            {[
              { name: "Rahul Sharma", type: "Holiday Package", date: "2 hours ago", status: "New" },
              { name: "Anjali Deshmukh", type: "Visa Assistance", date: "4 hours ago", status: "In Progress" },
              { name: "Priya Kulkarni", type: "Corporate Travel", date: "5 hours ago", status: "New" },
              { name: "Suresh Patil", type: "Flight Booking", date: "1 day ago", status: "Contacted" },
            ].map((inq, i) => (
              <div key={i} style={{ padding: "var(--spacing-4) 0", borderBottom: i === 3 ? "none" : "1px solid var(--color-medium-grey)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <p style={{ fontSize: "var(--font-size-sm)", fontWeight: 600, color: "var(--color-charcoal)" }}>{inq.name}</p>
                  <p style={{ fontSize: "var(--font-size-xs)", color: "var(--color-body-grey)" }}>{inq.type} · {inq.date}</p>
                </div>
                <span style={{ padding: "4px 8px", borderRadius: "4px", fontSize: "10px", fontWeight: 600, textTransform: "uppercase", backgroundColor: inq.status === "New" ? "var(--color-emerald-50)" : "var(--color-navy-50)", color: inq.status === "New" ? "var(--color-emerald-700)" : "var(--color-navy-700)" }}>
                  {inq.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div style={{ backgroundColor: "#ffffff", borderRadius: "var(--radius-lg)", border: "1px solid var(--color-medium-grey)", overflow: "hidden" }}>
          <div style={{ padding: "var(--spacing-5) var(--spacing-6)", borderBottom: "1px solid var(--color-medium-grey)" }}>
            <h3 style={{ fontSize: "var(--font-size-base)", fontWeight: 600, color: "var(--color-navy-800)" }}>Quick Actions</h3>
          </div>
          <div style={{ padding: "var(--spacing-6)", display: "flex", flexDirection: "column", gap: "var(--spacing-3)" }}>
            <button style={{ display: "flex", alignItems: "center", gap: "var(--spacing-3)", padding: "var(--spacing-4)", width: "100%", backgroundColor: "var(--color-soft-grey)", border: "1px solid var(--color-medium-grey)", borderRadius: "var(--radius-md)", cursor: "pointer", transition: "all 0.2s" }} className="hover:border-navy-400">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--color-navy-600)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14M5 12h14"/></svg>
              <span style={{ fontSize: "var(--font-size-sm)", fontWeight: 500, color: "var(--color-charcoal)" }}>Create New Holiday Package</span>
            </button>
            <button style={{ display: "flex", alignItems: "center", gap: "var(--spacing-3)", padding: "var(--spacing-4)", width: "100%", backgroundColor: "var(--color-soft-grey)", border: "1px solid var(--color-medium-grey)", borderRadius: "var(--radius-md)", cursor: "pointer", transition: "all 0.2s" }} className="hover:border-navy-400">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--color-navy-600)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
              <span style={{ fontSize: "var(--font-size-sm)", fontWeight: 500, color: "var(--color-charcoal)" }}>Send Mass Email (Newsletter)</span>
            </button>
            <button style={{ display: "flex", alignItems: "center", gap: "var(--spacing-3)", padding: "var(--spacing-4)", width: "100%", backgroundColor: "var(--color-soft-grey)", border: "1px solid var(--color-medium-grey)", borderRadius: "var(--radius-md)", cursor: "pointer", transition: "all 0.2s" }} className="hover:border-navy-400">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--color-navy-600)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
              <span style={{ fontSize: "var(--font-size-sm)", fontWeight: 500, color: "var(--color-charcoal)" }}>Update SEO Settings</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
