import Link from "next/link";
import { getConfig } from "@/lib/api";
import { MIN_AGE_BY_GENDER as AGE } from "@/lib/age-rules";

type Lang = "fr" | "en";

const GOLD = "#c9a24b";
const display = { fontFamily: "var(--font-display), Georgia, serif" };

// Client ka TikTok link (header + footer icon)
const TIKTOK_URL = "https://www.tiktok.com/@pascal.prange";

function TikTokIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
    </svg>
  );
}

// Hero photo ki position. Couple kat raha ho to isi ko badlo:
// "100% 30%" = aur right, "70% 30%" = thoda left, "85% 50%" = thoda neeche
const HERO_POS = "85% 30%";

const T = {
  fr: {
    login: "Connexion",
    apply: "Postuler",
    haveAccount: "J'ai déjà un compte",
    eyebrow: "VIP Matchmaking · Togo & diaspora",
    sub: (age: number) =>
      `Un service de mise en relation privé, réservé aux Togolais (femmes dès ${AGE.female} ans, hommes dès ${AGE.male} ans), au Togo comme dans la diaspora.`,
    chips: (age: number, photos: number) => [
      "Nationalité togolaise",
      `Femmes ${AGE.female}+ · Hommes ${AGE.male}+`,
      `${photos} photos`,
      "Validation manuelle",
    ],
    pillars: [
      { t: "Sur candidature", d: "Chaque profil est étudié avant d'être accepté. Pas d'inscription automatique." },
      { t: "Validation manuelle", d: "Notre équipe examine personnellement chaque candidature, une par une." },
      { t: "Confidentialité totale", d: "Seule notre équipe voit votre profil et vos photos. Jamais les autres membres." },
    ],
    howTitle: "Comment ça marche",
    steps: (fee: string, photos: number) => [
      { t: "Postulez", d: `Créez votre compte, remplissez votre profil, ajoutez ${photos} photos et votre nom d'utilisateur TikTok.` },
      { t: "Validation", d: "Notre équipe examine votre candidature et vous répond." },
      { t: "Paiement unique", d: `Une fois approuvé(e), vous réglez ${fee} FCFA, une seule fois.` },
      { t: "Mise en relation", d: "Nous vous proposons une personne. Les coordonnées ne sont partagées que si vous acceptez tous les deux." },
    ],
    reqTitle: "Conditions pour postuler",
    reqs: (age: number, photos: number) => [
      "Être de nationalité togolaise, au Togo ou dans la diaspora",
      `Femmes : ${AGE.female} ans minimum. Hommes : ${AGE.male} ans minimum`,
      "Être célibataire, divorcé(e) ou veuf(ve)",
      `Fournir exactement ${photos} photos`,
      "Suivre la page TikTok officielle TOGOLOVE",
    ],
    tiktok: "Suivre TOGOLOVE sur TikTok",
    feeLabel: "Tarif d'adhésion",
    feeOnce: "Paiement unique",
    feeNote: "Le paiement n'est possible qu'après l'approbation de votre candidature. Aucun paiement avant validation.",
    privTitle: "Votre vie privée, notre promesse",
    privText: "Seule notre équipe peut consulter votre profil et vos photos. Vos coordonnées ne sont partagées avec une autre personne que si vous acceptez tous les deux.",
    neverTitle: "Ce que TOGOLOVE ne fera jamais",
    never: [
      "Aucun annuaire public de profils",
      "Aucun swipe, aucune recherche",
      "Aucune navigation entre membres",
      "Aucun choix de partenaire par les membres",
      "Aucun paiement avant approbation",
    ],
    faqTitle: "Questions fréquentes",
    faq: [
      { q: "Pourquoi ne puis-je pas payer tout de suite ?", a: "Le paiement n'est débloqué qu'après l'approbation de votre candidature par notre équipe." },
      { q: "Comment fonctionne la vérification TikTok ?", a: "Vous indiquez votre nom d'utilisateur TikTok. Notre équipe vérifie manuellement que vous suivez la page officielle TOGOLOVE." },
      { q: "Qui peut voir mon profil et mes photos ?", a: "Uniquement notre équipe. Aucun autre membre ne peut voir vos informations." },
      { q: "Quand mes coordonnées sont-elles partagées ?", a: "Seulement si vous et la personne proposée acceptez tous les deux la mise en relation." },
    ],
    finalTitle: "Prêt(e) à écrire votre histoire ?",
    finalCta: "Postuler maintenant",
    terms: "Conditions",
    privacy: "Confidentialité",
    refund: "Remboursement",
  },
  en: {
    login: "Log in",
    apply: "Apply",
    haveAccount: "I already have an account",
    eyebrow: "VIP Matchmaking · Togo & diaspora",
    sub: (age: number) =>
      `A private matchmaking service for Togolese nationals (women aged ${AGE.female}+, men aged ${AGE.male}+), living in Togo or abroad.`,
    chips: (age: number, photos: number) => [
      "Togolese nationality",
      `Women ${AGE.female}+ · Men ${AGE.male}+`,
      `${photos} photos`,
      "Manual review",
    ],
    pillars: [
      { t: "By application", d: "Every profile is reviewed before being accepted. No automatic sign-up." },
      { t: "Manual review", d: "Our team personally reviews each application, one by one." },
      { t: "Total privacy", d: "Only our team sees your profile and photos. Never other members." },
    ],
    howTitle: "How it works",
    steps: (fee: string, photos: number) => [
      { t: "Apply", d: `Create your account, fill in your profile, add ${photos} photos and your TikTok username.` },
      { t: "Review", d: "Our team reviews your application and gets back to you." },
      { t: "One-time payment", d: `Once approved, you pay ${fee} FCFA, one time only.` },
      { t: "Introduction", d: "We propose a person to you. Contact details are shared only if you both accept." },
    ],
    reqTitle: "Requirements to apply",
    reqs: (age: number, photos: number) => [
      "Be a Togolese national, in Togo or abroad",
      `Women: at least ${AGE.female} years old. Men: at least ${AGE.male} years old`,
      "Be single, divorced or widowed",
      `Provide exactly ${photos} photos`,
      "Follow the official TOGOLOVE TikTok page",
    ],
    tiktok: "Follow TOGOLOVE on TikTok",
    feeLabel: "Membership fee",
    feeOnce: "One-time payment",
    feeNote: "Payment is only possible after your application is approved. No payment before approval.",
    privTitle: "Your privacy, our promise",
    privText: "Only our team can view your profile and photos. Your contact details are shared with another person only if you both accept.",
    neverTitle: "What TOGOLOVE will never do",
    never: [
      "No public directory of profiles",
      "No swiping, no search",
      "No browsing between members",
      "No partner selection by members",
      "No payment before approval",
    ],
    faqTitle: "Frequently asked questions",
    faq: [
      { q: "Why can't I pay right away?", a: "Payment is only unlocked after our team approves your application." },
      { q: "How does the TikTok check work?", a: "You provide your TikTok username. Our team manually checks that you follow the official TOGOLOVE page." },
      { q: "Who can see my profile and photos?", a: "Only our team. No other member can see your information." },
      { q: "When are my contact details shared?", a: "Only if you and the proposed person both accept the introduction." },
    ],
    finalTitle: "Ready to write your story?",
    finalCta: "Apply now",
    terms: "Terms",
    privacy: "Privacy",
    refund: "Refunds",
  },
};

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string }>;
}) {
  const { lang: q } = await searchParams;
  const lang: Lang = q === "en" ? "en" : "fr";
  const t = T[lang];

  const config = await getConfig();
  const fee = config.fee_amount.toLocaleString(lang === "fr" ? "fr-FR" : "en-US");

  const wrap = "mx-auto w-full max-w-6xl px-6";

  return (
    <div className="bg-[#faf6ef] text-[#1c0f15]">
      {/* Togo flag stripe */}
      <div className="flex h-1.5 w-full">
        <span className="flex-1 bg-[#006a4e]" />
        <span className="flex-1 bg-[#ffce00]" />
        <span className="flex-1 bg-[#d21034]" />
      </div>

      {/* 1. HERO (full-width photo, couple on the right) */}
      <section
        className="overflow-hidden text-white"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(18,9,13,.92) 0%, rgba(18,9,13,.6) 45%, rgba(18,9,13,.12) 100%), url(/images/hero.jpg), radial-gradient(circle at 25% 20%, #5a1f33, #12090d 70%)",
          backgroundSize: "cover",
          backgroundPosition: `center, ${HERO_POS}, center`,
          backgroundRepeat: "no-repeat",
        }}
      >
        <header className={`${wrap} flex items-center justify-between py-6`}>
          <span className="text-2xl tracking-[0.2em]" style={display}>
            TOGO<span style={{ color: GOLD }}>LOVE</span>
          </span>
          <nav className="flex items-center gap-3 text-sm sm:gap-5">
            <a
              href={TIKTOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="TikTok"
              className="text-white/80 transition hover:text-[#c9a24b]"
            >
              <TikTokIcon />
            </a>
            <div
              translate="no"
              className="notranslate flex overflow-hidden rounded-full border border-white/25 bg-black/20 text-xs"
            >
              <Link
                href="/?lang=fr"
                className={`px-3 py-1.5 ${lang === "fr" ? "bg-[#c9a24b] font-semibold text-[#12090d]" : "text-white/80"}`}
              >
                FR
              </Link>
              <Link
                href="/?lang=en"
                className={`px-3 py-1.5 ${lang === "en" ? "bg-[#c9a24b] font-semibold text-[#12090d]" : "text-white/80"}`}
              >
                EN
              </Link>
            </div>
            <Link href="/connexion" className="hidden text-white/80 hover:text-white sm:block">
              {t.login}
            </Link>
            <Link
              href="/postuler"
              className="rounded-full bg-[#c9a24b] px-5 py-2 font-semibold text-[#12090d] hover:bg-[#e6c97a]"
            >
              {t.apply}
            </Link>
          </nav>
        </header>

        <div className={`${wrap} py-20 sm:py-28 md:min-h-[600px] md:py-32`}>
          <div className="mx-auto max-w-xl text-center md:mx-0 md:max-w-lg md:text-left lg:max-w-xl">
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.35em]" style={{ color: GOLD }}>
              {t.eyebrow}
            </p>
            <h1 className="text-4xl leading-tight sm:text-5xl lg:text-6xl" style={display}>
              One Nation.
              <br />
              One Connection.
              <br />
              <span className="italic" style={{ color: GOLD }}>
                A Lifetime of Love.
              </span>
            </h1>
            <p className="mt-7 text-lg leading-relaxed text-white/85">{t.sub(config.min_age)}</p>

            <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row md:items-start">
              <Link
                href="/postuler"
                className="w-full rounded-full bg-[#c9a24b] px-9 py-3.5 text-center font-semibold text-[#12090d] hover:bg-[#e6c97a] sm:w-auto"
              >
                {t.apply}
              </Link>
              <Link
                href="/connexion"
                className="w-full rounded-full border border-white/40 bg-black/20 px-9 py-3.5 text-center font-semibold text-white hover:bg-white/10 sm:w-auto"
              >
                {t.haveAccount}
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap justify-center gap-2 md:justify-start">
              {t.chips(config.min_age, config.photos_required).map((c) => (
                <span
                  key={c}
                  className="rounded-full border border-[#c9a24b]/50 bg-black/30 px-4 py-1.5 text-xs text-white/90"
                >
                  {c}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. TRUST STRIP */}
      <section className="border-b border-[#c9a24b]/20 bg-white">
        <div className={`${wrap} grid gap-10 py-16 md:grid-cols-3 md:gap-0 md:divide-x md:divide-[#c9a24b]/25`}>
          {t.pillars.map((p) => (
            <div key={p.t} className="text-center md:px-10">
              <div className="mx-auto mb-4 h-0.5 w-10" style={{ background: GOLD }} />
              <h3 className="mb-2 text-xl" style={display}>{p.t}</h3>
              <p className="text-sm leading-relaxed text-neutral-600">{p.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. HOW IT WORKS */}
      <section className="bg-[#faf6ef]">
        <div className={`${wrap} py-24`}>
          <h2 className="mb-14 text-center text-3xl sm:text-4xl" style={display}>{t.howTitle}</h2>
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {t.steps(fee, config.photos_required).map((s, i) => (
              <div key={s.t} className="text-center">
                <div
                  className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full border bg-white text-2xl"
                  style={{ ...display, borderColor: GOLD, color: GOLD }}
                >
                  {i + 1}
                </div>
                <h3 className="mb-2 text-lg font-semibold">{s.t}</h3>
                <p className="text-sm leading-relaxed text-neutral-600">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. REQUIREMENTS + FEE */}
      <section className="bg-[#12090d] text-white">
        <div className={`${wrap} grid items-center gap-14 py-24 md:grid-cols-2`}>
          <div>
            <h2 className="mb-8 text-3xl sm:text-4xl" style={display}>{t.reqTitle}</h2>
            <ul className="space-y-4">
              {t.reqs(config.min_age, config.photos_required).map((r) => (
                <li key={r} className="flex gap-3 text-white/85">
                  <span style={{ color: GOLD }}>✦</span>
                  <span>{r}</span>
                </li>
              ))}
            </ul>
            <a
              href={config.tiktok_page_url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-block text-sm font-medium underline underline-offset-4"
              style={{ color: GOLD }}
            >
              {t.tiktok}
            </a>
          </div>

          <div
            className="rounded-3xl border p-10 text-center"
            style={{ borderColor: GOLD, background: "linear-gradient(160deg,#2a1320,#12090d)" }}
          >
            <p className="text-xs font-semibold uppercase tracking-[0.35em]" style={{ color: GOLD }}>
              {t.feeLabel}
            </p>
            <p className="mt-5 text-6xl" style={display}>{fee}</p>
            <p className="text-lg" style={{ color: GOLD }}>FCFA</p>
            <p className="mt-2 text-white/70">{t.feeOnce}</p>
            <div className="mx-auto my-6 h-px w-16 bg-white/20" />
            <p className="text-sm leading-relaxed text-white/70">{t.feeNote}</p>
          </div>
        </div>
      </section>

      {/* 5. PRIVACY */}
      <section className="bg-white">
        <div className={`${wrap} grid items-center gap-14 py-24 md:grid-cols-2`}>
          <div
            className="relative min-h-[320px] overflow-hidden rounded-3xl md:min-h-[420px]"
            style={{
              backgroundImage: "url(/images/privacy.jpg), linear-gradient(135deg,#3b1523,#12090d)",
              backgroundSize: "cover",
              backgroundPosition: "center",
              backgroundRepeat: "no-repeat",
            }}
          >
            <span
              className="absolute bottom-5 left-5 rounded-full bg-[#12090d]/85 px-4 py-2 text-xs tracking-widest"
              style={{ color: GOLD }}
            >
              100% PRIVÉ · PRIVATE
            </span>
          </div>
          <div>
            <h2 className="mb-4 text-3xl sm:text-4xl" style={display}>{t.privTitle}</h2>
            <p className="mb-8 leading-relaxed text-neutral-700">{t.privText}</p>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-widest" style={{ color: GOLD }}>
              {t.neverTitle}
            </h3>
            <ul className="space-y-3">
              {t.never.map((n) => (
                <li key={n} className="flex gap-3 text-neutral-700">
                  <span className="text-[#d21034]">✕</span>
                  <span>{n}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 6. FAQ */}
      <section className="bg-[#faf6ef]">
        <div className="mx-auto w-full max-w-3xl px-6 py-24">
          <h2 className="mb-10 text-center text-3xl sm:text-4xl" style={display}>{t.faqTitle}</h2>
          <div className="space-y-3">
            {t.faq.map((f) => (
              <details key={f.q} className="group rounded-2xl border border-[#c9a24b]/30 bg-white p-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">
                  {f.q}
                  <span className="text-2xl transition group-open:rotate-45" style={{ color: GOLD }}>+</span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-neutral-600">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FINAL CTA */}
      <section
        className="text-center text-white"
        style={{
          backgroundImage:
            "linear-gradient(rgba(18,9,13,.5), rgba(18,9,13,.8)), url(/images/cta.jpg), linear-gradient(135deg,#5a1f33,#12090d)",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="mx-auto max-w-3xl px-6 py-24">
          <h2 className="text-3xl sm:text-5xl" style={display}>{t.finalTitle}</h2>
          <Link
            href="/postuler"
            className="mt-10 inline-block rounded-full bg-[#c9a24b] px-10 py-4 font-semibold text-[#12090d] hover:bg-[#e6c97a]"
          >
            {t.finalCta}
          </Link>
        </div>
      </section>

      {/* 8. FOOTER */}
      <footer className="bg-[#0b0508] text-sm text-white/60">
        <div className={`${wrap} flex flex-col items-center justify-between gap-4 py-8 sm:flex-row`}>
          <span style={display}>
            TOGO<span style={{ color: GOLD }}>LOVE</span> © 2026
          </span>
          <div className="flex items-center gap-5">
            <Link href="/conditions" className="hover:text-white">{t.terms}</Link>
            <Link href="/confidentialite" className="hover:text-white">{t.privacy}</Link>
            <Link href="/remboursement" className="hover:text-white">{t.refund}</Link>
            <a
              href={TIKTOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-white"
            >
              <TikTokIcon size={16} />
              TikTok
            </a>
          </div>
          <a href={`mailto:${config.support_email}`} className="hover:text-white">
            {config.support_email}
          </a>
        </div>
      </footer>
    </div>
  );
}