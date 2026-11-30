import type { Config, Me, Application, ApplicationStatus, Status } from "./types";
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

async function request<T>(path: string, token?: string): Promise<T> {
  const res = await fetch(`${API_BASE}/api/v1${path}`, {
    headers: {
      "Content-Type": "application/json",
      "Accept-Language": "fr",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    cache: "no-store",
  });
  const json = await res.json();
  if (!res.ok) throw json; // contract §2.2 error shape
  return json.data as T;
}

export async function getConfig(): Promise<Config> {
  if (USE_MOCK) return mockConfig;
  return request<Config>("/config");
}

export async function getMe(token?: string): Promise<Me> {
  if (USE_MOCK) return mockMe;
  return request<Me>("/auth/me", token);
}

export async function getApplication(token?: string): Promise<Application> {
  if (USE_MOCK) return mockApplication;
  return request<Application>("/application", token);
}

// Contract §7: GET /application/status
// mockStatus sirf demo preview ke liye hai (real API mein ye nahi hota).
export async function getApplicationStatus(
  token?: string,
  mockStatus?: Status
): Promise<ApplicationStatus> {
  if (USE_MOCK) return buildMockStatus(mockStatus ?? MOCK_STATUS);
  return request<ApplicationStatus>("/application/status", token);
}