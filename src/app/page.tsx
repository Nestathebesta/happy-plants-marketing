import Link from "next/link";
import { CategoryCard } from "@/components/CategoryCard";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";

const CATEGORIES = [
  {
    label: "Restaurants",
    tag: "Food & Dining",
    desc: "Find verified vegan restaurants near you. Filter by cuisine, rating, or price — every listing is vetted.",
    icon: "🌱",
    href: "/restaurants",
  },
  {
    label: "Beauty",
    tag: "Cruelty-Free",
    desc: "Shop certified cruelty-free and vegan skincare, makeup, and personal care from brands that actually qualify.",
    icon: "🌸",
    href: "/beauty",
  },
  {
    label: "Clothing",
    tag: "Sustainable Fashion",
    desc: "Discover ethical and vegan clothing brands — no wool, no leather, no compromise on style.",
    icon: "🧵",
    href: "/clothing",
  },
  {
    label: "Grocery",
    tag: "Coming Soon",
    desc: "Plant-based pantry staples, snacks, and supplements from brands you can trust.",
    icon: "🥦",
    href: "/grocery",
    comingSoon: true,
  },
];

const PROOF_ITEMS = [
  { stat: "3.1M", label: "displaced users from abillion's shutdown — looking for a new home" },
  { stat: "60%", label: "of US households bought plant-based foods in 2025" },
  { stat: "260K+", label: "restaurant listings on HappyCow — none with commerce capability" },
  { stat: "1", label: "verified multi-category vegan marketplace with transactions. This one." },
];

const HOW_IT_WORKS = [
  {
    n: "01",
    title: "Search your category",
    desc: "Restaurants, beauty, clothing, grocery — all in one search, not four different apps.",
  },
  {
    n: "02",
    title: "Every listing is verified",
    desc: "We credential every business before they appear. No self-reported greenwashing.",
  },
  {
    n: "03",
    title: "Order, book, or buy",
    desc: "Discovery leads directly to action. Order food, reserve a table, or checkout on-platform.",
  },
];

export default function Home() {
  return (
    <>
      <Nav />

      {/* ── Hero ────────────────────────────────────────────────────────── */}
      <section
        style={{
          maxWidth: 1160,
          margin: "0 auto",
          padding: "96px 24px 80px",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 64,
          alignItems: "center",
        }}
      >
        <div>
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              fontFamily: "var(--font-mono)",
              fontSize: "0.6875rem",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "var(--color-accent)",
              backgroundColor: "var(--color-accent-soft)",
              padding: "4px 12px",
              borderRadius: "100px",
              marginBottom: 28,
            }}
          >
            Now in early access
          </span>

          <h1
            style={{
              fontFamily: "var(--font-serif)",
              fontSize: "clamp(2.5rem, 5vw, 3.75rem)",
              fontWeight: 400,
              lineHeight: 1.1,
              letterSpacing: "-0.02em",
              color: "var(--color-fg)",
              margin: "0 0 24px",
            }}
          >
            The only place to find,{" "}
            <em style={{ fontStyle: "italic", color: "var(--color-accent)" }}>trust</em>, and buy
            from the entire vegan world.
          </h1>

          <p
            style={{
              fontSize: "1.0625rem",
              color: "var(--color-muted)",
              lineHeight: 1.65,
              maxWidth: 480,
              margin: "0 0 40px",
            }}
          >
            Happy Plants is the verified vegan marketplace — restaurants, beauty, clothing, and
            grocery in one app. Every listing credentialed. No greenwashing.
          </p>

          <div style={{ display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap" }}>
            <Link
              href="/join"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                backgroundColor: "var(--color-accent)",
                color: "#fff",
                fontSize: "0.9375rem",
                fontWeight: 500,
                padding: "13px 28px",
                borderRadius: "var(--radius)",
                textDecoration: "none",
                transition: "opacity 0.15s",
              }}
            >
              Get early access
            </Link>
            <Link
              href="/restaurants"
              style={{
                fontSize: "0.9rem",
                color: "var(--color-muted)",
                textDecoration: "none",
                display: "flex",
                alignItems: "center",
                gap: 4,
              }}
            >
              Browse restaurants →
            </Link>
          </div>

          <p
            style={{
              marginTop: 24,
              fontSize: "0.8125rem",
              color: "var(--color-muted)",
              fontFamily: "var(--font-mono)",
              letterSpacing: "0.02em",
            }}
          >
            Free for consumers. Launching in Austin, Chicago & LA.
          </p>
        </div>

        {/* Hero visual */}
        <div
          style={{
            position: "relative",
            height: 480,
            backgroundColor: "var(--color-accent-soft)",
            borderRadius: 16,
            overflow: "hidden",
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "center",
          }}
        >
          {/* Abstract botanical accent */}
          <svg
            viewBox="0 0 480 480"
            style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.18 }}
            aria-hidden
          >
            <circle cx="240" cy="240" r="200" fill="#7B5CF0" />
            <circle cx="380" cy="100" r="120" fill="#7B5CF0" />
            <circle cx="80" cy="380" r="100" fill="#7B5CF0" />
          </svg>

          {/* Mock search card */}
          <div
            style={{
              position: "relative",
              width: "85%",
              marginBottom: 40,
              backgroundColor: "#fff",
              borderRadius: 12,
              padding: "20px 22px",
              boxShadow: "0 8px 40px rgba(123,92,240,0.12), 0 1px 4px rgba(26,25,22,0.06)",
            }}
          >
            <p
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.6875rem",
                color: "var(--color-accent)",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                marginBottom: 12,
              }}
            >
              Verified listing
            </p>
            <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 14 }}>
              <div
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: 8,
                  backgroundColor: "var(--color-accent-soft)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "1.5rem",
                }}
              >
                🌱
              </div>
              <div>
                <p style={{ fontSize: "0.9375rem", fontWeight: 500, margin: 0 }}>
                  The Green Table
                </p>
                <p style={{ fontSize: "0.8125rem", color: "var(--color-muted)", margin: "2px 0 0" }}>
                  Austin, TX · Plant-Based American
                </p>
              </div>
              <span
                style={{
                  marginLeft: "auto",
                  backgroundColor: "var(--color-accent-soft)",
                  color: "var(--color-accent)",
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.6875rem",
                  padding: "3px 8px",
                  borderRadius: 4,
                  letterSpacing: "0.04em",
                }}
              >
                ✓ Verified
              </span>
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <span
                style={{
                  fontSize: "0.75rem",
                  backgroundColor: "var(--color-surface)",
                  color: "var(--color-muted)",
                  padding: "4px 10px",
                  borderRadius: 4,
                }}
              >
                Order now
              </span>
              <span
                style={{
                  fontSize: "0.75rem",
                  backgroundColor: "var(--color-surface)",
                  color: "var(--color-muted)",
                  padding: "4px 10px",
                  borderRadius: 4,
                }}
              >
                Reserve a table
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ── Social proof bar ─────────────────────────────────────────────── */}
      <section
        style={{
          borderTop: "1px solid var(--color-border)",
          borderBottom: "1px solid var(--color-border)",
          backgroundColor: "var(--color-surface)",
          padding: "40px 24px",
        }}
      >
        <div
          style={{
            maxWidth: 1160,
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: 32,
          }}
        >
          {PROOF_ITEMS.map(({ stat, label }) => (
            <div key={stat}>
              <p
                style={{
                  fontFamily: "var(--font-serif)",
                  fontSize: "2.25rem",
                  color: "var(--color-accent)",
                  margin: "0 0 6px",
                  lineHeight: 1,
                }}
              >
                {stat}
              </p>
              <p
                style={{
                  fontSize: "0.8125rem",
                  color: "var(--color-muted)",
                  lineHeight: 1.55,
                  margin: 0,
                }}
              >
                {label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Categories ───────────────────────────────────────────────────── */}
      <section style={{ maxWidth: 1160, margin: "0 auto", padding: "96px 24px" }}>
        <div style={{ marginBottom: 56 }}>
          <p
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.6875rem",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "var(--color-muted)",
              marginBottom: 16,
            }}
          >
            Every category. One app.
          </p>
          <h2
            style={{
              fontFamily: "var(--font-serif)",
              fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)",
              fontWeight: 400,
              letterSpacing: "-0.015em",
              lineHeight: 1.2,
              color: "var(--color-fg)",
              maxWidth: 600,
              margin: 0,
            }}
          >
            Stop searching across 10 apps.{" "}
            <em style={{ fontStyle: "italic" }}>Start here.</em>
          </h2>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
            gap: 20,
          }}
        >
          {CATEGORIES.map((cat) => (
            <CategoryCard key={cat.label} {...cat} />
          ))}
        </div>
      </section>

      {/* ── How it works ─────────────────────────────────────────────────── */}
      <section
        style={{
          backgroundColor: "var(--color-fg)",
          padding: "96px 24px",
        }}
      >
        <div style={{ maxWidth: 1160, margin: "0 auto" }}>
          <p
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.6875rem",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "rgba(252,251,247,0.4)",
              marginBottom: 16,
            }}
          >
            How it works
          </p>
          <h2
            style={{
              fontFamily: "var(--font-serif)",
              fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)",
              fontWeight: 400,
              color: "#FCFBF7",
              marginBottom: 64,
              letterSpacing: "-0.015em",
              lineHeight: 1.2,
              maxWidth: 480,
            }}
          >
            Discovery that actually leads somewhere.
          </h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              gap: 40,
            }}
          >
            {HOW_IT_WORKS.map((step) => (
              <div key={step.n} style={{ borderTop: "1px solid rgba(252,251,247,0.12)", paddingTop: 24 }}>
                <p
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.6875rem",
                    color: "var(--color-accent)",
                    letterSpacing: "0.08em",
                    marginBottom: 16,
                  }}
                >
                  {step.n}
                </p>
                <p
                  style={{
                    fontSize: "1.0625rem",
                    fontWeight: 500,
                    color: "#FCFBF7",
                    marginBottom: 10,
                  }}
                >
                  {step.title}
                </p>
                <p
                  style={{
                    fontSize: "0.875rem",
                    color: "rgba(252,251,247,0.55)",
                    lineHeight: 1.65,
                    margin: 0,
                  }}
                >
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Positioning / Why now ─────────────────────────────────────────── */}
      <section style={{ maxWidth: 1160, margin: "0 auto", padding: "96px 24px" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 80,
            alignItems: "start",
          }}
        >
          <div>
            <p
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.6875rem",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "var(--color-muted)",
                marginBottom: 16,
              }}
            >
              Why now
            </p>
            <h2
              style={{
                fontFamily: "var(--font-serif)",
                fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)",
                fontWeight: 400,
                letterSpacing: "-0.015em",
                lineHeight: 1.2,
                color: "var(--color-fg)",
                margin: "0 0 28px",
              }}
            >
              The vegan discovery space just lost its main player. The timing has never been better.
            </h2>
            <p
              style={{
                fontSize: "0.9375rem",
                color: "var(--color-muted)",
                lineHeight: 1.7,
                maxWidth: 480,
              }}
            >
              abillion — the leading multi-category vegan platform — shut down in March 2026,
              leaving 3.1 million active users with nowhere to go. HappyCow is mid-reboot after a
              new acquisition with uncertain direction. Happy Plants is building the platform these
              users have been waiting for.
            </p>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {[
              {
                label: "Verified listings",
                desc: "Every business is credentialed before it goes live. Not self-reported.",
              },
              {
                label: "Multi-category from day one",
                desc: "Food, beauty, clothing — not just restaurants with a vegan filter tacked on.",
              },
              {
                label: "Built to transact",
                desc: "Order, book, or buy directly in the app. Discovery converts.",
              },
              {
                label: "No greenwashing",
                desc: "Transparent standards for what qualifies. Displayed openly on every listing.",
              },
            ].map((item) => (
              <div
                key={item.label}
                style={{
                  border: "1px solid var(--color-border)",
                  borderRadius: "var(--radius)",
                  padding: "20px 22px",
                  backgroundColor: "#fff",
                }}
              >
                <p
                  style={{
                    fontSize: "0.9375rem",
                    fontWeight: 500,
                    color: "var(--color-fg)",
                    margin: "0 0 4px",
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                  }}
                >
                  <span
                    style={{
                      width: 8,
                      height: 8,
                      borderRadius: "50%",
                      backgroundColor: "var(--color-accent)",
                      flexShrink: 0,
                      display: "inline-block",
                    }}
                  />
                  {item.label}
                </p>
                <p
                  style={{
                    fontSize: "0.8125rem",
                    color: "var(--color-muted)",
                    lineHeight: 1.6,
                    margin: 0,
                    paddingLeft: 16,
                  }}
                >
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── For Businesses ───────────────────────────────────────────────── */}
      <section
        style={{
          backgroundColor: "var(--color-surface)",
          borderTop: "1px solid var(--color-border)",
          borderBottom: "1px solid var(--color-border)",
          padding: "80px 24px",
        }}
      >
        <div style={{ maxWidth: 1160, margin: "0 auto" }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 80,
              alignItems: "center",
            }}
          >
            <div>
              <p
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.6875rem",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: "var(--color-muted)",
                  marginBottom: 16,
                }}
              >
                For businesses
              </p>
              <h2
                style={{
                  fontFamily: "var(--font-serif)",
                  fontSize: "clamp(1.5rem, 3vw, 2.25rem)",
                  fontWeight: 400,
                  letterSpacing: "-0.015em",
                  lineHeight: 1.25,
                  color: "var(--color-fg)",
                  margin: "0 0 20px",
                }}
              >
                Reach customers who are already looking for exactly what you sell.
              </h2>
              <p
                style={{
                  fontSize: "0.9375rem",
                  color: "var(--color-muted)",
                  lineHeight: 1.65,
                  maxWidth: 440,
                  margin: "0 0 36px",
                }}
              >
                Happy Plants connects verified vegan businesses — restaurants, beauty brands, and
                sustainable clothing makers — with a high-intent audience that doesn&apos;t need to
                be convinced. Claim your listing for free.
              </p>
              <Link
                href="/business"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  backgroundColor: "var(--color-accent)",
                  color: "#fff",
                  fontSize: "0.9375rem",
                  fontWeight: 500,
                  padding: "13px 28px",
                  borderRadius: "var(--radius)",
                  textDecoration: "none",
                }}
              >
                Claim your free listing →
              </Link>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {[
                { icon: "📍", title: "Free listing", desc: "Get on the platform at no cost. Upgrade to featured placement when you want more visibility." },
                { icon: "✅", title: "Verified badge", desc: "Display your vegan credentials transparently. Build consumer trust before they click." },
                { icon: "💳", title: "In-platform orders", desc: "Accept reservations and orders directly through Happy Plants. No redirect to third parties." },
              ].map((item) => (
                <div
                  key={item.title}
                  style={{
                    display: "flex",
                    gap: 16,
                    backgroundColor: "#fff",
                    border: "1px solid var(--color-border)",
                    borderRadius: "var(--radius)",
                    padding: "18px 20px",
                  }}
                >
                  <span style={{ fontSize: "1.25rem", flexShrink: 0 }}>{item.icon}</span>
                  <div>
                    <p style={{ fontSize: "0.9rem", fontWeight: 500, margin: "0 0 4px" }}>{item.title}</p>
                    <p style={{ fontSize: "0.8125rem", color: "var(--color-muted)", lineHeight: 1.55, margin: 0 }}>{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────────────────── */}
      <section style={{ maxWidth: 1160, margin: "0 auto", padding: "96px 24px 112px" }}>
        <div
          style={{
            backgroundColor: "var(--color-accent-soft)",
            border: "1px solid rgba(123,92,240,0.18)",
            borderRadius: 16,
            padding: "72px 48px",
            textAlign: "center",
          }}
        >
          <p
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.6875rem",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "var(--color-accent)",
              marginBottom: 16,
            }}
          >
            Early access · Free for consumers
          </p>
          <h2
            style={{
              fontFamily: "var(--font-serif)",
              fontSize: "clamp(2rem, 4vw, 3rem)",
              fontWeight: 400,
              letterSpacing: "-0.02em",
              lineHeight: 1.15,
              color: "var(--color-fg)",
              margin: "0 0 20px",
            }}
          >
            Make plant-based living{" "}
            <em style={{ fontStyle: "italic", color: "var(--color-accent)" }}>effortless.</em>
          </h2>
          <p
            style={{
              fontSize: "1rem",
              color: "var(--color-muted)",
              lineHeight: 1.65,
              maxWidth: 480,
              margin: "0 auto 40px",
            }}
          >
            Join the waitlist. Be the first to access verified vegan restaurants, beauty,
            and clothing in your city when we launch.
          </p>

          <form
            style={{
              display: "flex",
              gap: 10,
              maxWidth: 420,
              margin: "0 auto",
              flexWrap: "wrap",
              justifyContent: "center",
            }}
          >
            <input
              type="email"
              placeholder="your@email.com"
              style={{
                flex: 1,
                minWidth: 220,
                padding: "11px 16px",
                fontSize: "0.9375rem",
                border: "1px solid rgba(123,92,240,0.28)",
                borderRadius: "var(--radius)",
                backgroundColor: "#fff",
                color: "var(--color-fg)",
                outline: "none",
              }}
            />
            <button
              type="submit"
              style={{
                display: "inline-flex",
                alignItems: "center",
                backgroundColor: "var(--color-accent)",
                color: "#fff",
                fontSize: "0.9375rem",
                fontWeight: 500,
                padding: "11px 24px",
                borderRadius: "var(--radius)",
                border: "none",
                cursor: "pointer",
              }}
            >
              Join waitlist
            </button>
          </form>

          <p
            style={{
              marginTop: 16,
              fontSize: "0.75rem",
              color: "var(--color-muted)",
              fontFamily: "var(--font-mono)",
            }}
          >
            Launching in Austin · Chicago · Los Angeles
          </p>
        </div>
      </section>

      <Footer />
    </>
  );
}
