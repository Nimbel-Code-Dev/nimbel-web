import type { APIRoute } from "astro";
import { parseBooking } from "@/server/bookingRequest";
import { createBooking, SlotTakenError } from "@/server/calendly";

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  // Exigir JSON obliga a otros dominios a pasar por CORS, que no permitimos
  if (!request.headers.get("content-type")?.startsWith("application/json")) {
    return Response.json({ error: "invalid" }, { status: 415 });
  }

  const booking = parseBooking(await request.json().catch(() => null));
  if (!booking) return Response.json({ error: "invalid" }, { status: 400 });

  try {
    await createBooking(booking);
    return Response.json({ ok: true }, { status: 201 });
  } catch (error) {
    if (error instanceof SlotTakenError) return Response.json({ error: "slot_taken" }, { status: 409 });
    console.error("[booking] create", error);
    return Response.json({ error: "unavailable" }, { status: 502 });
  }
};
