import Link from "next/link";
import { notFound } from "next/navigation";
import Chrome from "@/components/Chrome";
import MatchRespond from "@/components/MatchRespond";
import { TEXT, formatDate, getMockMatch } from "@/lib/matches-demo";

const GOLD = "#c9a24b";
const display = { fontFamily: "var(--font-display), Georgia, serif" };

export default async function MatchDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ lang?: string }>;
}) {
  const { id } = await params;
  const { lang: q } = await searchParams;
  const lang = q === "en" ? "en" : "fr";
  const t = TEXT[lang];

  const match = getMockMatch(Number(id));
  if (!match || (match.status !== "awaiting_consent" && match.status !== "both_accepted")) {
    notFound();
  }

  const regionNames = new Intl.DisplayNames([lang], { type: "region" });
  const p = match.partner;
  const accepted = match.status === "both_accepted";

  const rows: [string, string][] = [
    [t.city, p.city],
    [t.country, regionNames.of(p.country_of_residence) ?? p.country_of_residence],
    [t.profession, p.profession],
    [t.looking, t[p.looking_for]],
  ];

  return (
    <Chrome lang={lang} path={`/matchs/${match.id}`}>
      <p className="mb-6 rounded-xl border border-[#c9a24b]/40 bg-[#c9a24b]/10 px-4 py-2 text-center text-xs text-neutral-700">
        {t.demo}
      </p>

      <Link
        href={`/matchs?lang=${lang}`}
        className="mb-6 inline-block text-sm font-medium underline underline-offset-4"
        style={{ color: GOLD }}
      >
        ← {t.back}
      </Link>

      <div className="rounded-3xl border border-[#c9a24b]/30 bg-white p-6 shadow-xl shadow-black/5 sm:p-10">
        <h1 className="text-3xl" style={display}>
          {p.first_name}, {p.age} {t.years}
        </h1>

        <dl className="mt-6 divide-y divide-neutral-200 rounded-2xl border border-neutral-200">
          {rows.map(([k, v]) => (
            <div key={k} className="grid gap-1 px-5 py-3 text-sm sm:grid-cols-[1fr_1.4fr]">
              <dt className="text-neutral-500">{k}</dt>
              <dd className="break-words font-medium">{v}</dd>
            </div>
          ))}
        </dl>

        <h2
          className="mb-2 mt-8 text-sm font-semibold uppercase tracking-widest"
          style={{ color: GOLD }}
        >
          {t.note}
        </h2>
        <p className="leading-relaxed text-neutral-700">{match.admin_note}</p>

        {!accepted && (
          <>
            <p className="mt-6 text-xs text-neutral-500">
              {t.respondBy} {formatDate(match.expires_at, lang)}
            </p>
            <p className="mt-2 text-sm text-neutral-600">{t.privacy}</p>
            <div className="mt-6">
              <MatchRespond lang={lang} />
            </div>
          </>
        )}

        {accepted && (
          <>
            <p className="mt-8 rounded-xl border border-[#c9a24b]/40 bg-[#c9a24b]/10 px-4 py-3 text-sm text-neutral-700">
              {t.bothAccepted}
            </p>

            <h2
              className="mb-3 mt-8 text-sm font-semibold uppercase tracking-widest"
              style={{ color: GOLD }}
            >
              {t.photos}
            </h2>
            <div className="grid grid-cols-5 gap-2">
              {p.photos.length > 0
                ? p.photos.map((ph) => (
                    <div key={ph.slot} className="aspect-[3/4] overflow-hidden rounded-xl bg-neutral-200">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={ph.url} alt={`${t.photoSoon} ${ph.slot}`} className="h-full w-full object-cover" />
                    </div>
                  ))
                : [1, 2, 3, 4, 5].map((n) => (
                    <div
                      key={n}
                      className="flex aspect-[3/4] items-center justify-center rounded-xl bg-neutral-200 text-xs text-neutral-500"
                    >
                      {t.photoSoon} {n}
                    </div>
                  ))}
            </div>

            {p.contact && (
              <>
                <h2
                  className="mb-3 mt-8 text-sm font-semibold uppercase tracking-widest"
                  style={{ color: GOLD }}
                >
                  {t.contact}
                </h2>
                <dl className="divide-y divide-neutral-200 rounded-2xl border border-neutral-200">
                  <div className="grid gap-1 px-5 py-3 text-sm sm:grid-cols-[1fr_1.4fr]">
                    <dt className="text-neutral-500">{t.phone}</dt>
                    <dd className="break-words font-medium">{p.contact.phone}</dd>
                  </div>
                  <div className="grid gap-1 px-5 py-3 text-sm sm:grid-cols-[1fr_1.4fr]">
                    <dt className="text-neutral-500">{t.tiktok}</dt>
                    <dd className="break-words font-medium">@{p.contact.tiktok_username}</dd>
                  </div>
                </dl>
              </>
            )}
          </>
        )}
      </div>
    </Chrome>
  );
}