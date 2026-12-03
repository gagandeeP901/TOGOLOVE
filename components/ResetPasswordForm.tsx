"use client";

import { useState } from "react";
import Link from "next/link";
import { resetPassword, ApiError } from "@/lib/api";

type Lang = "fr" | "en";

const display = { fontFamily: "var(--font-display), Georgia, serif" };

const T = {
  fr: {
    title: "Nouveau mot de passe",
    email: "E-mail",
    password: "Nouveau mot de passe",
    confirm: "Confirmer le mot de passe",
    submit: "Changer le mot de passe",
    saving: "Enregistrement...",
    ok: "Votre mot de passe a été modifié. Vous pouvez vous connecter.",
    demo: "Mode démonstration : le mot de passe n'a pas été modifié.",
    login: "Se connecter",
    again: "Demander un nouveau lien",
    noToken: "Ce lien est incomplet. Demandez un nouveau lien de réinitialisation.",
    invEmail: "Adresse e-mail invalide.",
    short: "8 caractères minimum.",
    mismatch: "Les mots de passe ne correspondent pas.",
    tooMany: "Trop de tentatives. Réessayez dans une minute.",
    network: "Connexion impossible. Réessayez plus tard.",
    generic: "Une erreur est survenue. Réessayez.",
  },
  en: {
    title: "New password",
    email: "Email",
    password: "New password",
    confirm: "Confirm password",
    submit: "Change password",
    saving: "Saving...",
    ok: "Your password has been changed. You can now log in.",
    demo: "Demo mode: the password was not changed.",
    login: "Log in",
    again: "Request a new link",
    noToken: "This link is incomplete. Please request a new reset link.",
    invEmail: "Invalid email address.",
    short: "At least 8 characters.",
    mismatch: "Passwords do not match.",
    tooMany: "Too many attempts. Try again in a minute.",
    network: "Cannot connect. Please try again later.",
    generic: "Something went wrong. Please try again.",
  },
} as const;

const inputCls =
  "mt-1 w-full rounded-xl border border-[#c9a24b]/40 bg-white px-4 py-3 text-sm outline-none focus:border-[#c9a24b]";

export default function ResetPasswordForm({
  lang,
  token,
  email: emailFromLink,
}: {
  lang: Lang;
  token: string;
  email: string;
}) {
  const t = T[lang];
  const [email, setEmail] = useState(emailFromLink);
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [demo, setDemo] = useState(false);
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) return setError(t.invEmail);
    if (password.length < 8) return setError(t.short);
    if (password !== confirm) return setError(t.mismatch);

    setLoading(true);
    try {
      await resetPassword(
        {
          email: email.trim(),
          token,
          password,
          password_confirmation: confirm,
        },
        lang
      );
      setDone(true);
    } catch (err) {
      if (err instanceof ApiError) {
        if (err.code === "mock_mode") {
          setDemo(true);
          setDone(true);
        } else if (err.status === 429) setError(t.tooMany);
        else if (err.status === 0) setError(t.network);
        else {
          const first =
            err.errors?.token?.[0] ??
            err.errors?.password?.[0] ??
            err.errors?.email?.[0];
          setError(first ?? t.generic);
        }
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

      {!token ? (
        <div className="mt-4 text-center">
          <p className="text-sm text-neutral-700">{t.noToken}</p>
          <Link
            href={`/forgot-password?lang=${lang}`}
            className="mt-4 inline-block text-sm text-[#c9a24b] underline"
          >
            {t.again}
          </Link>
        </div>
      ) : done ? (
        <div className="mt-4 text-center">
          <p className="text-sm text-neutral-700">{t.ok}</p>
          {demo && <p className="mt-3 text-xs text-neutral-500">{t.demo}</p>}
          <Link
            href={`/connexion?lang=${lang}`}
            className="mt-5 inline-block rounded-full bg-[#c9a24b] px-8 py-2.5 text-sm font-semibold text-[#12090d] hover:bg-[#e6c97a]"
          >
            {t.login}
          </Link>
        </div>
      ) : (
        <form onSubmit={onSubmit} noValidate className="mt-4 space-y-4">
          <label className="block text-sm font-medium text-neutral-700">
            {t.email}
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              className={inputCls}
            />
          </label>
          <label className="block text-sm font-medium text-neutral-700">
            {t.password}
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="new-password"
              className={inputCls}
            />
          </label>
          <label className="block text-sm font-medium text-neutral-700">
            {t.confirm}
            <input
              type="password"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              autoComplete="new-password"
              className={inputCls}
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
            {loading ? t.saving : t.submit}
          </button>
        </form>
      )}
    </div>
  );
}