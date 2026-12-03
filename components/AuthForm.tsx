"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import type { ReactNode } from "react";
import Chrome from "./Chrome";

type Lang = "fr" | "en";
type Mode = "login" | "register";

const GOLD = "#c9a24b";
const display = { fontFamily: "var(--font-display), Georgia, serif" };

const T = {
  fr: {
    demo: "Mode démonstration : aucune donnée n'est envoyée.",
    loginTitle: "Connexion",
    loginSub: "Accédez à votre espace membre.",
    registerTitle: "Créer votre compte",
    registerSub: "Première étape avant de remplir votre candidature.",
    email: "Adresse e-mail",
    password: "Mot de passe",
    confirm: "Confirmer le mot de passe",
    termsPre: "J'accepte les ",
    termsLink: "conditions d'utilisation",
    privacyPre: "J'accepte la ",
    privacyLink: "politique de confidentialité",
    btnLogin: "Se connecter",
    btnRegister: "Créer mon compte",
    noAccount: "Pas encore de compte ?",
    createLink: "Créer un compte",
    haveAccount: "Déjà un compte ?",
    loginLink: "Se connecter",
    forgot: "Mot de passe oublié ?",
    eEmail: "Adresse e-mail invalide.",
    ePwd: "Au moins 8 caractères.",
    eMatch: "Les mots de passe ne correspondent pas.",
    eAccept: "Vous devez accepter pour continuer.",
  },
  en: {
    demo: "Demo mode: no data is sent.",
    loginTitle: "Log in",
    loginSub: "Access your member area.",
    registerTitle: "Create your account",
    registerSub: "First step before filling in your application.",
    email: "Email address",
    password: "Password",
    confirm: "Confirm password",
    termsPre: "I accept the ",
    termsLink: "terms of use",
    privacyPre: "I accept the ",
    privacyLink: "privacy policy",
    btnLogin: "Log in",
    btnRegister: "Create my account",
    noAccount: "No account yet?",
    createLink: "Create an account",
    haveAccount: "Already have an account?",
    loginLink: "Log in",
    forgot: "Forgot password?",
    eEmail: "Invalid email address.",
    ePwd: "At least 8 characters.",
    eMatch: "Passwords do not match.",
    eAccept: "You must accept to continue.",
  },
};

function Field({ label, error, children }: { label: string; error?: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-neutral-800">{label}</span>
      {children}
      {error && <span className="mt-1 block text-xs text-red-600">{error}</span>}
    </label>
  );
}

const inp = (err?: string) =>
  `w-full rounded-xl border bg-white px-4 py-3 text-[15px] outline-none transition focus:border-[#c9a24b] focus:ring-2 focus:ring-[#c9a24b]/30 ${
    err ? "border-red-400" : "border-neutral-300"
  }`;

export default function AuthForm({ mode, lang }: { mode: Mode; lang: Lang }) {
  const t = T[lang];
  const router = useRouter();
  const isRegister = mode === "register";

  // Contract §6 field names
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordConfirmation, setPasswordConfirmation] = useState("");
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [acceptedPrivacy, setAcceptedPrivacy] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sending, setSending] = useState(false);

  const submit = async () => {
    const e: Record<string, string> = {};
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) e.email = t.eEmail;
    if (password.length < 8) e.password = t.ePwd;
    if (isRegister) {
      if (passwordConfirmation !== password) e.password_confirmation = t.eMatch;
      if (!acceptedTerms) e.accepted_terms = t.eAccept;
      if (!acceptedPrivacy) e.accepted_privacy = t.eAccept;
    }
    setErrors(e);
    if (Object.keys(e).length > 0) return;

    // DEMO: baad mein ye POST /api/v1/auth/register ya /auth/login call karega (contract §6)
    setSending(true);
    await new Promise((r) => setTimeout(r, 800));
    router.push(isRegister ? `/postuler?lang=${lang}` : `/statut?lang=${lang}`);
  };

  return (
    <Chrome lang={lang} path={isRegister ? "/inscription" : "/connexion"}>
      <p className="mb-6 rounded-xl border border-[#c9a24b]/40 bg-[#c9a24b]/10 px-4 py-2 text-center text-xs text-neutral-700">
        {t.demo}
      </p>

      <div className="mx-auto max-w-md rounded-3xl border border-[#c9a24b]/30 bg-white p-6 shadow-xl shadow-black/5 sm:p-10">
        <h1 className="text-3xl" style={display}>
          {isRegister ? t.registerTitle : t.loginTitle}
        </h1>
        <p className="mb-8 mt-1 text-sm text-neutral-600">{isRegister ? t.registerSub : t.loginSub}</p>

        <div className="space-y-5">
          <Field label={t.email} error={errors.email}>
            <input
              type="email"
              className={inp(errors.email)}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
            />
          </Field>

          <Field label={t.password} error={errors.password}>
            <input
              type="password"
              className={inp(errors.password)}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete={isRegister ? "new-password" : "current-password"}
            />
          </Field>

          {!isRegister && (
            <p className="-mt-2 text-right text-sm">
              <Link
                href={`/forgot-password?lang=${lang}`}
                className="underline underline-offset-2"
                style={{ color: GOLD }}
              >
                {t.forgot}
              </Link>
            </p>
          )}

          {isRegister && (
            <>
              <Field label={t.confirm} error={errors.password_confirmation}>
                <input
                  type="password"
                  className={inp(errors.password_confirmation)}
                  value={passwordConfirmation}
                  onChange={(e) => setPasswordConfirmation(e.target.value)}
                  autoComplete="new-password"
                />
              </Field>

              <div>
                <label className="flex items-start gap-3 text-sm">
                  <input
                    type="checkbox"
                    className="mt-1 h-4 w-4 accent-[#c9a24b]"
                    checked={acceptedTerms}
                    onChange={(e) => setAcceptedTerms(e.target.checked)}
                  />
                  <span>
                    {t.termsPre}
                    <Link
                      href={`/conditions?lang=${lang}`}
                      target="_blank"
                      className="underline underline-offset-2"
                      style={{ color: GOLD }}
                    >
                      {t.termsLink}
                    </Link>
                  </span>
                </label>
                {errors.accepted_terms && <p className="mt-1 text-xs text-red-600">{errors.accepted_terms}</p>}
              </div>

              <div>
                <label className="flex items-start gap-3 text-sm">
                  <input
                    type="checkbox"
                    className="mt-1 h-4 w-4 accent-[#c9a24b]"
                    checked={acceptedPrivacy}
                    onChange={(e) => setAcceptedPrivacy(e.target.checked)}
                  />
                  <span>
                    {t.privacyPre}
                    <Link
                      href={`/confidentialite?lang=${lang}`}
                      target="_blank"
                      className="underline underline-offset-2"
                      style={{ color: GOLD }}
                    >
                      {t.privacyLink}
                    </Link>
                  </span>
                </label>
                {errors.accepted_privacy && <p className="mt-1 text-xs text-red-600">{errors.accepted_privacy}</p>}
              </div>
            </>
          )}
        </div>

        <button
          onClick={submit}
          disabled={sending}
          className="mt-8 w-full rounded-full bg-[#c9a24b] px-8 py-3.5 font-semibold text-[#12090d] hover:bg-[#e6c97a] disabled:opacity-60"
        >
          {sending ? "…" : isRegister ? t.btnRegister : t.btnLogin}
        </button>

        <p className="mt-6 text-center text-sm text-neutral-600">
          {isRegister ? t.haveAccount : t.noAccount}{" "}
          <Link
            href={`${isRegister ? "/connexion" : "/inscription"}?lang=${lang}`}
            className="font-semibold underline underline-offset-2"
            style={{ color: GOLD }}
          >
            {isRegister ? t.loginLink : t.createLink}
          </Link>
        </p>
      </div>
    </Chrome>
  );
}