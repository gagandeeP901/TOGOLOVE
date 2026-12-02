import Link from "next/link";
import Chrome from "@/components/Chrome";
import { MOCK_MATCHES, TEXT, formatDate } from "@/lib/matches-demo";

const GOLD = "#c9a24b";
const display = { fontFamily: "var(--font-display), Georgia, serif" };

export default async function MatchsPage({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string }>;
}) {
  const { lang: q } = await searchParams;
  const lang = q === "en" ? "en" : "fr";
  const t = TEXT[lang];
  const regionNames = new Intl.DisplayNames([lang], { type: "region" });

  // Contract §11: only awaiting_consent and both_accepted are listed
  const visible = MOCK_MATCHES.filter(
    (m) => m.status === "awaiting_consent" || m.status === "both_accepted"
  );

  return (
    <Chrome lang={lang} path="/matchs">
      <p className="mb-6 rounded-xl border border-[#c9a24b]/40 bg-[#c9a24b]/10 px-4 py-2 text-center text-xs text-neutral-700">
        {t.demo}
      </p>

      <h1 className="mb-8 text-center text-3xl sm:text-4xl" style={display}>
        {t.title}
      </h1>

      {visible.length === 0 ? (
        <p className="rounded-2xl border border-[#c9a24b]/30 bg-white p-8 text-center text-neutral-600">
          {t.empty}
        </p>
      ) : (
        <ul className="space-y-4">
          {visible.map((m) => (
            <li
              key={m.id}
              className="rounded-3xl border border-[#c9a24b]/30 bg-white p-6 shadow-xl shadow-black/5"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-2xl" style={display}>
                    {m.partner.first_name}, {m.partner.age} {t.years}
                  </h2>
                  <p className="mt-1 text-sm text-neutral-600">
                    {m.partner.city},{" "}
                    {regionNames.of(m.partner.country_of_residence) ?? m.partner.country_of_residence}
                  </p>
                </div>
                <span
                  className="rounded-full border px-3 py-1 text-xs font-semibold"
                  style={{ borderColor: GOLD, color: GOLD }}
                >
                  {m.status === "both_accepted" ? t.confirmed : t.awaiting}
                </span>
              </div>

              {m.status === "awaiting_consent" && (
                <p className="mt-3 text-xs text-neutral-500">
                  {t.respondBy} {formatDate(m.expires_at, lang)}
                </p>
              )}

              <Link
                href={`/matchs/${m.id}?lang=${lang}`}
                className="mt-5 inline-block rounded-full bg-[#c9a24b] px-8 py-2.5 text-sm font-semibold text-[#12090d] hover:bg-[#e6c97a]"
              >
                {t.view}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </Chrome>
  );
}