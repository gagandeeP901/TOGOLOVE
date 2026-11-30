import AuthForm from "@/components/AuthForm";

export default async function Page({ searchParams }: { searchParams: Promise<{ lang?: string }> }) {
  const { lang } = await searchParams;
  return <AuthForm mode="register" lang={lang === "en" ? "en" : "fr"} />;
}