// DEMO data. Same JSON shapes as contract §11. No real people, no real photos.
// Jab backend ready ho, ye file hata kar API se data lenge.

export type Lang = "fr" | "en";
export type MatchStatus = "proposed" | "awaiting_consent" | "both_accepted" | "declined" | "expired";
export type Consent = "pending" | "accepted" | "declined";

export type MatchPhoto = { slot: number; url: string; expires_at: string };

export type MatchPartner = {
  first_name: string;
  age: number;
  city: string;
  country_of_residence: string;
  profession: string;
  looking_for: "marriage" | "serious_relationship";
  photos: MatchPhoto[];
  contact: { phone: string; tiktok_username: string } | null;
};

export type Match = {
  id: number;
  status: MatchStatus;
  my_consent: Consent;
  proposed_at: string;
  expires_at: string;
  admin_note: string;
  partner: MatchPartner;
};

export const MOCK_MATCHES: Match[] = [
  {
    id: 31,
    status: "awaiting_consent",
    my_consent: "pending",
    proposed_at: "2026-12-05T09:00:00Z",
    expires_at: "2026-12-12T09:00:00Z",
    admin_note: "Vous partagez les mêmes valeurs et le même projet de vie.",
    partner: {
      first_name: "Ama",
      age: 29,
      city: "Lomé",
      country_of_residence: "TG",
      profession: "Teacher",
      looking_for: "marriage",
      photos: [],
      contact: null,
    },
  },
  {
    id: 32,
    status: "both_accepted",
    my_consent: "accepted",
    proposed_at: "2026-11-20T09:00:00Z",
    expires_at: "2026-11-27T09:00:00Z",
    admin_note: "Deux profils sérieux, avec des objectifs proches.",
    partner: {
      first_name: "Kossi",
      age: 31,
      city: "Paris",
      country_of_residence: "FR",
      profession: "Engineer",
      looking_for: "serious_relationship",
      photos: [],
      contact: { phone: "+22890000000", tiktok_username: "demo_user" },
    },
  },
];

export function getMockMatch(id: number): Match | undefined {
  return MOCK_MATCHES.find((m) => m.id === id);
}

export function formatDate(iso: string, lang: Lang): string {
  return new Date(iso).toLocaleDateString(lang === "fr" ? "fr-FR" : "en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

export const TEXT = {
  fr: {
    demo: "Mode démonstration : données fictives.",
    title: "Vos mises en relation",
    empty: "Aucune proposition pour le moment. Notre équipe vous contactera dès qu'une personne correspond à votre profil.",
    awaiting: "En attente de votre réponse",
    confirmed: "Mise en relation confirmée",
    respondBy: "À répondre avant le",
    view: "Voir",
    back: "Retour aux propositions",
    note: "Message de notre équipe",
    years: "ans",
    city: "Ville",
    country: "Pays",
    profession: "Profession",
    looking: "Recherche",
    marriage: "Mariage",
    serious_relationship: "Relation sérieuse",
    privacy: "Les photos et les coordonnées ne sont partagées que si vous acceptez tous les deux.",
    accept: "Accepter",
    decline: "Refuser",
    sending: "Envoi…",
    answeredAccepted: "Votre réponse a été enregistrée. Nous vous informerons dès que la mise en relation est confirmée.",
    answeredDeclined: "Vous avez refusé cette proposition. Elle n'est plus disponible.",
    bothAccepted: "Vous avez tous les deux accepté. Voici les coordonnées de la personne.",
    photos: "Photos",
    photoSoon: "Photo",
    contact: "Coordonnées",
    phone: "Téléphone",
    tiktok: "TikTok",
    payTitle: "Paiement",
    payPending: "Vérification du paiement en cours…",
    payPaid: "Paiement confirmé. Vous êtes maintenant membre actif.",
    payFailed: "Le paiement a échoué. Vous pouvez réessayer depuis la page de statut.",
    payCancelled: "Le paiement a été annulé. Vous pouvez réessayer depuis la page de statut.",
    toStatus: "Retour au statut",
    toMatches: "Voir mes propositions",
  },
  en: {
    demo: "Demo mode: sample data.",
    title: "Your introductions",
    empty: "No proposals yet. Our team will contact you as soon as someone matches your profile.",
    awaiting: "Waiting for your answer",
    confirmed: "Introduction confirmed",
    respondBy: "Answer before",
    view: "View",
    back: "Back to proposals",
    note: "Message from our team",
    years: "years old",
    city: "City",
    country: "Country",
    profession: "Profession",
    looking: "Looking for",
    marriage: "Marriage",
    serious_relationship: "Serious relationship",
    privacy: "Photos and contact details are only shared if you both accept.",
    accept: "Accept",
    decline: "Decline",
    sending: "Sending…",
    answeredAccepted: "Your answer has been saved. We will let you know as soon as the introduction is confirmed.",
    answeredDeclined: "You declined this proposal. It is no longer available.",
    bothAccepted: "You both accepted. Here are the person's contact details.",
    photos: "Photos",
    photoSoon: "Photo",
    contact: "Contact details",
    phone: "Phone",
    tiktok: "TikTok",
    payTitle: "Payment",
    payPending: "Checking your payment…",
    payPaid: "Payment confirmed. You are now an active member.",
    payFailed: "The payment failed. You can try again from the status page.",
    payCancelled: "The payment was cancelled. You can try again from the status page.",
    toStatus: "Back to status",
    toMatches: "View my proposals",
  },
} as const;