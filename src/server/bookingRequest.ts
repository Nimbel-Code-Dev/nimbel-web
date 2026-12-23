import type { Booking, Utm } from "./calendly";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const START = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d+)?Z$/;

const text = (value: unknown, max: number): string | null => {
  const trimmed = typeof value === "string" ? value.trim() : "";
  return trimmed && trimmed.length <= max ? trimmed : null;
};

const isTimezone = (value: string): boolean => {
  try {
    new Intl.DateTimeFormat("en", { timeZone: value });
    return true;
  } catch {
    return false;
  }
};

export function parseBooking(input: unknown): Booking | null {
  if (typeof input !== "object" || input === null) return null;
  const data = input as Record<string, unknown>;

  // Honeypot: las personas no ven este campo
  if (data.website) return null;

  const start = text(data.start, 30);
  const name = text(data.name, 100);
  const email = text(data.email, 254);
  const timezone = text(data.timezone, 60);
  if (!start || !name || !email || !timezone) return null;
  if (!START.test(start) || !(Date.parse(start) > Date.now())) return null;
  if (!EMAIL.test(email) || !isTimezone(timezone)) return null;

  const source = (typeof data.utm === "object" && data.utm !== null ? data.utm : {}) as Record<string, unknown>;
  const utm: Utm = {
    utm_source: text(source.utm_source, 200),
    utm_medium: text(source.utm_medium, 200),
    utm_campaign: text(source.utm_campaign, 200),
    utm_content: text(source.utm_content, 200),
    utm_term: text(source.utm_term, 200),
  };

  return { start, name, email, timezone, utm };
}
