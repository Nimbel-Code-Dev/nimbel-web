import { CALENDLY_API_TOKEN, CALENDLY_EVENT_TYPE_URI } from "astro:env/server";

const API_URL = "https://api.calendly.com";
const DAY_MS = 24 * 60 * 60 * 1000;
const DAYS_AHEAD = 30;

export type Utm = Record<"utm_source" | "utm_medium" | "utm_campaign" | "utm_content" | "utm_term", string | null>;

export interface Booking {
  start: string;
  name: string;
  email: string;
  timezone: string;
  utm: Utm;
}

interface Location {
  kind: string;
  location?: string;
}

export class SlotTakenError extends Error {}

class CalendlyError extends Error {
  constructor(
    status: number,
    readonly codes: string[],
  ) {
    super(`Calendly ${status} ${codes.join(", ")}`);
  }
}

async function request<T>(path: string, body?: unknown): Promise<T> {
  const response = await fetch(new URL(path, API_URL), {
    method: body ? "POST" : "GET",
    headers: { Authorization: `Bearer ${CALENDLY_API_TOKEN}`, "Content-Type": "application/json" },
    body: body ? JSON.stringify(body) : undefined,
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    const details: { code?: string; parameter?: string }[] = error.details ?? [];
    throw new CalendlyError(
      response.status,
      details.map(({ code, parameter }) => code ?? parameter ?? "unknown"),
    );
  }
  return response.json();
}

export async function listSlots(): Promise<string[]> {
  // Calendly rechaza un inicio en el pasado y los rangos de más de 31 días
  const from = Date.now() + 60_000;
  const query = new URLSearchParams({
    event_type: CALENDLY_EVENT_TYPE_URI,
    start_time: new Date(from).toISOString(),
    end_time: new Date(from + DAYS_AHEAD * DAY_MS).toISOString(),
  });
  const { collection } = await request<{ collection: { start_time: string }[] }>(
    `/event_type_available_times?${query}`,
  );
  return collection.map(({ start_time }) => start_time);
}

export async function createBooking({ start, name, email, timezone, utm }: Booking): Promise<void> {
  const { resource } = await request<{ resource: { locations: Location[] | null } }>(CALENDLY_EVENT_TYPE_URI);
  const location = resource.locations?.[0];

  try {
    await request("/invitees", {
      event_type: CALENDLY_EVENT_TYPE_URI,
      start_time: start,
      invitee: { name, email, timezone },
      ...(location && { location: { kind: location.kind, location: location.location } }),
      // Calendly exige todas las claves de tracking, aunque vayan a null
      tracking: { ...utm, salesforce_uuid: null },
    });
  } catch (error) {
    if (error instanceof CalendlyError && error.codes.includes("already_filled")) throw new SlotTakenError();
    throw error;
  }
}
