"use client";
import Link from "next/link";

interface Props {
  label: string;
  tag: string;
  desc: string;
  icon: string;
  href: string;
  comingSoon?: boolean;
}

export function CategoryCard({ label, tag, desc, icon, href, comingSoon }: Props) {
  return (
    <Link
      href={href}
      style={{
        display: "block",
        backgroundColor: comingSoon ? "var(--color-surface)" : "#fff",
        border: "1px solid var(--color-border)",
        borderRadius: 12,
        padding: "28px 28px 24px",
        textDecoration: "none",
        transition: "border-color 0.15s, box-shadow 0.15s",
        opacity: comingSoon ? 0.7 : 1,
      }}
      onMouseEnter={(e) => {
        if (!comingSoon) {
          (e.currentTarget as HTMLElement).style.borderColor = "var(--color-accent)";
          (e.currentTarget as HTMLElement).style.boxShadow = "0 4px 20px rgba(123,92,240,0.1)";
        }
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.borderColor = "var(--color-border)";
        (e.currentTarget as HTMLElement).style.boxShadow = "none";
      }}
    >
      <div style={{ fontSize: "1.75rem", marginBottom: 16 }}>{icon}</div>
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
        <p style={{ fontSize: "1.0625rem", fontWeight: 500, color: "var(--color-fg)", margin: 0 }}>
          {label}
        </p>
        <span
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.625rem",
            letterSpacing: "0.06em",
            textTransform: "uppercase",
            color: comingSoon ? "var(--color-muted)" : "var(--color-accent)",
            backgroundColor: comingSoon ? "var(--color-border)" : "var(--color-accent-soft)",
            padding: "2px 8px",
            borderRadius: 4,
          }}
        >
          {tag}
        </span>
      </div>
      <p style={{ fontSize: "0.875rem", color: "var(--color-muted)", lineHeight: 1.6, margin: 0 }}>
        {desc}
      </p>
    </Link>
  );
}
