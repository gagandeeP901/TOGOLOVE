import Link from "next/link";
import { getConfig } from "@/lib/api";
import Chrome from "./Chrome";

type Lang = "fr" | "en";
type Kind = "terms" | "privacy" | "refund";

const display = { fontFamily: "var(--font-display), Georgia, serif" };
const GOLD = "#c9a24b";

const PATHS: Record<Kind, string> = {
  terms: "/conditions",
  privacy: "/confidentialite",
  refund: "/remboursement",
};

const TITLES: Record<Lang, Record<Kind, string>> = {
  fr: {
    terms: "Conditions d'utilisation",
    privacy: "Politique de confidentialité",
    refund: "Politique de remboursement",
  },
  en: {
    terms: "Terms of use",
    privacy: "Privacy policy",
    refund: "Refund policy",
  },
};

const TXT = {
  fr: {
    notice: "Document en cours de rédaction",
    body: "Le texte officiel de ce document sera publié par TOGOLOVE avant le lancement du service.",
    contact: "Pour toute question, écrivez-nous à",
    home: "Retour à l'accueil",
  },
  en: {
    notice: "Document in preparation",
    body: "The official text of this document will be published by TOGOLOVE before the service launches.",
    contact: "For any question, write to us at",
    home: "Back to home",
  },
};

export default async function LegalPage({ lang, kind }: { lang: Lang; kind: Kind }) {
  const config = await getConfig();
  const t = TXT[lang];

  return (
    <Chrome lang={lang} path={PATHS[kind]}>
      <div className="rounded-3xl border border-[#c9a24b]/30 bg-white p-8 text-center shadow-xl shadow-black/5 sm:p-12">
        <h1 className="text-3xl sm:text-4xl" style={display}>
          {TITLES[lang][kind]}
        </h1>
        <p className="mt-6 text-xs font-semibold uppercase tracking-widest" style={{ color: GOLD }}>
          {t.notice}
        </p>
        <p className="mx-auto mt-3 max-w-lg text-neutral-600">{t.body}</p>
        <p className="mt-6 text-sm text-neutral-600">
          {t.contact}{" "}
          <a href={`mailto:${config.support_email}`} className="underline underline-offset-2" style={{ color: GOLD }}>
            {config.support_email}
          </a>
        </p>
        <Link href={`/?lang=${lang}`} className="mt-8 inline-block text-sm text-neutral-500 underline underline-offset-4">
          {t.home}
        </Link>
      </div>
    </Chrome>
  );
}