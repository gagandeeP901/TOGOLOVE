import Link from "next/link";
import Logo from "@/components/Logo";
import { TIKTOK_URL, TikTokIcon } from "@/components/TikTokIcon";

type Lang = "fr" | "en";

const TXT = {
  fr: { login: "Connexion", apply: "Postuler" },
  en: { login: "Log in", apply: "Apply" },
};

export default function SiteHeader({
  lang,
  path = "/",
}: {
  lang: Lang;
  path?: string;
}) {
  const t = TXT[lang];
  // path mein pehle se ?query ho (jaise reset-password ka token) to &lang= lagao
  const sep = path.includes("?") ? "&" : "?";

  return (
    <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-6">
      <Link href={`/?lang=${lang}`} aria-label="TOGOLOVE">
        <Logo height={80} withText={false} />
      </Link>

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
            href={`${path}${sep}lang=fr`}
            className={`px-3 py-1.5 ${lang === "fr" ? "bg-[#c9a24b] font-semibold text-[#12090d]" : "text-white/80"}`}
          >
            FR
          </Link>
          <Link
            href={`${path}${sep}lang=en`}
            className={`px-3 py-1.5 ${lang === "en" ? "bg-[#c9a24b] font-semibold text-[#12090d]" : "text-white/80"}`}
          >
            EN
          </Link>
        </div>

        <Link href={`/connexion?lang=${lang}`} className="hidden text-white/80 hover:text-white sm:block">
          {t.login}
        </Link>
        {/* Apply: pehle account banao (/inscription), phir form (/postuler) */}
        <Link
          href={`/inscription?lang=${lang}`}
          className="rounded-full bg-[#c9a24b] px-5 py-2 font-semibold text-[#12090d] hover:bg-[#e6c97a]"
        >
          {t.apply}
        </Link>
      </nav>
    </header>
  );
}