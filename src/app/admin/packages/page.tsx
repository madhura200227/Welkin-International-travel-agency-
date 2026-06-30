import Link from "next/link";

export const metadata = {
  title: "Manage Packages | Welkin CMS",
};

export default function AdminPackagesPage() {
  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "var(--spacing-8)" }}>
        <div>
          <h1 style={{ fontFamily: "var(--font-serif)", fontSize: "var(--font-size-2xl)", color: "var(--color-navy-800)" }}>
            Holiday Packages
          </h1>
          <p style={{ color: "var(--color-body-grey)", fontSize: "var(--font-size-sm)", marginTop: "var(--spacing-1)" }}>
            Manage travel packages, itineraries, and pricing.
          </p>
        </div>
        <button
          style={{
            padding: "var(--spacing-2) var(--spacing-4)",
            backgroundColor: "var(--color-gold-500)",
            color: "#ffffff",
            fontWeight: 600,
            fontSize: "var(--font-size-sm)",
            border: "none",
            borderRadius: "var(--radius-md)",
            cursor: "pointer",
          }}
        >
          Create Package
        </button>
      </div>

      <div style={{ backgroundColor: "#ffffff", borderRadius: "var(--radius-lg)", border: "1px solid var(--color-medium-grey)", overflow: "hidden" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ backgroundColor: "var(--color-soft-grey)", borderBottom: "1px solid var(--color-medium-grey)", textAlign: "left" }}>
              <th style={{ padding: "var(--spacing-4) var(--spacing-6)", fontSize: "var(--font-size-xs)", fontWeight: 600, color: "var(--color-charcoal)", textTransform: "uppercase", letterSpacing: "0.05em" }}>Package Name</th>
              <th style={{ padding: "var(--spacing-4) var(--spacing-6)", fontSize: "var(--font-size-xs)", fontWeight: 600, color: "var(--color-charcoal)", textTransform: "uppercase", letterSpacing: "0.05em" }}>Destination</th>
              <th style={{ padding: "var(--spacing-4) var(--spacing-6)", fontSize: "var(--font-size-xs)", fontWeight: 600, color: "var(--color-charcoal)", textTransform: "uppercase", letterSpacing: "0.05em" }}>Price</th>
              <th style={{ padding: "var(--spacing-4) var(--spacing-6)", fontSize: "var(--font-size-xs)", fontWeight: 600, color: "var(--color-charcoal)", textTransform: "uppercase", letterSpacing: "0.05em" }}>Status</th>
              <th style={{ padding: "var(--spacing-4) var(--spacing-6)", fontSize: "var(--font-size-xs)", fontWeight: 600, color: "var(--color-charcoal)", textTransform: "uppercase", letterSpacing: "0.05em", textAlign: "right" }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {[
              { name: "Best of Europe Highlights", destination: "Europe", duration: "10D/9N", price: "₹1,85,000", status: "Active" },
              { name: "Mesmerizing Maldives", destination: "Maldives", duration: "5D/4N", price: "₹95,000", status: "Active" },
              { name: "Fascinating Bali", destination: "Indonesia", duration: "7D/6N", price: "₹65,000", status: "Draft" },
              { name: "Dubai Extravaganza", destination: "UAE", duration: "6D/5N", price: "₹55,000", status: "Active" },
            ].map((pkg, i) => (
              <tr key={i} style={{ borderBottom: i === 3 ? "none" : "1px solid var(--color-medium-grey)" }}>
                <td style={{ padding: "var(--spacing-4) var(--spacing-6)" }}>
                  <div>
                    <p style={{ fontSize: "var(--font-size-sm)", fontWeight: 600, color: "var(--color-navy-800)" }}>{pkg.name}</p>
                    <p style={{ fontSize: "var(--font-size-xs)", color: "var(--color-body-grey)" }}>{pkg.duration}</p>
                  </div>
                </td>
                <td style={{ padding: "var(--spacing-4) var(--spacing-6)", fontSize: "var(--font-size-sm)", color: "var(--color-charcoal)" }}>{pkg.destination}</td>
                <td style={{ padding: "var(--spacing-4) var(--spacing-6)", fontSize: "var(--font-size-sm)", color: "var(--color-charcoal)", fontWeight: 500 }}>{pkg.price}</td>
                <td style={{ padding: "var(--spacing-4) var(--spacing-6)" }}>
                  <span style={{ padding: "4px 8px", borderRadius: "4px", fontSize: "10px", fontWeight: 600, textTransform: "uppercase", backgroundColor: pkg.status === "Active" ? "var(--color-emerald-50)" : "var(--color-soft-grey)", color: pkg.status === "Active" ? "var(--color-emerald-700)" : "var(--color-charcoal)" }}>
                    {pkg.status}
                  </span>
                </td>
                <td style={{ padding: "var(--spacing-4) var(--spacing-6)", textAlign: "right" }}>
                  <button style={{ background: "none", border: "none", color: "var(--color-navy-600)", fontSize: "var(--font-size-sm)", fontWeight: 500, cursor: "pointer", marginRight: "var(--spacing-3)" }}>Edit</button>
                  <button style={{ background: "none", border: "none", color: "#e11d48", fontSize: "var(--font-size-sm)", fontWeight: 500, cursor: "pointer" }}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
