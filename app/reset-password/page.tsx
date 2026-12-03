import Chrome from "@/components/Chrome";
import ResetPasswordForm from "@/components/ResetPasswordForm";

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string; token?: string; email?: string }>;
}) {
  const { lang: q, token, email } = await searchParams;
  const lang = q === "en" ? "en" : "fr";

  // FR/EN switch par token aur email URL mein bane rahein
  const params = new URLSearchParams();
  if (token) params.set("token", token);
  if (email) params.set("email", email);
  const qs = params.toString();
  const path = qs ? `/reset-password?${qs}` : "/reset-password";

  return (
    <Chrome lang={lang} path={path}>
      <ResetPasswordForm lang={lang} token={token ?? ""} email={email ?? ""} />
    </Chrome>
  );
}