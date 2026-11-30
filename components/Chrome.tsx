import Link from "next/link";
import type { ReactNode } from "react";

const GOLD = "#c9a24b";
const display = { fontFamily: "var(--font-display), Georgia, serif" };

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
          <div className="flex overflow-hidden rounded-full border border-white/25 text-xs">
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
      </header>

      <main className="mx-auto max-w-3xl px-6 py-10">{children}</main>
    </div>
  );
}