import type { LicenseRequest, RequestStatus } from "./types";

const STORAGE_KEY = "miro-license-requests";
export const REQUESTS_CHANGED_EVENT = "miro-requests-changed";

function isBrowser(): boolean {
  return typeof window !== "undefined";
}

function notifyChange(): void {
  if (!isBrowser()) return;
  window.dispatchEvent(new CustomEvent(REQUESTS_CHANGED_EVENT));
}

export function getRequests(): LicenseRequest[] {
  if (!isBrowser()) return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as LicenseRequest[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveRequest(request: LicenseRequest): void {
  if (!isBrowser()) return;
  const requests = getRequests();
  requests.unshift(request);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(requests));
  notifyChange();
}

export function updateRequestStatus(
  id: string,
  status: RequestStatus
): LicenseRequest | null {
  if (!isBrowser()) return null;
  const requests = getRequests();
  const index = requests.findIndex((r) => r.id === id);
  if (index === -1) return null;
  requests[index] = { ...requests[index], status };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(requests));
  notifyChange();
  return requests[index];
}

export function generateId(): string {
  return `req_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
}
