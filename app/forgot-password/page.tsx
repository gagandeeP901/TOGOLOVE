import Chrome from "@/components/Chrome";
import ForgotPasswordForm from "@/components/ForgotPasswordForm";

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string }>;
}) {
  const { lang: q } = await searchParams;
  const lang = q === "en" ? "en" : "fr";
  return (
    <Chrome lang={lang} path="/forgot-password">
      <ForgotPasswordForm lang={lang} />
    </Chrome>
  );
}