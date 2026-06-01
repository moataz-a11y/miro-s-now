import type { Region } from "./types";

export const REGION_MANAGERS: Record<Region, string> = {
  "United Kingdom": "James Whitfield",
  Germany: "Anna Müller",
  Norway: "Erik Solberg",
  "United States": "Sarah Johnson",
  Japan: "Kenji Tanaka",
};

export function getManagerForRegion(region: Region): string {
  return REGION_MANAGERS[region];
}
