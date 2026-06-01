export const REGIONS = [
  "United Kingdom",
  "Germany",
  "Norway",
  "United States",
  "Japan",
] as const;

export type Region = (typeof REGIONS)[number];

export type RequestStatus = "Pending" | "Approved" | "Rejected";

export interface LicenseRequest {
  id: string;
  email: string;
  region: Region;
  manager: string;
  status: RequestStatus;
  createdAt: string;
}
