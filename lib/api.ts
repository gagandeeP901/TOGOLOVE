import type { Config, Me, Application, ApplicationStatus, Status } from "./types";
import type { Match } from "./matches-demo";
import {
  mockConfig,
  mockMe,
  mockApplication,
  buildMockStatus,
  MOCK_STATUS,
} from "./mock-data";

// Demo ke liye true. Jab Laravel API ready ho jaye, tab false karenge.
const USE_MOCK = true;

// Contract §2: Base URL = /api/v1
const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8000";

export type ApiLang = "fr" | "en";

// Contract §2.2: { message, code, errors? }
// code: unauthenticated | forbidden | not_found | conflict | validation_error
//       | too_many_requests | server_error | match_expired (§11)
export class ApiError extends Error {
  status: number;
  code?: string;
  errors?: Record<string, string[]>; // sirf 422 mein
  body?: unknown;

  constructor(
    status: number,
    message: string,
    code?: string,
    errors?: Record<string, string[]>,
    body?: unknown
  ) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.code = code;
    this.errors = errors;
    this.body = body;
  }
}

interface RequestOptions {
  method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  token?: string;
  lang?: ApiLang;
  body?: unknown; // JSON body
  formData?: FormData; // photo upload (multipart)
}

async function request<T>(path: string, opts: RequestOptions = {}): Promise<T> {
  const { method = "GET", token, lang = "fr", body, formData } = opts;

  const headers: Record<string, string> = {
    Accept: "application/json",
    "Accept-Language": lang,
  };
  // multipart mein Content-Type browser khud lagata hai (boundary ke saath)
  if (!formData) headers["Content-Type"] = "application/json";
  if (token) headers.Authorization = `Bearer ${token}`;

  let res: Response;
  try {
    res = await fetch(`${API_BASE}/api/v1${path}`, {
      method,
      headers,
      body: formData ?? (body !== undefined ? JSON.stringify(body) : undefined),
      cache: "no-store",
    });
  } catch {
    // network down / server band
    throw new ApiError(0, "NETWORK_ERROR", "network_error");
  }

  if (res.status === 204) return undefined as T;

  // Server HTML ya empty de (500/502), to json() crash na ho
  let json: any = null;
  try {
    json = await res.json();
  } catch {
    json = null;
  }

  if (!res.ok) {
    throw new ApiError(
      res.status,
      (json && json.message) || `HTTP_${res.status}`,
      json?.code,
      json?.errors,
      json
    );
  }

  // Contract §2.1: { "data": ... }
  return (json?.data ?? json) as T;
}

// ---------- GET (pehle se maujood) ----------

export async function getConfig(lang: ApiLang = "fr"): Promise<Config> {
  if (USE_MOCK) return mockConfig;
  return request<Config>("/config", { lang });
}

export async function getMe(token?: string): Promise<Me> {
  if (USE_MOCK) return mockMe;
  return request<Me>("/auth/me", { token });
}

export async function getApplication(token?: string): Promise<Application> {
  if (USE_MOCK) return mockApplication;
  return request<Application>("/application", { token });
}

// Contract §7: GET /application/status
// mockStatus sirf demo preview ke liye hai (real API mein ye nahi hota).
export async function getApplicationStatus(
  token?: string,
  mockStatus?: Status
): Promise<ApplicationStatus> {
  if (USE_MOCK) return buildMockStatus(mockStatus ?? MOCK_STATUS);
  return request<ApplicationStatus>("/application/status", { token });
}

// ---------- NAYE (abhi kisi page se nahi jude) ----------

function notInMock(): never {
  throw new ApiError(0, "NOT_AVAILABLE_IN_MOCK_MODE", "mock_mode");
}

// Contract §6: register/login ke response mein user chhota hota hai
// (rejection_reason aur can_pay nahi aate, wo /auth/me se milte hain).
export type AuthUser = Pick<Me, "id" | "email" | "role" | "status" | "locale">;
export interface AuthResult {
  token: string;
  user: AuthUser;
}

export interface RegisterPayload {
  email: string;
  password: string;
  password_confirmation: string;
  accepted_terms: boolean;
  accepted_privacy: boolean;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface ResetPasswordPayload {
  email: string;
  token: string;
  password: string;
  password_confirmation: string;
}

// Contract §6
export async function register(payload: RegisterPayload, lang: ApiLang = "fr") {
  if (USE_MOCK) return notInMock();
  return request<AuthResult>("/auth/register", { method: "POST", body: payload, lang });
}

// Galat password: 401 unauthenticated. Rate limit: 5/min (429).
export async function login(payload: LoginPayload, lang: ApiLang = "fr") {
  if (USE_MOCK) return notInMock();
  return request<AuthResult>("/auth/login", { method: "POST", body: payload, lang });
}

export async function logout(token: string) {
  if (USE_MOCK) return notInMock();
  return request<{ message: string }>("/auth/logout", { method: "POST", token });
}

// 200 hamesha (user enumeration nahi)
export async function forgotPassword(email: string, lang: ApiLang = "fr") {
  if (USE_MOCK) return notInMock();
  return request<unknown>("/auth/forgot-password", { method: "POST", body: { email }, lang });
}

export async function resetPassword(payload: ResetPasswordPayload, lang: ApiLang = "fr") {
  if (USE_MOCK) return notInMock();
  return request<unknown>("/auth/reset-password", { method: "POST", body: payload, lang });
}

// ---------- Payments (Contract §8) ----------
// Frontend kabhi "paid" mark nahi karta. Sirf webhook karta hai.

export interface PaymentInitiated {
  payment_id: number;
  amount: number;
  currency: string;
  status: "pending";
  checkout_url: string; // browser ko yahin redirect karna hai
}

export interface PaymentInfo {
  payment_id: number;
  amount: number;
  currency: string;
  status: "pending" | "paid" | "failed" | "cancelled";
  paid_at?: string | null;
}

// 403 forbidden agar status "approved" nahi hai
export async function initiatePayment(token: string, returnUrl: string, lang: ApiLang = "fr") {
  if (USE_MOCK) return notInMock();
  return request<PaymentInitiated>("/payments/initiate", {
    method: "POST",
    token,
    lang,
    body: { return_url: returnUrl, platform: "web" },
  });
}

export async function getPayment(token: string, id: number) {
  if (USE_MOCK) return notInMock();
  return request<PaymentInfo>(`/payments/${id}`, { token });
}

// ---------- Matches (Contract §11, status = active zaroori) ----------

export async function getMatches(token: string, lang: ApiLang = "fr") {
  if (USE_MOCK) return notInMock();
  return request<Match[]>("/me/matches", { token, lang });
}

export async function getMatch(token: string, id: number, lang: ApiLang = "fr") {
  if (USE_MOCK) return notInMock();
  return request<Match>(`/me/matches/${id}`, { token, lang });
}

// 409 conflict: pehle jawab de diya ya match awaiting_consent nahi
// 409 conflict + code "match_expired": expires_at nikal gaya
export async function respondToMatch(
  token: string,
  matchId: number,
  decision: "accepted" | "declined",
  lang: ApiLang = "fr"
) {
  if (USE_MOCK) return notInMock();
  return request<Match>(`/matches/${matchId}/respond`, {
    method: "POST",
    token,
    lang,
    body: { decision },
  });
}