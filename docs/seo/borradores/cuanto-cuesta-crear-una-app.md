# /cuanto-cuesta-crear-una-app — borrador

> **BORRADOR, sin publicar.** Contenido de la página y de su página de gracias para la T6.2 de la guía comercial. El diseño lo hace Maribel con el Design System Web a partir de este texto (ver «Brief de diseño» al final). Cuando Rubén apruebe el texto y Maribel el diseño, se monta en código y el texto pasa a `src/i18n/es.ts`.

Última actualización: 2026-12-03 · Solo en español (sin versión en inglés por ahora).

## Fuentes de los datos

- **Precios:** catálogo comercial de la base (`ventas/catalogo/catalogo-comercial.md`), fijados por Rubén el 19/11/2026 (T1.1). Se vende por valor: no se publican horas ni tarifas.
- **Caso:** solo lo ya publicado en `/casos/famba/`.
- **Reglas SEO:** `decisiones.md` (2026-11-01 y 2026-11-03): cifras en HTML, respuesta en las primeras líneas de cada H2, bloque corto de dudas (3–5, respuesta en ≤3 líneas) sin repetir la FAQ de «Sobre Nimbel Code».

## Decisiones pendientes de Rubén antes de publicar

1. ~~**Precio de entrada en toda la web.**~~ **Resuelta el 2026-11-30:** mandan los precios del catálogo (MVP 5.000–6.500 €, app básica 10.000–18.000 €) y el resto de la web se alinea con ellos en la tarea T4.32 de la guía comercial (home, FAQ de «Sobre Nimbel Code», /desarrollo-de-apps y `llms.txt`). La frase exacta de cada página se revisa en esa tarea. Ver `docs/seo/decisiones.md`.
2. ~~**Publicar los cuatro rangos.**~~ **Resuelta el 2026-12-02:** sí, los cuatro rangos van también en la web abierta, en HTML.
3. ~~**Caso con precio.**~~ **Resuelta el 2026-12-02:** no se publica el precio de FAMBA ni de ningún cliente. Los ejemplos de cada nivel van sin nombre.
4. **Formulario: resuelta el 2026-12-02.** Lo desarrollamos nosotros, sin servicios de terceros incrustados. **Camino técnico, 2026-12-08:** cada envío llega por correo a Sol y a Rubén con Resend.

## Keywords

- **Principal:** «cuánto cuesta crear una app» (90/mes DataForSEO 20/11; 210 Semrush). Ya asignada a esta URL en `keyword-map.md`.
- **Secundaria:** «cuánto cuesta un software a medida» (sin volumen en DataForSEO, se mantiene como variante en el texto).
- **No usar** como principal en title, H1 ni H2: «empresa de desarrollo de apps» (es de /desarrollo-de-apps) ni «desarrollo de software a medida» (es de la home).

## Metadatos propuestos

- **Title** (59 caracteres): `¿Cuánto cuesta crear una app? Precios por fase | Nimbel Code`
- **Meta description** (151 caracteres): `Crear una app cuesta desde 5.000 € (MVP) hasta más de 30.000 € (producto completo). Precios por fase, con presupuesto cerrado y qué incluye cada nivel.`
- **H1:** `¿Cuánto cuesta crear una app?`

## Enlaces internos

- **Hacia esta página:** desde la sección «Cuánto cuesta crear una app» de /desarrollo-de-apps (ya lo prevé su borrador) y desde la respuesta «¿Cuánto cuesta un proyecto?» de la FAQ de «Sobre Nimbel Code».
- **Desde esta página:** `/desarrollo-de-apps` (cómo trabajamos), `/casos/famba/` (caso), formulario de la guía (ancla `#guia`) y reserva de llamada.
- **UTM para la T6.4:** `?utm_source=linkedin&utm_medium=post&utm_campaign=precio` e `?utm_source=instagram&utm_medium=reel&utm_campaign=precio`. Si hace falta un enlace corto, `/l/precio` con redirección 302, como `/l/famba`.

## Estructura y texto

### 1. Portada

**Antetítulo:** Precios de desarrollo de apps

**H1:** ¿Cuánto cuesta crear una app?

**Respuesta directa (primer párrafo, tal cual, para buscadores e IA):**
Crear una app a medida cuesta entre 5.000 y 6.500 € si empiezas por un MVP, entre 10.000 y 18.000 € si es una app básica con usuarios y panel de gestión, entre 20.000 y 25.000 € si lleva IA o integraciones, y desde 30.000 € si es un producto completo. Trabajamos por fases, con un presupuesto cerrado en cada una.

**Botones:** `Descarga la guía de precios` (principal, baja a `#guia`) · `Hablemos` (secundario, reserva de llamada).

### 2. Precios por nivel (H2: «Cuánto cuesta una app según lo que necesitas»)

Entrada: El precio depende de lo que tiene que hacer la app, no de las horas. Estos son los cuatro niveles con los que trabajamos y lo que consigues en cada uno.

| Nivel | Qué consigues | Precio |
| --- | --- | --- |
| **MVP** | Una función clave funcionando, para validar tu idea con usuarios reales antes de invertir más. | 5.000–6.500 € |
| **App básica** | Una plataforma propia con usuarios, permisos y un panel para gestionarla. | 10.000–18.000 € |
| **App media** | Todo lo anterior, con inteligencia artificial o conectada con otros sistemas que ya usas. | 20.000–25.000 € |
| **App compleja** | Un producto completo: app, inteligencia artificial, infraestructura y puesta en marcha. | Desde 30.000 € |

Nota bajo la tabla: Los precios son orientativos y no incluyen IVA. El presupuesto exacto lo recibes cerrado, por fases, antes de empezar.

### 3. Qué hace subir o bajar el precio (H2: «Qué hace que una app cueste más o menos»)

Respuesta directa: Lo que más mueve el precio es cuántas cosas distintas tiene que hacer la app y con cuántos sistemas tiene que hablar.

- **Funciones:** cada pantalla y cada flujo nuevo suma. Empezar por lo imprescindible es la forma más rápida de abaratar.
- **Usuarios y permisos:** no es lo mismo una app para un solo tipo de usuario que una con clientes, equipo y administradores.
- **Integraciones:** conectar con tu ERP, tu CRM, una pasarela de pago u otros sistemas.
- **Inteligencia artificial:** asistentes, clasificación de documentos o recomendaciones.
- **Web, móvil o las dos:** publicar en App Store y Google Play añade trabajo de diseño, pruebas y publicación.
- **Datos sensibles:** si la app trata datos de salud u otros datos protegidos, hay que cumplir el RGPD con más medidas.

### 4. Después del lanzamiento (H2: «Cuánto cuesta mantener una app»)

Respuesta directa: Mantener una app cuesta entre 0 y 490 € al mes, según cuánto quieras delegar. Las funciones nuevas se presupuestan aparte, por fases de 6.000 a 10.000 €.

| Modalidad | Qué incluye | Cuota |
| --- | --- | --- |
| **Sin mantenimiento** | Te llevas el código y lo mantiene tu equipo u otro proveedor. | 0 € |
| **Mantenimiento** | 2 horas al mes y respuesta en 48 horas. La infraestructura está en tu cuenta. | 290 €/mes |
| **Gestión completa** | 4 horas al mes, respuesta en 24 horas e infraestructura incluida. | 490 €/mes |

Cierre: El código queda en tu poder desde el primer día, así que puedes cambiar de modalidad o de proveedor cuando quieras.

### 5. Cómo trabajamos por fases (H2: «Por qué trabajamos por fases»)

Respuesta directa: Para que sepas lo que vas a invertir antes de empezar y no pagues por funciones que aún no sabes si necesitas.

1. **Alcance:** hablamos de tu negocio y decidimos qué tiene que tener la primera versión.
2. **Presupuesto cerrado:** recibes el precio y el alcance de esa fase. Si no encaja, no empezamos.
3. **Entregas frecuentes:** ves avances reales y decides qué ajustar.
4. **Siguiente fase:** con la app en uso, decides qué sigue y cuánto inviertes.

Enlace: «Cómo desarrollamos una app, paso a paso» → `/desarrollo-de-apps`.

### 6. Un caso real (H2: «De la idea a 8.000 usuarios»)

Solo datos publicados en `/casos/famba/`, sin precio.

**FAMBA**, la plataforma de salud del viajero del Hospital Clínic de Barcelona. Llevaba casi dos años intentando sacar una versión con otro proveedor; en 3 meses desde que nos incorporamos tuvo su primera versión, y desde entonces crece por fases. Hoy: 8.000 usuarios, 5 centros activos y 4 países de la UE.

Botón: `Ver el caso` → `/casos/famba/`.

### 7. Guía descargable (H2: «Descarga la guía: cuánto cuesta tu app, fase a fase»), ancla `#guia`

Texto: Una guía corta para calcular cuánto te costaría tu app antes de hablar con nadie: los rangos de cada fase, qué entra en cada una y un caso real.

**Formulario** (tres campos, todos obligatorios):
- Nombre
- Correo
- Tu perfil de LinkedIn (ayuda: «Te enviamos la guía también por LinkedIn»)

Botón: `Quiero la guía`.

Texto legal bajo el botón: Usaremos tus datos solo para enviarte la guía y escribirte sobre ella. Más información en la [política de privacidad](/privacidad).

Mensajes de error: «Escribe tu nombre» · «Este correo no parece válido» · «Pega el enlace de tu perfil de LinkedIn» · Error de envío: «No se ha podido enviar. Inténtalo de nuevo o escríbenos a ruben@nimbel.net».

### 8. Dudas (H2: «Dudas sobre el precio de una app»)

No repite «¿Cuánto cuesta un proyecto?» de la FAQ de «Sobre Nimbel Code».

- **¿El precio incluye el diseño?** Sí. Cada nivel incluye el diseño de las pantallas que entran en esa fase.
- **¿Puedo empezar con un MVP y ampliarlo después?** Sí. Es como trabajamos: la app crece por fases y cada una tiene su presupuesto cerrado.
- **¿Hay costes aparte del desarrollo?** El alojamiento y las cuentas de App Store y Google Play se pagan aparte, salvo en la gestión completa, que incluye la infraestructura. Van siempre a nombre de tu empresa, porque son tuyas.
- **¿Por qué no cobráis por horas?** Porque lo que te importa es lo que consigues, no el tiempo que tardamos. Así sabes el precio antes de empezar.

> Respuestas 1 y 3 confirmadas por Rubén el 2026-12-02 y anotadas en el catálogo comercial.

### 9. Cierre (bloque «¿Hablamos de tu app?» del Design System)

Antetítulo: El siguiente paso · H2: ¿Hablamos de tu app? · Texto: Reserva una llamada con Rubén, nuestro CEO. Cuéntale qué necesitas y te dirá en qué nivel encaja y cuánto costaría. · Lista: Llamada sin compromiso · Presupuesto cerrado por fases · Botón `Hablemos`.

## Página de gracias: /cuanto-cuesta-crear-una-app/gracias

`noindex`, fuera del sitemap.

- **Antetítulo:** Guía enviada
- **H1:** Aquí tienes tu guía
- **Texto:** Descárgala ahora. También te escribiremos por LinkedIn para enviártela y resolver cualquier duda.
- **Botón:** `Descargar la guía (PDF)`
- **Bloque de cierre:** el mismo «¿Hablamos de tu app?» de la sección 9, con este texto: ¿Ya tienes una idea de lo que necesitas? Reserva 30 minutos con Rubén y sal de la llamada con un precio orientativo para tu app.

## Brief de diseño (para Maribel)

**Objetivo de la página:** que quien llega desde Google, desde una IA o desde el post de PRECIO encuentre el precio en 5 segundos y deje su correo para la guía. Dos conversiones: descargar la guía (principal) y reservar llamada (secundaria).

**Lo que no tiene que pasar (lo que falla hoy en /desarrollo-de-apps):**
- Todas las secciones son iguales: título a la izquierda, párrafo a la derecha. No hay ritmo ni se ve qué importa más.
- Es un muro de texto: ninguna imagen, ningún mockup, ninguna cifra destacada.
- El precio está escondido en una tarjeta pequeña al final.
- No hay ninguna llamada a la acción en la portada, solo la del menú.
- Los casos son texto, sin imagen del producto.

**Mapa de secciones a componentes del Design System Web:**

| Sección | Componente | Notas |
| --- | --- | --- |
| 1. Portada | Portada (antetítulo, titular Mortend, párrafo, dos botones) | En lugar de los móviles inclinados, el precio de entrada grande (por ejemplo «desde 5.000 €») o el mockup de la guía. La respuesta directa tiene que verse sin hacer scroll. |
| 2. Precios por nivel | Tarjeta × 4 | Cuatro tarjetas en fila en escritorio (3 columnas cada una), apiladas en móvil. El precio es lo más grande de cada tarjeta. Es el bloque principal de la página. |
| 3. Qué sube el precio | Fila de servicio y Lista de servicios | Seis filas con flecha, título y descripción. |
| 4. Mantenimiento | Tarjeta × 3, o banda en modo Verde azulado | Tiene que leerse distinto del bloque 2 para que no parezca otra tabla de precios de desarrollo. |
| 5. Por fases | Cifra y Banda de cifras, o filas numeradas | Cuatro pasos cortos. |
| 6. Caso | Caso destacado + Mockup | Con la imagen de la app de FAMBA. |
| 7. Guía | Formulario sobre tarjeta + Mockup | 6 + 6 columnas: a un lado, el mockup de la guía y lo que incluye; al otro, el formulario con campos de estilo Línea. |
| 8. Dudas | Desplegable (como la FAQ de «Sobre Nimbel Code») | |
| 9. Cierre | Bloque «¿Hablamos de tu app?» | El de la referencia que pasó Rubén. |
| Gracias | Portada simple + botón + bloque de cierre | |

**Entregables:** escritorio, tableta y móvil de la página y de la página de gracias, con los estados del formulario (por defecto, error, enviando y enviado). Y el mockup de la portada de la guía PDF.

## Antes de publicar

- [x] Rubén aprueba el texto (03/12), con «el código queda en tu poder» y sin «Respuesta en menos de 24 h». Las «Decisiones pendientes» están resueltas (02/12).
- [ ] Maribel entrega el diseño y Rubén lo aprueba.
- [ ] PDF de la guía T6.1 maquetado y subido a `public/`.
- [ ] Formulario conectado (desarrollo propio, 02/12; envíos por correo con Resend, 08/12) y `/privacidad` actualizada.
- [ ] Ruta en Astro, enlace desde /desarrollo-de-apps y desde la FAQ de «Sobre Nimbel Code».
- [ ] Estado en `keyword-map.md` y tarea en `backlog.md`.
