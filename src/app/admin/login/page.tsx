import { signIn } from "@/auth";

export default function AdminLoginPage() {
  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", backgroundColor: "var(--color-navy-900)" }}>
      <div style={{ width: "100%", maxWidth: "400px", padding: "var(--spacing-8)", backgroundColor: "#ffffff", borderRadius: "var(--radius-lg)", boxShadow: "var(--shadow-xl)" }}>
        <div style={{ textAlign: "center", marginBottom: "var(--spacing-8)" }}>
          <div style={{ width: "48px", height: "48px", borderRadius: "var(--radius-md)", backgroundColor: "var(--color-gold-500)", color: "#ffffff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "var(--font-size-2xl)", fontWeight: 700, margin: "0 auto var(--spacing-4)" }}>
            W
          </div>
          <h1 style={{ fontSize: "var(--font-size-2xl)", color: "var(--color-navy-800)", marginBottom: "var(--spacing-2)" }}>Admin Login</h1>
          <p style={{ fontSize: "var(--font-size-sm)", color: "var(--color-body-grey)" }}>Sign in to manage Welkin International Travels.</p>
        </div>

        <form
          action={async (formData) => {
            "use server";
            await signIn("credentials", formData);
          }}
          style={{ display: "flex", flexDirection: "column", gap: "var(--spacing-4)" }}
        >
          <div>
            <label htmlFor="email" style={{ display: "block", fontSize: "var(--font-size-sm)", fontWeight: 500, color: "var(--color-navy-800)", marginBottom: "var(--spacing-2)" }}>Email</label>
            <input
              id="email"
              name="email"
              type="email"
              required
              defaultValue="admin@welkintravels.com"
              style={{ width: "100%", padding: "var(--spacing-3)", border: "1px solid var(--color-medium-grey)", borderRadius: "var(--radius-md)", fontSize: "var(--font-size-sm)" }}
            />
          </div>
          <div>
            <label htmlFor="password" style={{ display: "block", fontSize: "var(--font-size-sm)", fontWeight: 500, color: "var(--color-navy-800)", marginBottom: "var(--spacing-2)" }}>Password</label>
            <input
              id="password"
              name="password"
              type="password"
              required
              defaultValue="admin123"
              style={{ width: "100%", padding: "var(--spacing-3)", border: "1px solid var(--color-medium-grey)", borderRadius: "var(--radius-md)", fontSize: "var(--font-size-sm)" }}
            />
          </div>
          <button
            type="submit"
            style={{ marginTop: "var(--spacing-4)", padding: "var(--spacing-3)", backgroundColor: "var(--color-gold-500)", color: "#ffffff", fontWeight: 600, border: "none", borderRadius: "var(--radius-md)", cursor: "pointer", transition: "background-color 0.2s" }}
          >
            Sign In
          </button>
        </form>
      </div>
    </div>
  );
}
