import Link from "next/link";
import Logo from "@/components/Logo";
import { TIKTOK_URL, TikTokIcon } from "@/components/TikTokIcon";

type Lang = "fr" | "en";

const TXT = {
  fr: { terms: "Conditions", privacy: "Confidentialité", refund: "Remboursement" },
  en: { terms: "Terms", privacy: "Privacy", refund: "Refunds" },
};

export default function SiteFooter({
  lang,
  supportEmail = "support@togolove.com",
}: {
  lang: Lang;
  supportEmail?: string;
}) {
  const t = TXT[lang];

  return (
    <footer className="bg-[#0b0508] text-sm text-white/60">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 sm:flex-row">
        <span className="inline-flex items-center gap-3">
          <Logo height={44} withText={false} />
          <span>© 2026</span>
        </span>

        <div className="flex items-center gap-5">
          <Link href={`/conditions?lang=${lang}`} className="hover:text-white">
            {t.terms}
          </Link>
          <Link href={`/confidentialite?lang=${lang}`} className="hover:text-white">
            {t.privacy}
          </Link>
          <Link href={`/remboursement?lang=${lang}`} className="hover:text-white">
            {t.refund}
          </Link>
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

        <a href={`mailto:${supportEmail}`} className="hover:text-white">
          {supportEmail}
        </a>
      </div>
    </footer>
  );
}