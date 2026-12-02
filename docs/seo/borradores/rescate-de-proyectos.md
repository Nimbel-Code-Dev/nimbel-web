# /rescate-de-proyectos — borrador

> **TEXTO APROBADO, sin publicar.** Textos de la página de rescate de proyectos (T4.28 de la guía comercial, hecha el 2026-12-02). Pasa al repo desde Notion el 2026-12-02 para que el equipo pueda leerlo. Rubén aprobó el texto el 02/12; con la keyword, la auditoría y las tecnologías ya añadidas, Maribel la diseña (T4.31, 09/12) y después se monta en código (T4.29).

Última actualización: 2026-12-02 · Solo en español (sin versión en inglés por ahora).

## Fuentes

- Recomendación de GEO Metrics del 24/11 (`nimbel-kb/marketing/blog/recomendaciones-geo-metrics-2026-11.md`): la página sirve sobre todo para el prompt de rescate («Necesito una empresa que rescate un proyecto de software que dejó a medias otro proveedor»), no para tráfico de Google.
- Servicio «Rescate e integración» de la home.
- Casos ya publicados: `/casos/famba/` y `/casos/newsup/`. Se cuentan como rescate sin nombrar al proveedor anterior ni decir que se descartó su trabajo (`decisiones.md`, 2026-11-13).

## Keyword y URL

- **Principal:** «rescate de proyectos de software» (elegida por Sol el 2026-12-02; datos en `keyword-map.md`, «Página de rescate de proyectos (T4.28)», y motivo en `decisiones.md`, 2026-12-02). No tiene volumen en Google: se elige porque es la que mejor describe el servicio y la que usa el prompt de rescate de GEO Metrics. Ya está en el H1 provisional.
- **Secundaria:** «auditoría de software» (20/mes, la única candidata con volumen). Va en la sección de la auditoría, no en el H1 ni en el title.
- **URL:** `/rescate-de-proyectos/`, confirmada (coincide con la keyword principal).
- **Enlaces hacia esta página:** desde la home (servicio «Rescate e integración» y situación «Tu proveedor anterior desapareció o el proyecto quedó a medias») y desde `/desarrollo-de-apps` (bloque «Rescates: cuando el proveedor anterior no funcionó»).

## Decisiones de Rubén

Resuelto (02/12):

1. **Auditoría:** 200 € sin IVA (todos los precios de Nimbel van sin IVA), una semana de plazo y aviso en el momento si aparece algo urgente. Si contratan la primera fase en el mes siguiente, se descuentan los 200 €. Qué incluye y qué no, en el catálogo comercial de la base («Auditoría de proyecto»). Lo de uso interno (las horas que lleva) no se publica.
2. **Tecnologías:** las de la ficha de Nimbel («Tecnologías con las que trabajamos»). Si un proyecto usa otra, se dice que se revisa en la auditoría.
3. **Preguntas frecuentes:** desde el 02/12 van en todas las páginas (`decisiones.md`), así que esta lleva las suyas tal cual. Maribel las monta con el bloque reutilizable (T4.31).

Ya resuelto (27/11): auditoría como segunda opinión aunque el proveedor siga, sí; «lo ponemos a tu nombre», se quita; FAMBA y NewsUp como rescate, sí.

Texto aprobado por Rubén el 02/12, sin otra revisión. No falta nada: la T4.28 está hecha.

Revisado (02/12): ninguna pregunta repite otra de la web. Se quitaron las respuestas que ya estaban en otras páginas (cómo programamos con IA y «el código queda en tu poder»), que ahora se enlazan, y «¿Hay que tirarlo todo?», que ya responde la fase 4.

## Estructura y texto

### 1. Primera pantalla

**H1 (provisional):** Rescate de proyectos de software y apps a medias

**Respuesta directa:** Revisamos apps hechas con IA que funcionan a medias y proyectos que otro proveedor dejó sin terminar. Antes de proponerte nada, analizamos el código, la seguridad y la arquitectura. Después te decimos, con razones, si conviene seguir, arreglar o rehacer, y cuánto cuesta la primera fase.

**Botón:** Cuéntanos tu proyecto

### 2. ¿Te pasa esto?

- Tu proveedor dejó de contestar y el proyecto se quedó a medias.
- Hiciste un prototipo con IA y funciona, pero no te atreves a ponerlo en manos de tus clientes.
- Llevas meses pagando y todavía no hay una versión que funcione.
- No sabes dónde está el código, quién tiene las contraseñas ni qué pasa si algo se cae.

No hace falta empezar de cero. Hace falta que alguien mire lo que hay y te lo explique.

### 3. Cómo lo hacemos, por fases

1. **Accesos y documentación.** Reunimos el repositorio, los servidores, los dominios y las cuentas.
2. **Auditoría técnica.** Revisamos el código, la seguridad, la arquitectura y lo que ya usan tus clientes.
3. **Riesgos.** Te contamos qué puede fallar, qué es urgente y qué puede esperar, sin tecnicismos.
4. **Recomendación razonada.** Seguir, arreglar o rehacer. Se aprovecha todo lo que sirva.
5. **Presupuesto cerrado para la primera fase.** Sabes lo que cuesta antes de empezar.
6. **Estabilizar y seguir.** Dejamos el proyecto estable y, desde ahí, sigue creciendo por fases.

### 4. Qué conviene tener a mano

- El acceso al código (GitHub, GitLab, Bitbucket o un archivo).
- Quién gestiona el dominio, el alojamiento y las cuentas de las tiendas de apps.
- Los contratos o presupuestos del proveedor anterior.
- Lo que ya funciona, lo que falla y lo que te falta.

Si no tienes alguna de estas cosas, no pasa nada: es lo primero que revisamos.

### 5. ¿Y si no controlo el código, el dominio o los servidores?

Es más habitual de lo que parece. Te ayudamos a recuperar los accesos: qué pedir al proveedor anterior y qué hacer si no contesta. Mientras tanto, revisamos lo que sí esté a tu alcance.

### 6. Apps hechas con IA que funcionan a medias

Las herramientas de IA sirven para validar una idea muy rápido. El problema llega cuando la usan tus clientes: quién responde si se cae, dónde están los datos y quién puede cambiarla dentro de un año. Revisamos lo que hiciste, nos quedamos con lo que sirve y lo llevamos a producción con criterio técnico. [Cómo programamos con IA](/sobre-nimbel-code/)

### 7. Ya lo hemos hecho

- **FAMBA**, con el Hospital Clínic de Barcelona. Cuando llegamos, llevaban casi dos años con otro proveedor. En tres meses tenían la primera versión y hoy la usan 8.000 personas. [Ver el caso](/casos/famba/)
- **NewsUp**, plataforma de RRPP y comunicación para marcas y agencias. Pasó por dos proveedores hasta que rescatamos el proyecto y lo llevamos a producción. [Ver el caso](/casos/newsup/)

### 8. Preguntas frecuentes

**¿Cuánto cuesta la auditoría?**
200 € sin IVA. Incluye la revisión de los accesos y del código, una prueba de la app, un informe de 2 o 3 páginas con nuestra recomendación y el precio cerrado de la primera fase, y una llamada de 30 minutos para explicártelo. Si contratas la primera fase en el mes siguiente, te descontamos los 200 €.

**¿Cuánto se tarda en saber qué hacer?**
Una semana. Si durante la auditoría encontramos algo urgente, te avisamos en el momento, sin esperar al informe.

**¿Trabajáis con cualquier tecnología?**
Trabajamos sobre todo con TypeScript, React, Astro, Capacitor (apps de iOS y Android), Node.js con NestJS, Firebase y Google Cloud, PostgreSQL y Stripe. Si tu proyecto usa otra tecnología, la revisamos en la auditoría.

**¿Y si el proveedor anterior sigue en el proyecto?**
Podemos hacer solo la auditoría, como segunda opinión, y tú decides qué hacer con ella.

### 9. Cierre

**Tu proyecto no está perdido. Cuéntanos dónde se quedó.**
Botón: Reserva una llamada
