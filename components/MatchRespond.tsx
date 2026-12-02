"use client";

import { useState } from "react";
import { TEXT, type Lang } from "@/lib/matches-demo";

const GOLD = "#c9a24b";

export default function MatchRespond({ lang }: { lang: Lang }) {
  const t = TEXT[lang];
  const [answer, setAnswer] = useState<"accepted" | "declined" | null>(null);
  const [sending, setSending] = useState(false);

  // DEMO: later this becomes POST /api/v1/matches/{id}/respond
  const respond = async (decision: "accepted" | "declined") => {
    setSending(true);
    await new Promise((r) => setTimeout(r, 600));
    setAnswer(decision);
    setSending(false);
  };

  if (answer) {
    return (
      <p
        className="rounded-xl border px-4 py-3 text-sm text-neutral-700"
        style={{ borderColor: `${GOLD}66`, background: `${GOLD}1a` }}
      >
        {answer === "accepted" ? t.answeredAccepted : t.answeredDeclined}
      </p>
    );
  }

  return (
    <div className="flex flex-col gap-3 sm:flex-row">
      <button
        onClick={() => respond("accepted")}
        disabled={sending}
        className="rounded-full bg-[#c9a24b] px-10 py-3 font-semibold text-[#12090d] hover:bg-[#e6c97a] disabled:opacity-60"
      >
        {sending ? t.sending : t.accept}
      </button>
      <button
        onClick={() => respond("declined")}
        disabled={sending}
        className="rounded-full border border-neutral-300 px-10 py-3 font-semibold hover:bg-neutral-50 disabled:opacity-60"
      >
        {t.decline}
      </button>
    </div>
  );
}