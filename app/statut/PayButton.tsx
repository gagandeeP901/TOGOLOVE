"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function PayButton({ label, lang }: { label: string; lang: "fr" | "en" }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  // DEMO: baad mein ye POST /api/v1/payments/initiate call karega,
  // aur browser ko response ke checkout_url par bhejega (contract §8).
  // Contract ke hisaab se status "payment_pending" ho jata hai.
  // Provider ke checkout se user /paiement/retour par wapas aata hai.
  // Frontend kabhi khud "paid" mark nahi karta.
  const onClick = async () => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    router.push(`/paiement/retour?lang=${lang}&status=pending`);
  };

  return (
    <button
      onClick={onClick}
      disabled={loading}
      className="rounded-full bg-[#c9a24b] px-10 py-3.5 font-semibold text-[#12090d] hover:bg-[#e6c97a] disabled:opacity-60"
    >
      {loading ? "…" : label}
    </button>
  );
}