import Link from "next/link";
import Chrome from "@/components/Chrome";
import { TEXT } from "@/lib/matches-demo";

const GOLD = "#c9a24b";
const display = { fontFamily: "var(--font-display), Georgia, serif" };

type PayState = "pending" | "paid" | "failed" | "cancelled";
const STATES: PayState[] = ["pending", "paid", "failed", "cancelled"];

const DEMO = {
  fr: {
    title: "Aperçu démo : résultat du paiement",
    note: "Ce panneau n'existe que pour la démonstration. En réel, le résultat vient du prestataire de paiement.",
    labels: { pending: "En cours", paid: "Payé", failed: "Échoué", cancelled: "Annulé" },
  },
  en: {
    title: "Demo preview: payment result",
    note: "This panel only exists for the demonstration. In real life, the result comes from the payment provider.",
    labels: { pending: "Pending", paid: "Paid", failed: "Failed", cancelled: "Cancelled" },
  },
} as const;

// Contract §3 / §8: paid -> active, failed or cancelled -> back to approved
const NEXT_STATUS: Record<PayState, string> = {
  pending: "payment_pending",
  paid: "active",
  failed: "approved",
  cancelled: "approved",
};

export default async function PaymentReturnPage({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string; status?: string }>;
}) {
  const { lang: q, status } = await searchParams;
  const lang = q === "en" ? "en" : "fr";
  const t = TEXT[lang];
  const d = DEMO[lang];

  // DEMO: status comes from the URL. Later: poll GET /api/v1/payments/{id}
  // until status is paid, failed or cancelled. Never trust the URL for real.
  const state: PayState = STATES.find((x) => x === status) ?? "pending";

  const message =
    state === "paid"
      ? t.payPaid
      : state === "failed"
      ? t.payFailed
      : state === "cancelled"
      ? t.payCancelled
      : t.payPending;

  // FR/EN switcher mein demo ?status= bana rahe
  const path = `/paiement/retour${STATES.some((x) => x === status) ? `?status=${status}` : ""}`;

  return (
    <Chrome lang={lang} path={path}>
      <p className="mb-6 rounded-xl border border-[#c9a24b]/40 bg-[#c9a24b]/10 px-4 py-2 text-center text-xs text-neutral-700">
        {t.demo}
      </p>

      <div className="rounded-3xl border border-[#c9a24b]/30 bg-white p-8 text-center shadow-xl shadow-black/5 sm:p-12">
        <h1 className="text-3xl" style={display}>
          {t.payTitle}
        </h1>
        <p className="mx-auto mt-5 max-w-md leading-relaxed text-neutral-700">{message}</p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href={`/statut?lang=${lang}&status=${NEXT_STATUS[state]}`}
            className="w-full rounded-full bg-[#c9a24b] px-8 py-3 text-center font-semibold text-[#12090d] hover:bg-[#e6c97a] sm:w-auto"
          >
            {t.toStatus}
          </Link>
          {state === "paid" && (
            <Link
              href={`/matchs?lang=${lang}`}
              className="w-full rounded-full border px-8 py-3 text-center font-semibold hover:bg-neutral-50 sm:w-auto"
              style={{ borderColor: GOLD }}
            >
              {t.toMatches}
            </Link>
          )}
        </div>
      </div>

      {/* DEMO PANEL (production mein hata dena) */}
      <div className="mt-10 rounded-2xl border border-dashed border-[#c9a24b]/60 p-5 text-center">
        <p className="text-sm font-semibold">{d.title}</p>
        <p className="mb-4 text-xs text-neutral-500">{d.note}</p>
        <div className="flex flex-wrap justify-center gap-2">
          {STATES.map((st) => (
            <Link
              key={st}
              href={`/paiement/retour?lang=${lang}&status=${st}`}
              className={`rounded-full border px-4 py-1.5 text-xs ${
                st === state
                  ? "border-[#c9a24b] bg-[#c9a24b] font-semibold text-[#12090d]"
                  : "border-neutral-300 hover:bg-white"
              }`}
            >
              {d.labels[st]}
            </Link>
          ))}
        </div>
      </div>
    </Chrome>
  );
}