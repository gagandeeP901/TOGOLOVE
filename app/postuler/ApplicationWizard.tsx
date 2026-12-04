"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { getCountryCallingCode } from "libphonenumber-js";
import type { CountryCode } from "libphonenumber-js";
import type { Config } from "@/lib/types";
import { minAgeFor, LOWEST_MIN_AGE, MIN_AGE_BY_GENDER } from "@/lib/age-rules";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

type Lang = "fr" | "en";

const GOLD = "#c9a24b";
const display = { fontFamily: "var(--font-display), Georgia, serif" };

// Contract §3 enums (exact values)
const GENDER = [
  { v: "male", fr: "Homme", en: "Man" },
  { v: "female", fr: "Femme", en: "Woman" },
];
const MARITAL = [
  { v: "single", fr: "Célibataire", en: "Single" },
  { v: "divorced", fr: "Divorcé(e)", en: "Divorced" },
  { v: "widowed", fr: "Veuf / Veuve", en: "Widowed" },
];
const LOOKING = [
  { v: "marriage", fr: "Mariage", en: "Marriage" },
  { v: "serious_relationship", fr: "Relation sérieuse", en: "Serious relationship" },
];

// ISO 3166-1 alpha-2 (contract §2): sabhi countries. Names Intl.DisplayNames se
// FR/EN me khud aate hain. Togo hamesha sabse upar, baaki A-Z.
const COUNTRIES = [
  "TG",
  "AD", "AE", "AF", "AG", "AI", "AL", "AM", "AO", "AR", "AS", "AT", "AU", "AW", "AX", "AZ",
  "BA", "BB", "BD", "BE", "BF", "BG", "BH", "BI", "BJ", "BL", "BM", "BN", "BO", "BQ", "BR", "BS", "BT", "BW", "BY", "BZ",
  "CA", "CC", "CD", "CF", "CG", "CH", "CI", "CK", "CL", "CM", "CN", "CO", "CR", "CU", "CV", "CW", "CX", "CY", "CZ",
  "DE", "DJ", "DK", "DM", "DO", "DZ",
  "EC", "EE", "EG", "EH", "ER", "ES", "ET",
  "FI", "FJ", "FK", "FM", "FO", "FR",
  "GA", "GB", "GD", "GE", "GF", "GG", "GH", "GI", "GL", "GM", "GN", "GP", "GQ", "GR", "GT", "GU", "GW", "GY",
  "HK", "HN", "HR", "HT", "HU",
  "ID", "IE", "IL", "IM", "IN", "IQ", "IR", "IS", "IT",
  "JE", "JM", "JO", "JP",
  "KE", "KG", "KH", "KI", "KM", "KN", "KP", "KR", "KW", "KY", "KZ",
  "LA", "LB", "LC", "LI", "LK", "LR", "LS", "LT", "LU", "LV", "LY",
  "MA", "MC", "MD", "ME", "MF", "MG", "MH", "MK", "ML", "MM", "MN", "MO", "MP", "MQ", "MR", "MS", "MT", "MU", "MV", "MW", "MX", "MY", "MZ",
  "NA", "NC", "NE", "NF", "NG", "NI", "NL", "NO", "NP", "NR", "NU", "NZ",
  "OM",
  "PA", "PE", "PF", "PG", "PH", "PK", "PL", "PM", "PN", "PR", "PS", "PT", "PW", "PY",
  "QA",
  "RE", "RO", "RS", "RU", "RW",
  "SA", "SB", "SC", "SD", "SE", "SG", "SH", "SI", "SJ", "SK", "SL", "SM", "SN", "SO", "SR", "SS", "ST", "SV", "SX", "SY", "SZ",
  "TC", "TD", "TH", "TJ", "TK", "TL", "TM", "TN", "TO", "TR", "TT", "TV", "TW", "TZ",
  "UA", "UG", "US", "UY", "UZ",
  "VA", "VC", "VE", "VG", "VI", "VN", "VU",
  "WF", "WS",
  "YE", "YT",
  "ZA", "ZM", "ZW",
];

// Country ka phone code, jaise IN -> "91", MA -> "212"
function dialCode(c: string): string {
  try {
    return getCountryCallingCode(c as CountryCode);
  } catch {
    return "";
  }
}

// Search ke liye: chhota akshar + accent hata do (Côte -> cote)
function norm(s: string): string {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

const fr = {
  demo: "Mode démonstration : aucune donnée n'est envoyée.",
  pageTitle: "Votre candidature",
  stepNames: ["Profil", "Photos", "Vérification"],
  s1Title: "Votre profil",
  s1Sub: "Tous les champs sont obligatoires, sauf ceux marqués « facultatif ».",
  optional: "facultatif",
  select: "Choisir…",
  searchCountry: "Rechercher un pays…",
  noCountry: "Aucun pays trouvé",
  yes: "Oui",
  no: "Non",
  notSpecified: "Non précisé",
  f_full_name: "Nom complet",
  f_dob: "Date de naissance",
  dobPickGender: "Choisissez d'abord votre genre.",
  ruleFemale: (n: number) => `Femmes : ${n} ans minimum`,
  ruleMale: (n: number) => `Hommes : ${n} ans minimum`,
  f_gender: "Genre",
  f_nationality: "Nationalité",
  nationalityValue: "Togolaise",
  f_country: "Pays de résidence",
  f_city: "Ville",
  f_phone: "Téléphone",
  phoneHint: "Format international, ex. +22890123456",
  f_profession: "Profession",
  f_marital: "Situation matrimoniale",
  f_looking: "Je recherche",
  f_age_min: "Âge minimum souhaité",
  f_age_max: "Âge maximum souhaité",
  f_children: "Avez-vous des enfants ?",
  f_education: "Niveau d'études",
  f_tiktok: "Nom d'utilisateur TikTok",
  tiktokHint: "Vous devez suivre la page officielle TOGOLOVE sur TikTok. Notre équipe le vérifiera manuellement.",
  tiktokLink: "Ouvrir la page TikTok TOGOLOVE",
  next: "Continuer",
  back: "Retour",
  submit: "Envoyer ma candidature",
  sending: "Envoi en cours…",
  s2Title: (n: number) => `Ajoutez exactement ${n} photos`,
  s2Sub: (mb: number) =>
    `Notre équipe examine vos photos. Elles ne sont montrées à la personne proposée que si vous acceptez tous les deux. Formats JPEG, PNG ou WebP, ${mb} Mo maximum, 600 px minimum.`,
  slot: (i: number) => `Photo ${i}`,
  add: "Ajouter",
  remove: "Retirer",
  counter: (c: number, n: number) => `${c} / ${n} photos`,
  s3Title: "Vérifiez et envoyez",
  s3Sub: "Relisez vos informations avant d'envoyer.",
  s3Warn:
    "Une fois envoyée, votre candidature ne pourra plus être modifiée. Notre équipe l'examinera et vous suivrez le résultat sur la page de statut.",
  reviewPhotos: "Photos",
  yearsOld: (a: number) => `${a} ans`,
  eReq: "Ce champ est obligatoire.",
  eName: "Entre 2 et 150 caractères.",
  eDobInvalid: "Date invalide.",
  eMinAge: (n: number, g: string) =>
    `Pour ${g === "female" ? "les femmes" : "les hommes"}, l'âge minimum est de ${n} ans.`,
  eNat: "Seuls les Togolais peuvent postuler.",
  ePhone: "Format international requis, ex. +22890123456.",
  eTiktok: "2 à 50 caractères : lettres, chiffres, _ ou .",
  eAgeMin: "L'âge minimum doit être d'au moins 18 ans.",
  eAgeMax: "L'âge maximum doit être supérieur ou égal au minimum, et au plus 99.",
  ePhotoType: "Format non accepté (JPEG, PNG ou WebP uniquement).",
  ePhotoDim: "Photo trop petite : 600 px minimum sur le plus petit côté.",
  ePhotoSize: (mb: number) => `Photo trop lourde (maximum ${mb} Mo).`,
  ePhotoCount: (n: number) => `Veuillez ajouter exactement ${n} photos.`,
};

type Dict = typeof fr;

const en: Dict = {
  demo: "Demo mode: no data is sent.",
  pageTitle: "Your application",
  stepNames: ["Profile", "Photos", "Review"],
  s1Title: "Your profile",
  s1Sub: "All fields are required, except those marked “optional”.",
  optional: "optional",
  select: "Select…",
  searchCountry: "Search a country…",
  noCountry: "No country found",
  yes: "Yes",
  no: "No",
  notSpecified: "Not specified",
  f_full_name: "Full name",
  f_dob: "Date of birth",
  dobPickGender: "Please choose your gender first.",
  ruleFemale: (n: number) => `Women: ${n}+ years old`,
  ruleMale: (n: number) => `Men: ${n}+ years old`,
  f_gender: "Gender",
  f_nationality: "Nationality",
  nationalityValue: "Togolese",
  f_country: "Country of residence",
  f_city: "City",
  f_phone: "Phone",
  phoneHint: "International format, e.g. +22890123456",
  f_profession: "Profession",
  f_marital: "Marital status",
  f_looking: "I am looking for",
  f_age_min: "Minimum preferred age",
  f_age_max: "Maximum preferred age",
  f_children: "Do you have children?",
  f_education: "Education level",
  f_tiktok: "TikTok username",
  tiktokHint: "You must follow the official TOGOLOVE page on TikTok. Our team will check this manually.",
  tiktokLink: "Open the TOGOLOVE TikTok page",
  next: "Continue",
  back: "Back",
  submit: "Submit my application",
  sending: "Sending…",
  s2Title: (n: number) => `Add exactly ${n} photos`,
  s2Sub: (mb: number) =>
    `Our team reviews your photos. They are shown to the proposed person only if you both accept. JPEG, PNG or WebP, ${mb} MB maximum, 600 px minimum.`,
  slot: (i: number) => `Photo ${i}`,
  add: "Add",
  remove: "Remove",
  counter: (c: number, n: number) => `${c} / ${n} photos`,
  s3Title: "Review and submit",
  s3Sub: "Please check your information before submitting.",
  s3Warn:
    "Once submitted, your application can no longer be edited. Our team will review it and you can follow the result on the status page.",
  reviewPhotos: "Photos",
  yearsOld: (a: number) => `${a} years old`,
  eReq: "This field is required.",
  eName: "Between 2 and 150 characters.",
  eDobInvalid: "Invalid date.",
  eMinAge: (n: number, g: string) =>
    `For ${g === "female" ? "women" : "men"}, the minimum age is ${n} years.`,
  eNat: "Only Togolese nationals can apply.",
  ePhone: "International format required, e.g. +22890123456.",
  eTiktok: "2 to 50 characters: letters, numbers, _ or .",
  eAgeMin: "Minimum age must be at least 18.",
  eAgeMax: "Maximum age must be greater than or equal to the minimum, and at most 99.",
  ePhotoType: "Unsupported format (JPEG, PNG or WebP only).",
  ePhotoDim: "Photo too small: 600 px minimum on the shortest side.",
  ePhotoSize: (mb: number) => `Photo too large (maximum ${mb} MB).`,
  ePhotoCount: (n: number) => `Please add exactly ${n} photos.`,
};

const T: Record<Lang, Dict> = { fr, en };

// Field names = contract §7 (PUT /api/v1/application/profile)
type Form = {
  full_name: string;
  date_of_birth: string;
  gender: string;
  nationality: string;
  country_of_residence: string;
  city: string;
  phone: string;
  profession: string;
  marital_status: string;
  looking_for: string;
  preferred_age_min: string;
  preferred_age_max: string;
  has_children: string; // "" | "true" | "false"
  education_level: string;
  tiktok_username: string;
};

const EMPTY: Form = {
  full_name: "",
  date_of_birth: "",
  gender: "",
  nationality: "TG",
  country_of_residence: "TG",
  city: "",
  phone: "+228", // Togo ka code, country badalne par apne aap badlega
  profession: "",
  marital_status: "",
  looking_for: "",
  preferred_age_min: "",
  preferred_age_max: "",
  has_children: "",
  education_level: "",
  tiktok_username: "",
};

type Errors = Record<string, string>;

function calcAge(dob: string): number | null {
  const d = new Date(dob + "T00:00:00");
  if (isNaN(d.getTime())) return null;
  const now = new Date();
  let age = now.getFullYear() - d.getFullYear();
  const m = now.getMonth() - d.getMonth();
  if (m < 0 || (m === 0 && now.getDate() < d.getDate())) age--;
  return age;
}

function validateProfile(f: Form, cfg: Config, t: Dict): Errors {
  const e: Errors = {};
  const name = f.full_name.trim();
  if (!name) e.full_name = t.eReq;
  else if (name.length < 2 || name.length > 150) e.full_name = t.eName;

  if (!f.date_of_birth) e.date_of_birth = t.eReq;
  else {
    const age = calcAge(f.date_of_birth);
    if (age === null) e.date_of_birth = t.eDobInvalid;
    else if (GENDER.some((o) => o.v === f.gender) && age < minAgeFor(f.gender, cfg.min_age))
      e.date_of_birth = t.eMinAge(minAgeFor(f.gender, cfg.min_age), f.gender);
  }

  if (!GENDER.some((o) => o.v === f.gender)) e.gender = t.eReq;
  if (f.nationality !== cfg.required_nationality) e.nationality = t.eNat;
  if (!f.country_of_residence) e.country_of_residence = t.eReq;
  if (!f.city.trim()) e.city = t.eReq;
  if (!/^\+[1-9]\d{6,14}$/.test(f.phone.trim())) e.phone = t.ePhone;
  if (!f.profession.trim()) e.profession = t.eReq;
  if (!MARITAL.some((o) => o.v === f.marital_status)) e.marital_status = t.eReq;
  if (!LOOKING.some((o) => o.v === f.looking_for)) e.looking_for = t.eReq;

  const min = parseInt(f.preferred_age_min, 10);
  const max = parseInt(f.preferred_age_max, 10);
  if (isNaN(min) || min < 18) e.preferred_age_min = t.eAgeMin;
  if (isNaN(max) || max > 99 || (!isNaN(min) && max < min)) e.preferred_age_max = t.eAgeMax;

  const tiktok = f.tiktok_username.trim().replace(/^@/, "");
  if (!/^[A-Za-z0-9_.]{2,50}$/.test(tiktok)) e.tiktok_username = t.eTiktok;

  return e;
}

// Contract §7: jpeg/png/webp, max 5 MB, min 600px shortest side,
// frontend compresses/resizes (max 1600px) before upload.
function loadImage(file: File): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve(img);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("load"));
    };
    img.src = url;
  });
}

async function processPhoto(
  file: File,
  maxMb: number,
  t: Dict
): Promise<{ url?: string; error?: string }> {
  if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
    return { error: t.ePhotoType };
  }
  let img: HTMLImageElement;
  try {
    img = await loadImage(file);
  } catch {
    return { error: t.ePhotoType };
  }
  const w = img.naturalWidth;
  const h = img.naturalHeight;
  if (Math.min(w, h) < 600) return { error: t.ePhotoDim };

  const scale = Math.min(1, 1600 / Math.max(w, h));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(w * scale);
  canvas.height = Math.round(h * scale);
  const ctx = canvas.getContext("2d");
  if (!ctx) return { error: t.ePhotoType };
  ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

  const blob: Blob | null = await new Promise((r) => canvas.toBlob(r, "image/jpeg", 0.85));
  if (!blob) return { error: t.ePhotoType };
  if (blob.size > maxMb * 1024 * 1024) return { error: t.ePhotoSize(maxMb) };
  return { url: URL.createObjectURL(blob) };
}

function Field({
  label,
  error,
  hint,
  children,
}: {
  label: string;
  error?: string;
  hint?: ReactNode;
  children: ReactNode;
}) {
  return (
    // min-w-0: grid column se bahar na nikle (iPhone date input fix)
    <label className="block min-w-0">
      <span className="mb-1.5 block text-sm font-medium text-neutral-800">{label}</span>
      {children}
      {hint && !error && <span className="mt-1 block text-xs text-neutral-500">{hint}</span>}
      {error && <span className="mt-1 block text-xs text-red-600">{error}</span>}
    </label>
  );
}

// text-base on mobile = 16px, so iPhone does not auto-zoom on focus
const inp = (err?: string) =>
  `w-full rounded-xl border bg-white px-4 py-3 text-base sm:text-[15px] outline-none transition focus:border-[#c9a24b] focus:ring-2 focus:ring-[#c9a24b]/30 ${
    err ? "border-red-400" : "border-neutral-300"
  }`;

// Flag image (Windows Chrome emoji flags nahi dikhata, isliye image use ki)
function Flag({ code }: { code: string }) {
  const c = code.toLowerCase();
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`https://flagcdn.com/w20/${c}.png`}
      srcSet={`https://flagcdn.com/w40/${c}.png 2x`}
      width={20}
      height={15}
      alt=""
      loading="lazy"
      className="h-[15px] w-5 shrink-0 rounded-[2px] object-cover"
      onError={(e) => {
        (e.currentTarget as HTMLImageElement).style.visibility = "hidden";
      }}
    />
  );
}

// Searchable country dropdown (flag + naam + search)
function CountrySelect({
  value,
  onChange,
  options,
  nameOf,
  labelId,
  error,
  searchPlaceholder,
  emptyText,
}: {
  value: string;
  onChange: (code: string) => void;
  options: string[];
  nameOf: (code: string) => string;
  labelId: string;
  error?: string;
  searchPlaceholder: string;
  emptyText: string;
}) {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [active, setActive] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  const nq = norm(q.trim());
  const filtered = nq
    ? options.filter((c) => norm(nameOf(c)).includes(nq) || c.toLowerCase() === nq)
    : options;

  // bahar click karne par band
  useEffect(() => {
    if (!open) return;
    const handler = (e: MouseEvent | TouchEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
        setQ("");
      }
    };
    document.addEventListener("mousedown", handler);
    document.addEventListener("touchstart", handler);
    return () => {
      document.removeEventListener("mousedown", handler);
      document.removeEventListener("touchstart", handler);
    };
  }, [open]);

  // keyboard se upar-neeche jaate waqt active item dikhta rahe
  useEffect(() => {
    if (!open) return;
    listRef.current
      ?.querySelector('[data-active="true"]')
      ?.scrollIntoView({ block: "nearest" });
  }, [active, open]);

  const close = () => {
    setOpen(false);
    setQ("");
  };
  const pick = (c: string) => {
    onChange(c);
    close();
  };
  const openList = () => {
    const i = options.indexOf(value);
    setActive(i >= 0 ? i : 0);
    setOpen(true);
  };

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-labelledby={labelId}
        onClick={() => (open ? close() : openList())}
        className={`${inp(error)} flex items-center justify-between gap-3 text-left`}
      >
        <span className="flex min-w-0 items-center gap-3">
          <Flag code={value} />
          <span className="truncate">{nameOf(value)}</span>
        </span>
        <span aria-hidden="true" className="shrink-0 text-xs text-neutral-500">▾</span>
      </button>

      {open && (
        <div className="absolute left-0 right-0 z-30 mt-1 overflow-hidden rounded-xl border border-neutral-300 bg-white shadow-xl shadow-black/10">
          <div className="border-b border-neutral-200 p-2">
            <input
              autoFocus
              type="text"
              value={q}
              placeholder={searchPlaceholder}
              autoComplete="off"
              autoCorrect="off"
              spellCheck={false}
              onChange={(e) => {
                setQ(e.target.value);
                setActive(0);
              }}
              onKeyDown={(e) => {
                if (e.key === "ArrowDown") {
                  e.preventDefault();
                  setActive((i) => Math.min(i + 1, filtered.length - 1));
                } else if (e.key === "ArrowUp") {
                  e.preventDefault();
                  setActive((i) => Math.max(i - 1, 0));
                } else if (e.key === "Enter") {
                  e.preventDefault();
                  if (filtered[active]) pick(filtered[active]);
                } else if (e.key === "Escape") {
                  e.preventDefault();
                  close();
                }
              }}
              className="w-full rounded-lg border border-neutral-300 px-3 py-2 text-base outline-none focus:border-[#c9a24b] focus:ring-2 focus:ring-[#c9a24b]/30 sm:text-[15px]"
            />
          </div>

          <ul ref={listRef} role="listbox" className="max-h-64 overflow-y-auto py-1">
            {filtered.length === 0 && (
              <li className="px-4 py-3 text-sm text-neutral-500">{emptyText}</li>
            )}
            {filtered.map((c, i) => (
              <li
                key={c}
                role="option"
                aria-selected={c === value}
                data-active={i === active}
                onMouseEnter={() => setActive(i)}
                onClick={() => pick(c)}
                className={`flex cursor-pointer items-center gap-3 px-4 py-2.5 text-base sm:text-[15px] ${
                  i === active ? "bg-[#c9a24b]/15" : ""
                } ${c === value ? "font-semibold" : ""}`}
              >
                <Flag code={c} />
                <span className="truncate">{nameOf(c)}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default function ApplicationWizard({ lang, config }: { lang: Lang; config: Config }) {
  const t = T[lang];
  const router = useRouter();
  const n = config.photos_required;

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [form, setForm] = useState<Form>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [photos, setPhotos] = useState<(string | null)[]>(Array(n).fill(null));
  const [photoErrors, setPhotoErrors] = useState<Record<number, string>>({});
  const [photoStepError, setPhotoStepError] = useState("");
  const [sending, setSending] = useState(false);

  const regionNames = new Intl.DisplayNames([lang], { type: "region" });
  const countryName = (c: string) => regionNames.of(c) ?? c;

  // Togo sabse upar, baaki countries user ki language me A-Z
  const countryOptions = [
    ...COUNTRIES.filter((c) => c === "TG"),
    ...COUNTRIES.filter((c) => c !== "TG").sort((a, b) =>
      countryName(a).localeCompare(countryName(b), lang)
    ),
  ];

  const lab = (arr: { v: string; fr: string; en: string }[], v: string) =>
    arr.find((o) => o.v === v)?.[lang] ?? "-";

  const today = new Date();
  const dobMinAge = form.gender ? minAgeFor(form.gender, config.min_age) : LOWEST_MIN_AGE;
  const maxDob = `${today.getFullYear() - dobMinAge}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(
    today.getDate()
  ).padStart(2, "0")}`;

  const set = (k: keyof Form, v: string) => {
    setForm((f) => ({ ...f, [k]: v }));
    if (errors[k]) setErrors((e) => ({ ...e, [k]: "" }));
  };

  // Country badalne par phone ka code bhi badle (+91, +212 ...)
  // Agar user ne number likh diya hai to sirf shuru ka code badalta hai
  const changeCountry = (newCountry: string) => {
    const oldDial = dialCode(form.country_of_residence);
    const newDial = dialCode(newCountry);
    const newPrefix = newDial ? `+${newDial}` : "+";

    setForm((f) => {
      const phone = f.phone.trim();
      let nextPhone = f.phone;
      if (!phone || phone === "+") {
        nextPhone = newPrefix;
      } else if (oldDial && phone.startsWith(`+${oldDial}`)) {
        nextPhone = newPrefix + phone.slice(oldDial.length + 1);
      }
      return { ...f, country_of_residence: newCountry, phone: nextPhone };
    });
    setErrors((e) => ({ ...e, country_of_residence: "", phone: "" }));
  };

  const goTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  const nextFromProfile = () => {
    const e = validateProfile(form, config, t);
    setErrors(e);
    if (Object.keys(e).length === 0) {
      setStep(2);
      goTop();
    }
  };

  const nextFromPhotos = () => {
    if (photos.filter(Boolean).length !== n) {
      setPhotoStepError(t.ePhotoCount(n));
      return;
    }
    setPhotoStepError("");
    setStep(3);
    goTop();
  };

  const onPickPhoto = async (slot: number, file?: File) => {
    if (!file) return;
    setPhotoStepError("");
    const res = await processPhoto(file, config.max_photo_size_mb, t);
    if (res.error || !res.url) {
      setPhotoErrors((p) => ({ ...p, [slot]: res.error ?? t.ePhotoType }));
      return;
    }
    setPhotoErrors((p) => ({ ...p, [slot]: "" }));
    setPhotos((prev) => {
      const copy = [...prev];
      if (copy[slot]) URL.revokeObjectURL(copy[slot] as string);
      copy[slot] = res.url as string;
      return copy;
    });
  };

  const removePhoto = (slot: number) => {
    setPhotos((prev) => {
      const copy = [...prev];
      if (copy[slot]) URL.revokeObjectURL(copy[slot] as string);
      copy[slot] = null;
      return copy;
    });
    setPhotoErrors((p) => ({ ...p, [slot]: "" }));
  };

  // DEMO: later this becomes
  //   PUT  /api/v1/application/profile
  //   POST /api/v1/application/photos   (one call per slot 1..5)
  //   POST /api/v1/application/submit
  const submit = async () => {
    setSending(true);
    await new Promise((r) => setTimeout(r, 900));
    router.push(`/statut?lang=${lang}&status=pending`);
  };

  const age = calcAge(form.date_of_birth);

  return (
    <div className="flex min-h-screen flex-col bg-[#faf6ef] text-[#1c0f15]">
      <div className="flex h-1.5 w-full">
        <span className="flex-1 bg-[#006a4e]" />
        <span className="flex-1 bg-[#ffce00]" />
        <span className="flex-1 bg-[#d21034]" />
      </div>

      <div className="bg-[#12090d] text-white">
        <SiteHeader lang={lang} path="/postuler" />
      </div>

      <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-10">
        <p className="mb-6 rounded-xl border border-[#c9a24b]/40 bg-[#c9a24b]/10 px-4 py-2 text-center text-xs text-neutral-700">
          {t.demo}
        </p>

        <h1 className="mb-8 text-center text-3xl sm:text-4xl" style={display}>
          {t.pageTitle}
        </h1>

        {/* Stepper */}
        <ol className="mb-10 flex items-center justify-center gap-2 sm:gap-4">
          {t.stepNames.map((name, i) => {
            const num = i + 1;
            const active = step === num;
            const done = step > num;
            return (
              <li key={name} className="flex items-center gap-2 sm:gap-4">
                <div className="flex items-center gap-2">
                  <span
                    className="flex h-9 w-9 items-center justify-center rounded-full border text-sm font-semibold"
                    style={{
                      borderColor: GOLD,
                      background: active || done ? GOLD : "transparent",
                      color: active || done ? "#12090d" : GOLD,
                    }}
                  >
                    {done ? "✓" : num}
                  </span>
                  <span className={`hidden text-sm sm:block ${active ? "font-semibold" : "text-neutral-500"}`}>
                    {name}
                  </span>
                </div>
                {num < 3 && <span className="h-px w-8 bg-[#c9a24b]/50 sm:w-14" />}
              </li>
            );
          })}
        </ol>

        <div className="rounded-3xl border border-[#c9a24b]/30 bg-white p-6 shadow-xl shadow-black/5 sm:p-10">
          {/* STEP 1: PROFILE */}
          {step === 1 && (
            <div>
              <h2 className="text-2xl" style={display}>{t.s1Title}</h2>
              <p className="mb-8 mt-1 text-sm text-neutral-600">{t.s1Sub}</p>

              <div className="grid gap-5 sm:grid-cols-2">
                <div className="min-w-0 sm:col-span-2">
                  <Field label={t.f_full_name} error={errors.full_name}>
                    <input
                      className={inp(errors.full_name)}
                      value={form.full_name}
                      onChange={(e) => set("full_name", e.target.value)}
                      autoComplete="name"
                    />
                  </Field>
                </div>

                <Field
                  label={t.f_dob}
                  error={errors.date_of_birth}
                  hint={
                    <span className="mt-1.5 flex flex-wrap items-center gap-2">
                      {(["female", "male"] as const).map((g) => (
                        <span
                          key={g}
                          className={`rounded-full border px-3 py-1 text-xs ${
                            form.gender === g
                              ? "border-[#c9a24b] bg-[#c9a24b]/20 font-semibold text-neutral-900"
                              : "border-neutral-300 text-neutral-500"
                          }`}
                        >
                          {g === "female"
                            ? t.ruleFemale(MIN_AGE_BY_GENDER.female)
                            : t.ruleMale(MIN_AGE_BY_GENDER.male)}
                        </span>
                      ))}
                      {!form.gender && <span className="text-xs text-neutral-500">{t.dobPickGender}</span>}
                    </span>
                  }
                >
                  <input
                    type="date"
                    max={maxDob}
                    className={`${inp(errors.date_of_birth)} block h-[50px] min-w-0 appearance-none text-left`}
                    value={form.date_of_birth}
                    onChange={(e) => set("date_of_birth", e.target.value)}
                  />
                </Field>

                <Field label={t.f_gender} error={errors.gender}>
                  <select
                    className={inp(errors.gender)}
                    value={form.gender}
                    onChange={(e) => {
                      set("gender", e.target.value);
                      setErrors((er) => ({ ...er, date_of_birth: "" }));
                    }}
                  >
                    <option value="">{t.select}</option>
                    {GENDER.map((o) => (
                      <option key={o.v} value={o.v}>{o[lang]}</option>
                    ))}
                  </select>
                </Field>

                <Field label={t.f_nationality} error={errors.nationality}>
                  <input className={`${inp()} bg-neutral-100`} value={t.nationalityValue} readOnly />
                </Field>

                {/* Country: label ke bajaye div, kyunki andar button + search input hai */}
                <div className="min-w-0">
                  <span
                    id="country-label"
                    className="mb-1.5 block text-sm font-medium text-neutral-800"
                  >
                    {t.f_country}
                  </span>
                  <CountrySelect
                    value={form.country_of_residence}
                    onChange={changeCountry}
                    options={countryOptions}
                    nameOf={countryName}
                    labelId="country-label"
                    error={errors.country_of_residence}
                    searchPlaceholder={t.searchCountry}
                    emptyText={t.noCountry}
                  />
                  {errors.country_of_residence && (
                    <span className="mt-1 block text-xs text-red-600">{errors.country_of_residence}</span>
                  )}
                </div>

                <Field label={t.f_city} error={errors.city}>
                  <input
                    className={inp(errors.city)}
                    value={form.city}
                    onChange={(e) => set("city", e.target.value)}
                  />
                </Field>

                <Field label={t.f_phone} error={errors.phone} hint={t.phoneHint}>
                  <input
                    type="tel"
                    inputMode="tel"
                    className={inp(errors.phone)}
                    value={form.phone}
                    onChange={(e) => set("phone", e.target.value)}
                    autoComplete="tel"
                  />
                </Field>

                <Field label={t.f_profession} error={errors.profession}>
                  <input
                    className={inp(errors.profession)}
                    value={form.profession}
                    onChange={(e) => set("profession", e.target.value)}
                  />
                </Field>

                <Field label={t.f_marital} error={errors.marital_status}>
                  <select
                    className={inp(errors.marital_status)}
                    value={form.marital_status}
                    onChange={(e) => set("marital_status", e.target.value)}
                  >
                    <option value="">{t.select}</option>
                    {MARITAL.map((o) => (
                      <option key={o.v} value={o.v}>{o[lang]}</option>
                    ))}
                  </select>
                </Field>

                <Field label={t.f_looking} error={errors.looking_for}>
                  <select
                    className={inp(errors.looking_for)}
                    value={form.looking_for}
                    onChange={(e) => set("looking_for", e.target.value)}
                  >
                    <option value="">{t.select}</option>
                    {LOOKING.map((o) => (
                      <option key={o.v} value={o.v}>{o[lang]}</option>
                    ))}
                  </select>
                </Field>

                <Field label={t.f_age_min} error={errors.preferred_age_min}>
                  <input
                    type="number"
                    min={18}
                    max={99}
                    className={inp(errors.preferred_age_min)}
                    value={form.preferred_age_min}
                    onChange={(e) => set("preferred_age_min", e.target.value)}
                  />
                </Field>

                <Field label={t.f_age_max} error={errors.preferred_age_max}>
                  <input
                    type="number"
                    min={18}
                    max={99}
                    className={inp(errors.preferred_age_max)}
                    value={form.preferred_age_max}
                    onChange={(e) => set("preferred_age_max", e.target.value)}
                  />
                </Field>

                <Field label={`${t.f_children} (${t.optional})`}>
                  <select
                    className={inp()}
                    value={form.has_children}
                    onChange={(e) => set("has_children", e.target.value)}
                  >
                    <option value="">{t.notSpecified}</option>
                    <option value="true">{t.yes}</option>
                    <option value="false">{t.no}</option>
                  </select>
                </Field>

                <Field label={`${t.f_education} (${t.optional})`}>
                  <input
                    className={inp()}
                    value={form.education_level}
                    onChange={(e) => set("education_level", e.target.value)}
                  />
                </Field>

                <div className="min-w-0 sm:col-span-2">
                  <Field label={t.f_tiktok} error={errors.tiktok_username} hint={t.tiktokHint}>
                    <input
                      placeholder="@kofi_m"
                      className={inp(errors.tiktok_username)}
                      value={form.tiktok_username}
                      onChange={(e) => set("tiktok_username", e.target.value)}
                      autoCapitalize="none"
                    />
                  </Field>
                  <a
                    href={config.tiktok_page_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-block text-sm font-medium underline underline-offset-4"
                    style={{ color: GOLD }}
                  >
                    {t.tiktokLink}
                  </a>
                </div>
              </div>

              <div className="mt-10 flex justify-end">
                <button
                  onClick={nextFromProfile}
                  className="w-full rounded-full bg-[#c9a24b] px-10 py-3 font-semibold text-[#12090d] hover:bg-[#e6c97a] sm:w-auto"
                >
                  {t.next}
                </button>
              </div>
            </div>
          )}

          {/* STEP 2: PHOTOS */}
          {step === 2 && (
            <div>
              <h2 className="text-2xl" style={display}>{t.s2Title(n)}</h2>
              <p className="mb-2 mt-1 text-sm text-neutral-600">{t.s2Sub(config.max_photo_size_mb)}</p>
              <p className="mb-6 text-sm font-semibold" style={{ color: GOLD }}>
                {t.counter(photos.filter(Boolean).length, n)}
              </p>

              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                {photos.map((url, i) => (
                  <div key={i}>
                    <div className="relative aspect-[3/4] overflow-hidden rounded-2xl border-2 border-dashed border-[#c9a24b]/60 bg-[#faf6ef]">
                      {url ? (
                        <>
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={url} alt={t.slot(i + 1)} className="h-full w-full object-cover" />
                          <button
                            type="button"
                            onClick={() => removePhoto(i)}
                            className="absolute right-2 top-2 rounded-full bg-[#12090d]/85 px-3 py-1 text-xs text-white hover:bg-[#12090d]"
                          >
                            {t.remove}
                          </button>
                        </>
                      ) : (
                        <label className="flex h-full w-full cursor-pointer flex-col items-center justify-center gap-2 text-center text-sm text-neutral-600 hover:bg-[#c9a24b]/10">
                          <span className="text-3xl" style={{ color: GOLD }}>+</span>
                          <span>{t.add}</span>
                          <input
                            type="file"
                            accept="image/jpeg,image/png,image/webp"
                            className="hidden"
                            onChange={(e) => {
                              const f = e.target.files?.[0];
                              e.target.value = "";
                              onPickPhoto(i, f);
                            }}
                          />
                        </label>
                      )}
                      <span className="absolute bottom-2 left-2 rounded-full bg-[#12090d]/80 px-2.5 py-0.5 text-[11px] text-white">
                        {t.slot(i + 1)}
                      </span>
                    </div>
                    {photoErrors[i] && <p className="mt-1 text-xs text-red-600">{photoErrors[i]}</p>}
                  </div>
                ))}
              </div>

              {photoStepError && <p className="mt-5 text-sm text-red-600">{photoStepError}</p>}

              <div className="mt-10 flex justify-between gap-3">
                <button
                  onClick={() => {
                    setStep(1);
                    goTop();
                  }}
                  className="rounded-full border border-neutral-300 px-6 py-3 font-semibold hover:bg-neutral-50 sm:px-8"
                >
                  {t.back}
                </button>
                <button
                  onClick={nextFromPhotos}
                  className="rounded-full bg-[#c9a24b] px-8 py-3 font-semibold text-[#12090d] hover:bg-[#e6c97a] sm:px-10"
                >
                  {t.next}
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: REVIEW */}
          {step === 3 && (
            <div>
              <h2 className="text-2xl" style={display}>{t.s3Title}</h2>
              <p className="mb-6 mt-1 text-sm text-neutral-600">{t.s3Sub}</p>

              <dl className="divide-y divide-neutral-200 rounded-2xl border border-neutral-200">
                {(
                  [
                    [t.f_full_name, form.full_name],
                    [t.f_dob, `${form.date_of_birth}${age !== null ? ` (${t.yearsOld(age)})` : ""}`],
                    [t.f_gender, lab(GENDER, form.gender)],
                    [t.f_nationality, t.nationalityValue],
                    [t.f_country, countryName(form.country_of_residence)],
                    [t.f_city, form.city],
                    [t.f_phone, form.phone],
                    [t.f_profession, form.profession],
                    [t.f_marital, lab(MARITAL, form.marital_status)],
                    [t.f_looking, lab(LOOKING, form.looking_for)],
                    [`${t.f_age_min} / ${t.f_age_max}`, `${form.preferred_age_min} – ${form.preferred_age_max}`],
                    [
                      t.f_children,
                      form.has_children === "" ? t.notSpecified : form.has_children === "true" ? t.yes : t.no,
                    ],
                    [t.f_education, form.education_level || "-"],
                    [t.f_tiktok, `@${form.tiktok_username.trim().replace(/^@/, "").toLowerCase()}`],
                  ] as [string, string][]
                ).map(([k, v]) => (
                  <div key={k} className="grid gap-1 px-5 py-3 text-sm sm:grid-cols-[1fr_1.4fr]">
                    <dt className="text-neutral-500">{k}</dt>
                    <dd className="break-words font-medium">{v}</dd>
                  </div>
                ))}
              </dl>

              <h3 className="mb-3 mt-8 text-sm font-semibold uppercase tracking-widest" style={{ color: GOLD }}>
                {t.reviewPhotos}
              </h3>
              <div className="grid grid-cols-5 gap-2">
                {photos.map((url, i) => (
                  <div key={i} className="aspect-[3/4] overflow-hidden rounded-xl bg-neutral-200">
                    {url && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={url} alt={t.slot(i + 1)} className="h-full w-full object-cover" />
                    )}
                  </div>
                ))}
              </div>

              <p className="mt-8 rounded-xl border border-[#c9a24b]/40 bg-[#c9a24b]/10 px-4 py-3 text-sm text-neutral-700">
                {t.s3Warn}
              </p>

              {/* Mobile: buttons ek ke neeche ek (Submit upar), desktop: left-right */}
              <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
                <button
                  onClick={() => {
                    setStep(2);
                    goTop();
                  }}
                  disabled={sending}
                  className="w-full rounded-full border border-neutral-300 px-8 py-3 font-semibold hover:bg-neutral-50 disabled:opacity-50 sm:w-auto"
                >
                  {t.back}
                </button>
                <button
                  onClick={submit}
                  disabled={sending}
                  className="w-full rounded-full bg-[#c9a24b] px-10 py-3 font-semibold text-[#12090d] hover:bg-[#e6c97a] disabled:opacity-60 sm:w-auto"
                >
                  {sending ? t.sending : t.submit}
                </button>
              </div>
            </div>
          )}
        </div>
      </main>

      <SiteFooter lang={lang} />
    </div>
  );
}