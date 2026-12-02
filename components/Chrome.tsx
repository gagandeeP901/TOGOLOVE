import Link from "next/link";
import type { ReactNode } from "react";

const GOLD = "#c9a24b";
const TIKTOK_URL = "https://www.tiktok.com/@pascal.prange";
const display = { fontFamily: "var(--font-display), Georgia, serif" };

function TikTokIcon({ size = 18 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
    </svg>
  );
}

export default function Chrome({
  lang,
  path,
  children,
}: {
  lang: "fr" | "en";
  path: string;
  children: ReactNode;
}) {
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

          <div className="flex items-center gap-4">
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
              className="notranslate flex overflow-hidden rounded-full border border-white/25 text-xs"
            >
              <Link
                href={`${path}?lang=fr`}
                className={`px-3 py-1.5 ${lang === "fr" ? "bg-[#c9a24b] font-semibold text-[#12090d]" : "text-white/80"}`}
              >
                FR
              </Link>
              <Link
                href={`${path}?lang=en`}
                className={`px-3 py-1.5 ${lang === "en" ? "bg-[#c9a24b] font-semibold text-[#12090d]" : "text-white/80"}`}
              >
                EN
              </Link>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-6 py-10">{children}</main>

      <footer className="bg-[#12090d] text-white/80">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-6 py-6 text-sm">
          <span translate="no" className="notranslate tracking-[0.2em]" style={display}>
            TOGO<span style={{ color: GOLD }}>LOVE</span>
          </span>
          <a
            href={TIKTOK_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 transition hover:text-[#c9a24b]"
          >
            <TikTokIcon size={16} />
            TikTok
          </a>
        </div>
      </footer>
    </div>
  );
}