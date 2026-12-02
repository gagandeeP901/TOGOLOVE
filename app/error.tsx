"use client";

import Link from "next/link";
import Logo from "@/components/Logo";

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        padding: "24px",
      }}
    >
      <Link href="/" aria-label="TOGOLOVE">
        <Logo height={80} withText={false} />
      </Link>

      <h1 className="font-display" style={{ fontSize: 28, margin: "28px 0 8px" }}>
        Une erreur est survenue
      </h1>
      <p style={{ opacity: 0.75, margin: 0 }}>
        Veuillez réessayer dans un instant.
      </p>
      <p style={{ opacity: 0.6, margin: "16px 0 0" }}>
        Something went wrong. Please try again in a moment.
      </p>

      <div style={{ display: "flex", gap: 12, marginTop: 28, flexWrap: "wrap", justifyContent: "center" }}>
        <button
          type="button"
          onClick={() => reset()}
          style={{
            background: "#C9A24B",
            color: "#111",
            padding: "12px 22px",
            borderRadius: 999,
            fontWeight: 600,
            border: "none",
            cursor: "pointer",
          }}
        >
          Réessayer / Try again
        </button>
        <Link
          href="/"
          style={{
            border: "1px solid #C9A24B",
            color: "#C9A24B",
            padding: "12px 22px",
            borderRadius: 999,
            fontWeight: 600,
            textDecoration: "none",
          }}
        >
          Accueil / Home
        </Link>
      </div>
    </main>
  );
}