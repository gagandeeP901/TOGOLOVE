import Link from "next/link";
import Logo from "@/components/Logo";

export default function NotFound() {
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

      <p style={{ fontSize: 64, fontWeight: 700, color: "#C9A24B", margin: "24px 0 8px" }}>
        404
      </p>

      <h1 className="font-display" style={{ fontSize: 28, margin: "0 0 8px" }}>
        Page introuvable
      </h1>
      <p style={{ opacity: 0.75, margin: 0 }}>
        La page que vous cherchez n&apos;existe pas ou a été déplacée.
      </p>

      <p style={{ opacity: 0.6, margin: "16px 0 0" }}>
        Page not found. It may have been moved or no longer exists.
      </p>

      <div style={{ display: "flex", gap: 12, marginTop: 28, flexWrap: "wrap", justifyContent: "center" }}>
        <Link
          href="/?lang=fr"
          style={{
            background: "#C9A24B",
            color: "#111",
            padding: "12px 22px",
            borderRadius: 999,
            fontWeight: 600,
            textDecoration: "none",
          }}
        >
          Retour à l&apos;accueil
        </Link>
        <Link
          href="/?lang=en"
          style={{
            border: "1px solid #C9A24B",
            color: "#C9A24B",
            padding: "12px 22px",
            borderRadius: 999,
            fontWeight: 600,
            textDecoration: "none",
          }}
        >
          Back to home
        </Link>
      </div>
    </main>
  );
}