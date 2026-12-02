import type { Config, Me, Application, Status, ApplicationStatus } from "./types";

// Demo mein status badalne ke liye sirf ye ek line change karo.
// Options: draft, pending, approved, payment_pending, active, rejected, suspended
export const MOCK_STATUS = "approved" as Status;

export const mockConfig: Config = {
  fee_amount: 20000,
  fee_currency: "XOF",
  min_age: 26,
  required_nationality: "TG",
  photos_required: 5,
  max_photo_size_mb: 5,
  tiktok_page_url: "https://www.tiktok.com/@pascal.prange",
  supported_locales: ["fr", "en"],
  app: {
    android_min_version: "1.0.0",
    ios_min_version: "1.0.0",
    android_store_url: "https://play.google.com/store/apps/details?id=com.togolove.app",
    ios_store_url: "https://apps.apple.com/app/idXXXXXXXXXX",
  },
  support_email: "support@togolove.com",
};

export const mockMe: Me = {
  id: 12,
  email: "kofi@example.com",
  role: "member",
  status: MOCK_STATUS,
  locale: "fr",
  rejection_reason:
    MOCK_STATUS === "rejected" ? "Profil incomplet (exemple de démonstration)." : null,
  can_pay: MOCK_STATUS === "approved",
};

export const mockApplication: Application = {
  status: MOCK_STATUS,
  profile: {
    full_name: "Kofi Mensah",
    date_of_birth: "1995-04-12",
    age: 31,
    gender: "male",
    nationality: "TG",
    country_of_residence: "TG",
    city: "Lomé",
    phone: "+22890123456",
    profession: "Engineer",
    marital_status: "single",
    looking_for: "marriage",
    preferred_age_min: 25,
    preferred_age_max: 35,
    has_children: false,
    education_level: "Master",
    tiktok_username: "kofi_m",
  },
  photos: [],
  photos_count: 0,
  submitted_at: MOCK_STATUS === "draft" ? null : "2026-11-30T10:15:00Z",
  rejection_reason: mockMe.rejection_reason,
};

// Contract §7: can_pay is true only when status is "approved"
export function buildMockStatus(status: Status): ApplicationStatus {
  const reviewed: Status[] = ["approved", "payment_pending", "active", "rejected"];
  return {
    status,
    submitted_at: status === "draft" ? null : "2026-11-30T10:15:00Z",
    reviewed_at: reviewed.includes(status) ? "2026-11-30T14:00:00Z" : null,
    rejection_reason:
      status === "rejected" ? "Profil incomplet (exemple de démonstration)." : null,
    can_pay: status === "approved",
  };
}