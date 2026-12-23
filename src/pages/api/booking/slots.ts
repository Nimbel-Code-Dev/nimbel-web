import type { APIRoute } from "astro";
import { listSlots } from "@/server/calendly";

export const prerender = false;

export const GET: APIRoute = async () => {
  try {
    return Response.json(
      { slots: await listSlots() },
      { headers: { "Cache-Control": "public, max-age=0, s-maxage=60, stale-while-revalidate=60" } },
    );
  } catch (error) {
    console.error("[booking] slots", error);
    return Response.json({ error: "unavailable" }, { status: 502, headers: { "Cache-Control": "no-store" } });
  }
};
