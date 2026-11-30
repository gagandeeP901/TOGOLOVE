import Link from "next/link";
import { getApplicationStatus, getConfig } from "@/lib/api";
import { STATUS_LABELS_FR } from "@/lib/types";
import type { Status } from "@/lib/types";
import PayButton from "./PayButton";

type Lang = "fr" | "en";

const GOLD = "#c9a24b";
const display = { fontFamily: "var(--font-display), Georgia, serif" };

// Contract §3: exact status values
const ALL_STATUSES: Status[] = [
  "draft",
  "pending",
  "approved",
  "payment_pending",
  "active",
  "rejected",
  "suspended",
];
const PATH: Status[] = ["draft", "pending", "approved", "payment_pending", "active"];

const LABELS: Record<Lang, Record<Status, string>> = {
  fr: STATUS_LABELS_FR,
  en: {
    draft: "Draft",
    pending: "Pending",
    approved: "Approved",
    payment_pending: "Payment in progress",
    active: "Active member",
    rejected: "Rejected",
    suspended: "Suspended",
  },
};

const BADGE: Record<Status, string> = {
  draft: "bg-neutral-200 text-neutral-700",
  pending: "bg-amber-100 text-amber-800",
  approved: "bg-emerald-100 text-emerald-800",
  payment_pending: "bg-sky-100 text-sky-800",
  active: "bg-emerald-600 text-white",
  rejected: "bg-red-100 text-red-700",
  suspended: "bg-neutral-800 text-white",
};

const TXT = {
  fr: {
    title: "Statut de votre candidature",
    progress: "Progression",
    submitted: "Envoyée le",
    reviewed: "Examinée le",
    reason: "Motif du refus",
    fill: "Compléter ma candidature",
    pay: (fee: string) => `Payer ${fee} FCFA`,
    support: "Contacter le support",
    home: "Retour à l'accueil",
    demoTitle: "Aperçu démo : changer le statut",
    demoNote: "Ce panneau n'existe que pour la démonstration.",
    msg: {
      draft: {
        t: "Candidature non envoyée",
        d: "Votre candidature n'a pas encore été envoyée. Complétez votre profil et ajoutez vos photos.",
      },
      pending: {
        t: "Candidature en cours d'examen",
        d: "Notre équipe examine personnellement votre candidature. Vous verrez le résultat sur cette page.",
      },
      approved: (fee: string) => ({
        t: "Candidature approuvée",
        d: `Félicitations ! Vous pouvez maintenant régler les frais d'adhésion uniques de ${fee} FCFA.`,
      }),
      payment_pending: {
        t: "Paiement en cours",
        d: "Nous attendons la confirmation de votre paiement. Cela peut prendre quelques instants.",
      },
      active: {
        t: "Bienvenue chez TOGOLOVE",
        d: "Votre adhésion est active. Vous serez notifié(e) dès que notre équipe vous proposera une mise en relation.",
      },
      rejected: {
        t: "Candidature refusée",
        d: "Votre candidature n'a malheureusement pas pu être acceptée.",
      },
      suspended: {
        t: "Compte suspendu",
        d: "Votre compte a été suspendu. Contactez notre support pour plus d'informations.",
      },
    },
  },
  en: {
    title: "Your application status",
    progress: "Progress",
    submitted: "Submitted on",
    reviewed: "Reviewed on",
    reason: "Reason for rejection",
    fill: "Complete my application",
    pay: (fee: string) => `Pay ${fee} FCFA`,
    support: "Contact support",
    home: "Back to home",
    demoTitle: "Demo preview: change the status",
    demoNote: "This panel only exists for the demonstration.",
    msg: {
      draft: {
        t: "Application not submitted",
        d: "Your application has not been submitted yet. Complete your profile and add your photos.",
      },
      pending: {
        t: "Application under review",
        d: "Our team is personally reviewing your application. You will see the result on this page.",
      },
      approved: (fee: string) => ({
        t: "Application approved",
        d: `Congratulations! You can now pay the one-time membership fee of ${fee} FCFA.`,
      }),
      payment_pending: {
        t: "Payment in progress",
        d: "We are waiting for confirmation of your payment. This may take a few moments.",
      },
      active: {
        t: "Welcome to TOGOLOVE",
        d: "Your membership is active. You will be notified as soon as our team proposes an introduction.",
      },
      rejected: {
        t: "Application rejected",
        d: "Unfortunately your application could not be accepted.",
      },
      suspended: {
        t: "Account suspended",
        d: "Your account has been suspended. Please contact our support for more information.",
      },
    },
  },
};

function fmtDate(iso: string | null, lang: Lang) {
  if (!iso) return null;
  return new Date(iso).toLocaleDateString(lang === "fr" ? "fr-FR" : "en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default async function StatutPage({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string; status?: string }>;
}) {
  const { lang: q, status: s } = await searchParams;
  const lang: Lang = q === "en" ? "en" : "fr";
  const t = TXT[lang];
  const labels = LABELS[lang];

  // Demo preview: ?status=... (sirf mock mode mein kaam karta hai)
  const override = ALL_STATUSES.find((x) => x === s);

  const config = await getConfig();
  const app = await getApplicationStatus(undefined, override);
  const status = app.status;
  const fee = config.fee_amount.toLocaleString(lang === "fr" ? "fr-FR" : "en-US");

  const m = t.msg;
  const message =
    status === "approved"
      ? m.approved(fee)
      : (m[status as Exclude<Status, "approved">] as { t: string; d: string });

  const trackIdx = status === "rejected" ? 1 : PATH.indexOf(status);
  const showTracker = status !== "suspended";
  const pct = status === "active" ? 100 : Math.max(0, (trackIdx / (PATH.length - 1)) * 100);

  const submitted = fmtDate(app.submitted_at, lang);
  const reviewed = fmtDate(app.reviewed_at, lang);

  return (
    <div className="min-h-screen bg-[#faf6ef] text-[#1c0f15]">
      <div className="flex h-1.5 w-full">
        <span className="flex-1 bg-[#006a4e]" />
        <span className="flex-1 bg-[#ffce00]" />
        <span className="flex-1 bg-[#d21034]" />
      </div>

      <header className="bg-[#12090d] text-white">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-6 py-5">
          <Link href={`/?lang=${lang}`} className="text-2xl tracking-[0.2em]" style={display}>
            TOGO<span style={{ color: GOLD }}>LOVE</span>
          </Link>
          <div className="flex overflow-hidden rounded-full border border-white/25 text-xs">
            <Link
              href={`/statut?lang=fr${override ? `&status=${override}` : ""}`}
              className={`px-3 py-1.5 ${lang === "fr" ? "bg-[#c9a24b] font-semibold text-[#12090d]" : "text-white/80"}`}
            >
              FR
            </Link>
            <Link
              href={`/statut?lang=en${override ? `&status=${override}` : ""}`}
              className={`px-3 py-1.5 ${lang === "en" ? "bg-[#c9a24b] font-semibold text-[#12090d]" : "text-white/80"}`}
            >
              EN
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-6 py-10">
        <h1 className="mb-8 text-center text-3xl sm:text-4xl" style={display}>
          {t.title}
        </h1>

        <div className="rounded-3xl border border-[#c9a24b]/30 bg-white p-6 shadow-xl shadow-black/5 sm:p-10">
          {/* Status badge */}
          <div className="mb-6 flex justify-center">
            <span className={`rounded-full px-5 py-1.5 text-sm font-semibold ${BADGE[status]}`}>
              {labels[status]}
            </span>
          </div>

          {/* Tracker */}
          {showTracker && (
            <div className="mb-10">
              <p className="mb-4 text-center text-xs font-semibold uppercase tracking-widest" style={{ color: GOLD }}>
                {t.progress}
              </p>
              <div className="relative mb-4 h-1.5 w-full overflow-hidden rounded-full bg-neutral-200">
                <div
                  className={`h-full rounded-full ${status === "rejected" ? "bg-red-400" : ""}`}
                  style={{ width: `${pct}%`, background: status === "rejected" ? undefined : GOLD }}
                />
              </div>
              <ol className="grid grid-cols-5 gap-1 text-center">
                {PATH.map((p, i) => {
                  const done = status === "active" ? true : i < trackIdx;
                  const current = status !== "active" && i === trackIdx;
                  const bad = current && status === "rejected";
                  return (
                    <li key={p} className="flex flex-col items-center gap-2">
                      <span
                        className="flex h-9 w-9 items-center justify-center rounded-full border-2 text-sm font-semibold"
                        style={{
                          borderColor: bad ? "#ef4444" : done || current ? GOLD : "#d4d4d4",
                          background: bad ? "#ef4444" : done ? GOLD : "#fff",
                          color: bad ? "#fff" : done ? "#12090d" : current ? GOLD : "#a3a3a3",
                        }}
                      >
                        {bad ? "✕" : done ? "✓" : i + 1}
                      </span>
                      <span
                        className={`text-[11px] leading-tight sm:text-xs ${
                          current ? "font-semibold" : done ? "" : "text-neutral-400"
                        }`}
                      >
                        {bad ? labels.rejected : labels[p]}
                      </span>
                    </li>
                  );
                })}
              </ol>
            </div>
          )}

          {/* Message */}
          <div className="text-center">
            <h2 className="text-2xl" style={display}>{message.t}</h2>
            <p className="mx-auto mt-3 max-w-xl text-neutral-600">{message.d}</p>
          </div>

          {/* Rejection reason */}
          {status === "rejected" && app.rejection_reason && (
            <div className="mx-auto mt-6 max-w-xl rounded-2xl border border-red-200 bg-red-50 p-5 text-sm">
              <p className="mb-1 font-semibold text-red-700">{t.reason}</p>
              <p className="text-red-800">{app.rejection_reason}</p>
            </div>
          )}

          {/* Dates */}
          {(submitted || reviewed) && (
            <dl className="mx-auto mt-8 grid max-w-md gap-2 text-sm">
              {submitted && (
                <div className="flex justify-between border-b border-neutral-200 pb-2">
                  <dt className="text-neutral-500">{t.submitted}</dt>
                  <dd className="font-medium">{submitted}</dd>
                </div>
              )}
              {reviewed && (
                <div className="flex justify-between border-b border-neutral-200 pb-2">
                  <dt className="text-neutral-500">{t.reviewed}</dt>
                  <dd className="font-medium">{reviewed}</dd>
                </div>
              )}
            </dl>
          )}

          {/* Actions */}
          <div className="mt-10 flex flex-col items-center gap-3">
            {/* Contract §12A: bouton paiement uniquement si can_pay */}
            {app.can_pay && <PayButton label={t.pay(fee)} lang={lang} />}

            {status === "draft" && (
              <Link
                href={`/postuler?lang=${lang}`}
                className="rounded-full bg-[#c9a24b] px-10 py-3.5 font-semibold text-[#12090d] hover:bg-[#e6c97a]"
              >
                {t.fill}
              </Link>
            )}

            {(status === "rejected" || status === "suspended") && (
              <a
                href={`mailto:${config.support_email}`}
                className="rounded-full border border-[#c9a24b] px-8 py-3 font-semibold hover:bg-[#c9a24b]/10"
              >
                {t.support}
              </a>
            )}

            <Link href={`/?lang=${lang}`} className="mt-2 text-sm text-neutral-500 underline underline-offset-4">
              {t.home}
            </Link>
          </div>
        </div>

        {/* DEMO PANEL (production mein hata dena) */}
        <div className="mt-10 rounded-2xl border border-dashed border-[#c9a24b]/60 p-5 text-center">
          <p className="text-sm font-semibold">{t.demoTitle}</p>
          <p className="mb-4 text-xs text-neutral-500">{t.demoNote}</p>
          <div className="flex flex-wrap justify-center gap-2">
            {ALL_STATUSES.map((st) => (
              <Link
                key={st}
                href={`/statut?lang=${lang}&status=${st}`}
                className={`rounded-full border px-4 py-1.5 text-xs ${
                  st === status
                    ? "border-[#c9a24b] bg-[#c9a24b] font-semibold text-[#12090d]"
                    : "border-neutral-300 hover:bg-white"
                }`}
              >
                {labels[st]}
              </Link>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}