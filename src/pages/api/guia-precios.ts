import type { APIRoute } from "astro";

// Formulario de la guía de /cuanto-cuesta-crear-una-app (T6.2).
// Se ejecuta en Vercel como función: recibe nombre, correo y LinkedIn y avisa
// por correo a Sol y a Rubén con Resend (dominio avisos.nimbel.net, región UE).
// Al lead no se le manda nada: descarga la guía en la página de gracias.
export const prerender = false;

const FROM = "Web de Nimbel <avisos@avisos.nimbel.net>";
const TO = ["sol@nimbel.net", "ruben@nimbel.net"];
const CAMPOS_UTM = ["utm_source", "utm_medium", "utm_campaign"] as const;

// Mismos textos de error que el borrador de la página.
const ERRORES = {
  nombre: "Escribe tu nombre",
  correo: "Este correo no parece válido",
  linkedin: "Pega el enlace de tu perfil de LinkedIn",
};

const json = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
  });

const texto = (datos: FormData, campo: string) =>
  String(datos.get(campo) ?? "").trim().slice(0, 300);

export const POST: APIRoute = async ({ request }) => {
  let datos: FormData;
  try {
    datos = await request.formData();
  } catch {
    return json(400, { ok: false });
  }

  // Campo trampa: las personas no lo ven; si viene relleno, es un bot.
  if (texto(datos, "web")) return json(200, { ok: true });

  const nombre = texto(datos, "nombre");
  const correo = texto(datos, "correo");
  const linkedin = texto(datos, "linkedin");

  const errores: Partial<Record<keyof typeof ERRORES, string>> = {};
  if (!nombre) errores.nombre = ERRORES.nombre;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo)) errores.correo = ERRORES.correo;
  if (!/linkedin\.com\//i.test(linkedin)) errores.linkedin = ERRORES.linkedin;
  if (Object.keys(errores).length) return json(400, { ok: false, errores });

  const clave = process.env.RESEND_API_KEY ?? import.meta.env.RESEND_API_KEY;
  if (!clave) {
    console.error("guia-precios: falta RESEND_API_KEY");
    return json(500, { ok: false });
  }

  const origen = CAMPOS_UTM.map((c) => `${c}: ${texto(datos, c) || "—"}`).join("\n");
  const cuerpo = [
    `Nombre: ${nombre}`,
    `Correo: ${correo}`,
    `LinkedIn: ${linkedin}`,
    "",
    origen,
    "",
    "Siguiente paso: escribirle por LinkedIn con el mensaje de entrega de la guía (T6.3).",
  ].join("\n");

  const respuesta = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${clave}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: FROM,
      to: TO,
      reply_to: correo,
      subject: `Guía de precios: ${nombre}`,
      text: cuerpo,
    }),
  });

  if (!respuesta.ok) {
    console.error("guia-precios: Resend respondió", respuesta.status, await respuesta.text());
    return json(502, { ok: false });
  }

  return json(200, { ok: true });
};
