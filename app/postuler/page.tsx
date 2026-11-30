import { getConfig } from "@/lib/api";
import ApplicationWizard from "./ApplicationWizard";

export default async function PostulerPage({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string }>;
}) {
  const { lang: q } = await searchParams;
  const lang = q === "en" ? "en" : "fr";
  const config = await getConfig();
  return <ApplicationWizard lang={lang} config={config} />;
}