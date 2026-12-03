"use client";

import { useState } from "react";
import Link from "next/link";
import { forgotPassword, ApiError } from "@/lib/api";

type Lang = "fr" | "en";

const display = { fontFamily: "var(--font-display), Georgia, serif" };

const T = {
  fr: {
    title: "Mot de passe oublié",
    sub: "Entrez votre e-mail. Si un compte existe, vous recevrez un lien pour choisir un nouveau mot de passe.",
    email: "E-mail",
    send: "Envoyer le lien",
    sending: "Envoi...",
    sent: "Si un compte existe avec cet e-mail, un lien vient d'être envoyé. Pensez à vérifier vos courriers indésirables.",
    demo: "Mode démonstration : aucun e-mail n'est réellement envoyé.",
    back: "Retour à la connexion",
    invalid: "Adresse e-mail invalide.",
    tooMany: "Trop de tentatives. Réessayez dans une minute.",
    network: "Connexion impossible. Réessayez plus tard.",
    generic: "Une erreur est survenue. Réessayez.",
  },
  en: {
    title: "Forgot password",
    sub: "Enter your email. If an account exists, you will receive a link to choose a new password.",
    email: "Email",
    send: "Send link",
    sending: "Sending...",
    sent: "If an account exists with this email, a link has just been sent. Please check your spam folder too.",
    demo: "Demo mode: no email is actually sent.",
    back: "Back to login",
    invalid: "Invalid email address.",
    tooMany: "Too many attempts. Try again in a minute.",
    network: "Cannot connect. Please try again later.",
    generic: "Something went wrong. Please try again.",
  },
} as const;

export default function ForgotPasswordForm({ lang }: { lang: Lang }) {
  const t = T[lang];
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [demo, setDemo] = useState(false);
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
      setError(t.invalid);
      return;
    }
    setLoading(true);
    try {
      await forgotPassword(email.trim(), lang);
      setDone(true);
    } catch (err) {
      if (err instanceof ApiError) {
        if (err.code === "mock_mode") {
          setDemo(true);
          setDone(true);
        } else if (err.status === 429) setError(t.tooMany);
        else if (err.status === 0) setError(t.network);
        else if (err.errors?.email?.[0]) setError(err.errors.email[0]);
        else setError(t.generic);
      } else setError(t.generic);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-md rounded-3xl border border-[#c9a24b]/30 bg-white p-8 shadow-xl shadow-black/5">
      <h1 className="mb-2 text-center text-3xl" style={display}>
        {t.title}
      </h1>

      {done ? (
        <>
          <p className="mt-4 text-center text-sm text-neutral-700">{t.sent}</p>
          {demo && <p className="mt-3 text-center text-xs text-neutral-500">{t.demo}</p>}
        </>
      ) : (
        <form onSubmit={onSubmit} noValidate className="mt-4 space-y-4">
          <p className="text-center text-sm text-neutral-600">{t.sub}</p>
          <label className="block text-sm font-medium text-neutral-700">
            {t.email}
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              className="mt-1 w-full rounded-xl border border-[#c9a24b]/40 bg-white px-4 py-3 text-sm outline-none focus:border-[#c9a24b]"
            />
          </label>
          {error && (
            <p role="alert" className="text-sm text-red-600">
              {error}
            </p>
          )}
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-full bg-[#c9a24b] px-8 py-3 text-sm font-semibold text-[#12090d] hover:bg-[#e6c97a] disabled:opacity-60"
          >
            {loading ? t.sending : t.send}
          </button>
        </form>
      )}

      <p className="mt-6 text-center text-sm">
        <Link href={`/connexion?lang=${lang}`} className="text-[#c9a24b] underline">
          {t.back}
        </Link>
      </p>
    </div>
  );
}