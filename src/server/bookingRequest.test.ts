import { describe, expect, it } from "vitest";
import { parseBooking } from "./bookingRequest";

const valid = {
  start: new Date(Date.now() + 86_400_000).toISOString(),
  name: " Ana ",
  email: "ana@example.com",
  timezone: "Europe/Madrid",
  utm: { utm_source: "linkedin", other: "x" },
};

describe("parseBooking", () => {
  it("trims the fields and always returns the five UTM keys", () => {
    expect(parseBooking(valid)).toEqual({
      ...valid,
      name: "Ana",
      utm: { utm_source: "linkedin", utm_medium: null, utm_campaign: null, utm_content: null, utm_term: null },
    });
  });

  it.each([
    ["a filled honeypot", { website: "https://spam.example" }],
    ["a past start", { start: "2020-01-01T10:00:00Z" }],
    ["a malformed start", { start: "tomorrow" }],
    ["an invalid email", { email: "ana@" }],
    ["an unknown timezone", { timezone: "Mars/Base" }],
    ["an empty name", { name: "  " }],
    ["a name that is too long", { name: "a".repeat(101) }],
  ])("rejects %s", (_, override) => {
    expect(parseBooking({ ...valid, ...override })).toBeNull();
  });

  it("rejects bodies that are not objects", () => {
    expect(parseBooking(null)).toBeNull();
    expect(parseBooking("text")).toBeNull();
  });
});
