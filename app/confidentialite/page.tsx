import LegalPage from "@/components/LegalPage";

export default async function Page({ searchParams }: { searchParams: Promise<{ lang?: string }> }) {
  const { lang } = await searchParams;
  return <LegalPage lang={lang === "en" ? "en" : "fr"} kind="privacy" />;
}