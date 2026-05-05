import Link from "next/link";

export function Footer() {
  return (
    <footer
      style={{
        borderTop: "1px solid #E5E2DB",
        backgroundColor: "var(--color-surface)",
        padding: "48px 24px 36px",
      }}
    >
      <div
        style={{
          maxWidth: 1160,
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
          gap: 40,
        }}
      >
        <div>
          <p
            style={{
              fontFamily: "var(--font-serif)",
              fontSize: "1.125rem",
              marginBottom: 8,
              color: "var(--color-fg)",
            }}
          >
            Happy Plants
          </p>
          <p style={{ fontSize: "0.8125rem", color: "var(--color-muted)", lineHeight: 1.6 }}>
            The single destination for<br />the entire vegan world.
          </p>
        </div>

        <div>
          <p
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.6875rem",
              color: "var(--color-muted)",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              marginBottom: 16,
            }}
          >
            Discover
          </p>
          {["Restaurants", "Beauty", "Clothing", "Recipes"].map((l) => (
            <p key={l} style={{ marginBottom: 10 }}>
              <Link
                href={`/${l.toLowerCase()}`}
                style={{ fontSize: "0.875rem", color: "var(--color-muted)", textDecoration: "none" }}
              >
                {l}
              </Link>
            </p>
          ))}
        </div>

        <div>
          <p
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.6875rem",
              color: "var(--color-muted)",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              marginBottom: 16,
            }}
          >
            For Businesses
          </p>
          {["Claim your listing", "Advertise", "Partner with us"].map((l) => (
            <p key={l} style={{ marginBottom: 10 }}>
              <Link
                href="/business"
                style={{ fontSize: "0.875rem", color: "var(--color-muted)", textDecoration: "none" }}
              >
                {l}
              </Link>
            </p>
          ))}
        </div>

        <div>
          <p
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.6875rem",
              color: "var(--color-muted)",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              marginBottom: 16,
            }}
          >
            Company
          </p>
          {["About", "Blog", "Careers", "Contact"].map((l) => (
            <p key={l} style={{ marginBottom: 10 }}>
              <Link
                href={`/${l.toLowerCase()}`}
                style={{ fontSize: "0.875rem", color: "var(--color-muted)", textDecoration: "none" }}
              >
                {l}
              </Link>
            </p>
          ))}
        </div>
      </div>

      <div
        style={{
          maxWidth: 1160,
          margin: "40px auto 0",
          paddingTop: 24,
          borderTop: "1px solid #E5E2DB",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 12,
        }}
      >
        <p style={{ fontSize: "0.75rem", color: "var(--color-muted)", fontFamily: "var(--font-mono)" }}>
          © 2026 Happy Plants. All rights reserved.
        </p>
        <p style={{ fontSize: "0.75rem", color: "var(--color-muted)" }}>
          Every listing is verified. No greenwashing.
        </p>
      </div>
    </footer>
  );
}
