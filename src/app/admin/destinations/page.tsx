import Link from "next/link";

export const metadata = {
  title: "Manage Destinations | Welkin CMS",
};

export default function AdminDestinationsPage() {
  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "var(--spacing-8)" }}>
        <div>
          <h1 style={{ fontFamily: "var(--font-serif)", fontSize: "var(--font-size-2xl)", color: "var(--color-navy-800)" }}>
            Destinations
          </h1>
          <p style={{ color: "var(--color-body-grey)", fontSize: "var(--font-size-sm)", marginTop: "var(--spacing-1)" }}>
            Manage travel destinations across the globe.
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
          Add Destination
        </button>
      </div>

      <div style={{ backgroundColor: "#ffffff", borderRadius: "var(--radius-lg)", border: "1px solid var(--color-medium-grey)", overflow: "hidden" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ backgroundColor: "var(--color-soft-grey)", borderBottom: "1px solid var(--color-medium-grey)", textAlign: "left" }}>
              <th style={{ padding: "var(--spacing-4) var(--spacing-6)", fontSize: "var(--font-size-xs)", fontWeight: 600, color: "var(--color-charcoal)", textTransform: "uppercase", letterSpacing: "0.05em" }}>Destination</th>
              <th style={{ padding: "var(--spacing-4) var(--spacing-6)", fontSize: "var(--font-size-xs)", fontWeight: 600, color: "var(--color-charcoal)", textTransform: "uppercase", letterSpacing: "0.05em" }}>Region</th>
              <th style={{ padding: "var(--spacing-4) var(--spacing-6)", fontSize: "var(--font-size-xs)", fontWeight: 600, color: "var(--color-charcoal)", textTransform: "uppercase", letterSpacing: "0.05em" }}>Status</th>
              <th style={{ padding: "var(--spacing-4) var(--spacing-6)", fontSize: "var(--font-size-xs)", fontWeight: 600, color: "var(--color-charcoal)", textTransform: "uppercase", letterSpacing: "0.05em", textAlign: "right" }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {[
              { name: "Dubai", country: "United Arab Emirates", region: "Middle East", status: "Active" },
              { name: "Singapore", country: "Singapore", region: "Southeast Asia", status: "Active" },
              { name: "Bali", country: "Indonesia", region: "Southeast Asia", status: "Active" },
              { name: "Paris", country: "France", region: "Europe", status: "Inactive" },
            ].map((dest, i) => (
              <tr key={i} style={{ borderBottom: i === 3 ? "none" : "1px solid var(--color-medium-grey)" }}>
                <td style={{ padding: "var(--spacing-4) var(--spacing-6)" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "var(--spacing-3)" }}>
                    <div style={{ width: "40px", height: "40px", borderRadius: "var(--radius-sm)", backgroundColor: "var(--color-soft-grey)", overflow: "hidden" }}>
                      <img src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=100&q=80" alt={dest.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                    </div>
                    <div>
                      <p style={{ fontSize: "var(--font-size-sm)", fontWeight: 600, color: "var(--color-navy-800)" }}>{dest.name}</p>
                      <p style={{ fontSize: "var(--font-size-xs)", color: "var(--color-body-grey)" }}>{dest.country}</p>
                    </div>
                  </div>
                </td>
                <td style={{ padding: "var(--spacing-4) var(--spacing-6)", fontSize: "var(--font-size-sm)", color: "var(--color-charcoal)" }}>{dest.region}</td>
                <td style={{ padding: "var(--spacing-4) var(--spacing-6)" }}>
                  <span style={{ padding: "4px 8px", borderRadius: "4px", fontSize: "10px", fontWeight: 600, textTransform: "uppercase", backgroundColor: dest.status === "Active" ? "var(--color-emerald-50)" : "var(--color-medium-grey)", color: dest.status === "Active" ? "var(--color-emerald-700)" : "var(--color-charcoal)" }}>
                    {dest.status}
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
