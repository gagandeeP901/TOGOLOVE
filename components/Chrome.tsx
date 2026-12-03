import type { ReactNode } from "react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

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
    <div className="flex min-h-screen flex-col bg-[#faf6ef] text-[#1c0f15]">
      <div className="flex h-1.5 w-full">
        <span className="flex-1 bg-[#006a4e]" />
        <span className="flex-1 bg-[#ffce00]" />
        <span className="flex-1 bg-[#d21034]" />
      </div>

      <div className="bg-[#12090d] text-white">
        <SiteHeader lang={lang} path={path} />
      </div>

      <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-10">{children}</main>

      <SiteFooter lang={lang} />
    </div>
  );
}