// Contract §3: ENUMS (exact values)
export type Status =
  | "draft"
  | "pending"
  | "approved"
  | "payment_pending"
  | "active"
  | "rejected"
  | "suspended";

export type Gender = "male" | "female";
export type MaritalStatus = "single" | "divorced" | "widowed";
export type LookingFor = "marriage" | "serious_relationship";

// Contract §12A: status labels (FR)
export const STATUS_LABELS_FR: Record<Status, string> = {
  draft: "Brouillon",
  pending: "En attente",
  approved: "Approuvé",
  payment_pending: "Paiement en cours",
  active: "Membre actif",
  rejected: "Refusé",
  suspended: "Suspendu",
};

// Contract §5: GET /config
export interface Config {
  fee_amount: number;
  fee_currency: string;
  min_age: number;
  required_nationality: string;
  photos_required: number;
  max_photo_size_mb: number;
  tiktok_page_url: string;
  supported_locales: string[];
  app: {
    android_min_version: string;
    ios_min_version: string;
    android_store_url: string;
    ios_store_url: string;
  };
  support_email: string;
}

// Contract §6: GET /auth/me
export interface Me {
  id: number;
  email: string;
  role: "member" | "super_admin" | "staff";
  status: Status;
  locale: "fr" | "en";
  rejection_reason: string | null;
  can_pay: boolean;
}

// Contract §7: GET /application
export interface Profile {
  full_name: string;
  date_of_birth: string;
  age: number;
  gender: Gender;
  nationality: string;
  country_of_residence: string;
  city: string;
  phone: string;
  profession: string;
  marital_status: MaritalStatus;
  looking_for: LookingFor;
  preferred_age_min: number;
  preferred_age_max: number;
  has_children: boolean | null;
  education_level: string | null;
  tiktok_username: string;
}

export interface Photo {
  slot: number;
  url: string;
  expires_at: string;
}

export interface Application {
  status: Status;
  profile: Profile | null;
  photos: Photo[];
  photos_count: number;
  submitted_at: string | null;
  rejection_reason: string | null;
}


// Contract §7: GET /application/status
export interface ApplicationStatus {
  status: Status;
  submitted_at: string | null;
  reviewed_at: string | null;
  rejection_reason: string | null;
  can_pay: boolean;
}