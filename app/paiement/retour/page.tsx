import Link from "next/link";
import Chrome from "@/components/Chrome";
import { TEXT } from "@/lib/matches-demo";

const GOLD = "#c9a24b";
const display = { fontFamily: "var(--font-display), Georgia, serif" };

export default async function PaymentReturnPage({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string; status?: string }>;
}) {
  const { lang: q, status } = await searchParams;
  const lang = q === "en" ? "en" : "fr";
  const t = TEXT[lang];

  // DEMO: status comes from the URL. Later: poll GET /api/v1/payments/{id}
  // until status is paid, failed or cancelled. Never trust the URL for real.
  const message =
    status === "paid"
      ? t.payPaid
      : status === "failed"
      ? t.payFailed
      : status === "cancelled"
      ? t.payCancelled
      : t.payPending;

  return (
    <Chrome lang={lang} path="/paiement/retour">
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
            href={`/statut?lang=${lang}`}
            className="rounded-full bg-[#c9a24b] px-8 py-3 font-semibold text-[#12090d] hover:bg-[#e6c97a]"
          >
            {t.toStatus}
          </Link>
          {status === "paid" && (
            <Link
              href={`/matchs?lang=${lang}`}
              className="rounded-full border px-8 py-3 font-semibold hover:bg-neutral-50"
              style={{ borderColor: GOLD }}
            >
              {t.toMatches}
            </Link>
          )}
        </div>
      </div>
    </Chrome>
  );
}