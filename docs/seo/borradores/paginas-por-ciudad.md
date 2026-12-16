# /desarrollo-de-apps/madrid/ y /sevilla/ — borrador

> **BORRADOR, sin publicar.** Textos de las dos páginas por ciudad para la T4.23 de la guía comercial. Los aprueba Rubén. Maribel las diseña con la plantilla de ciudad (T4.15) y se montan después de la home, una por PR (T4.24). Al aprobarse, el texto pasa a `src/i18n/es.ts` y la keyword de cada una cambia a «Hecho» en `keyword-map.md`.

Última actualización: 2026-12-16 · Solo en español por ahora (la versión en inglés espera a tener keyword, como /desarrollo-de-apps).

## Reglas que siguen los dos textos

- **Solo Madrid y Sevilla.** Valencia queda descartada: allí no hay cliente ni equipo que contar, y las páginas por ciudad sin contenido propio son páginas puerta según las políticas de spam de Google (`decisiones.md`, 2026-12-12).
- **No son la misma página con otro nombre.** Cada una cuenta algo propio y real, con estructura y preguntas distintas: Madrid, el caso de Innocard y cómo trabajamos a distancia; Sevilla, el equipo de diseño que está allí. **Prueba antes de publicar:** si al cambiar el nombre de la ciudad un bloque sigue sirviendo, ese bloque sobra o se reescribe (`decisiones.md`, 2026-12-12).
- **No se inventan clientes, proyectos, visitas ni cifras.** Lo que falta por confirmar va marcado como **[PENDIENTE]**.
- **Innocard:** solo lo que ya cuenta la web (plataforma para crear tarjetas de presentación digitales personalizadas, desarrollada desde cero). No se piden datos nuevos (Rubén, 02/12). Ver «Para revisar con Rubén»: la decisión del 12/12 dice otra cosa.
- **Precio:** los del catálogo, que la web adopta en la T4.32: MVP de 5.000 a 6.500 € y app básica de 10.000 a 18.000 €, sin IVA, con enlace a /cuanto-cuesta-crear-una-app. No va en las preguntas frecuentes, porque esa pregunta ya tiene su respuesta en la web.
- **Preguntas frecuentes:** cada página lleva su bloque con marcado `FAQPage` (`decisiones.md`, 2026-12-02), con preguntas de su ciudad que no se repiten en ninguna otra página.
- **URL, migas y enlaces** (`decisiones.md`, 2026-11-20): `/desarrollo-de-apps/<ciudad>/`; migas «Inicio > Desarrollo de apps > Ciudad»; cada ciudad enlaza a /desarrollo-de-apps/ y la principal enlaza a las dos.

## Keywords (`keyword-map.md`, DataForSEO 11/11)

| Página | Principal | Variantes en el texto | Volumen |
|---|---|---|---|
| Madrid | desarrollo apps madrid | desarrollo de apps madrid, empresa desarrollo apps madrid, desarrollo aplicaciones madrid | ~50/mes |
| Sevilla | desarrollo apps sevilla | desarrollo de apps sevilla | ~20/mes |

**No usar** como principal en title, H1 ni H2: «empresa de desarrollo de apps» ni «desarrollo de apps barcelona» (son de /desarrollo-de-apps/).

## Decisiones de Rubén

1. **Madrid (Slack, 11/12):** por defecto, todo a distancia. Vamos en persona solo si el proyecto lo merece y hay presupuesto para el viaje, así que no se prometen reuniones en Madrid: como mucho, «si el proyecto lo necesita, podemos vernos en Madrid».
2. **Sevilla (Slack, 11/12):** allí está el equipo de diseño. Se nombra por rol, sin nombres. Sí nos reunimos en persona con clientes de Sevilla.
3. **A distancia (Slack, 11/12):** una entrega cada semana, en la que el cliente ve la app funcionando. Videollamada para las demos y las reuniones, WhatsApp para el día a día y correo para lo formal y los documentos.
4. **Valencia (12/12):** descartada. No se crea la página.

---

## Madrid — `/desarrollo-de-apps/madrid/`

- **Title** (57 caracteres): `Desarrollo de apps en Madrid, sin equipo técnico | Nimbel`
- **Meta description** (141 caracteres): `Desarrollo de apps para empresas de Madrid sin equipo técnico, como Innocard. Presupuesto cerrado en cada fase y el código queda en tu poder.`
- **Migas:** Inicio > Desarrollo de apps > Madrid
- **H1:** `Desarrollo de apps en Madrid para negocios sin equipo técnico`

**Intro.** Tienes un negocio en Madrid y una idea de app o de plataforma para tus clientes, pero no tienes programadores ni quieres montar un departamento técnico. Nosotros hacemos de tu equipo: diseñamos, desarrollamos, lanzamos y mantenemos la app, y te explicamos cada decisión para que entiendas lo que tienes.

### Innocard: una app hecha desde cero para una empresa de Madrid

Innocard es una plataforma para crear tarjetas de presentación digitales personalizadas. La desarrollamos desde cero. Es el tipo de proyecto que mejor hacemos: alguien que conoce su mercado y necesita a quien lo convierta en un producto.

[Enlace: «Conoce Innocard» → https://www.innocard.me/]

### Un equipo que no está en Madrid, y por qué no lo notas

No tenemos oficina en Madrid y no vamos a fingir que la tenemos. Con las empresas de Madrid trabajamos a distancia, y lo hemos organizado para que no te haga falta tenernos cerca:

- **Cada semana ves la app funcionando.** No recibes un informe: recibes una entrega que puedes probar, y dices qué ajustar antes de seguir.
- **Cada cosa por su canal.** Videollamada para las demos y las reuniones, WhatsApp para el día a día y correo para lo formal y los documentos.
- **En persona, cuando hace falta de verdad.** Si el proyecto lo necesita, podemos vernos en Madrid. Lo decidimos contigo al preparar la propuesta, para que el viaje no se coma un presupuesto que debería ir a tu app.

### Qué cuesta y qué te llevas

Trabajamos por fases, con un presupuesto cerrado en cada una. Un MVP cuesta de 5.000 a 6.500 € y una app básica, de 10.000 a 18.000 €, sin IVA. [Enlace: «Ver cuánto cuesta crear una app» → /cuanto-cuesta-crear-una-app/] El código queda en tu poder: sin licencias por usuario y con libertad para que lo mantenga otro equipo.

**Llamada a la acción:** `Cuéntanos tu idea por videollamada` → reserva de llamada.

### Preguntas frecuentes (Madrid)

- **¿Tenéis oficina en Madrid?**
  No. Nuestro equipo trabaja en remoto desde Barcelona, Sevilla, Córdoba (Argentina) e Irlanda, y ya hemos desarrollado apps para empresas de Madrid, como Innocard. Si el proyecto lo necesita, podemos vernos en Madrid.
- **¿Qué tipo de empresas de Madrid trabajan con vosotros?**
  Sobre todo profesionales y empresas que tienen un negocio en marcha y quieren su propia app o plataforma sin contratar programadores. Si ya tienes equipo técnico y está libre para el proyecto, quizá no nos necesitas.
- **¿Podéis seguir con una app de Madrid que empezó otro proveedor?**
  Sí. Revisamos lo que hay, te decimos qué se puede aprovechar y seguimos desde ahí. [Enlace: «Rescate de proyectos» → página de rescate, cuando esté publicada.]

---

## Sevilla — `/desarrollo-de-apps/sevilla/`

- **Title** (56 caracteres): `Desarrollo de apps en Sevilla, con equipo local | Nimbel`
- **Meta description** (150 caracteres): `Desarrollo de apps en Sevilla, con parte del equipo en la ciudad, para negocios sin equipo técnico. Presupuesto cerrado y el código queda en tu poder.`
- **Migas:** Inicio > Desarrollo de apps > Sevilla
- **H1:** `Desarrollo de apps en Sevilla, con parte del equipo en la ciudad`

**Intro.** Desde Sevilla trabaja nuestro equipo de diseño. Si tu negocio está allí y quieres tu propia app sin montar un departamento técnico, puedes trabajar con nosotros como con un equipo de la ciudad.

### El diseño de tu app, hablado en persona

En Sevilla está el equipo que decide contigo cómo se ve tu app y cómo la usan tus clientes. Si estás en la ciudad, esas conversaciones pueden ser cara a cara: nos reunimos en persona contigo, y entre reunión y reunión el proyecto avanza con una entrega cada semana en la que ves la app funcionando. El día a día va por WhatsApp.

### Detrás, el equipo entero

El desarrollo lo hace el resto del equipo, desde Barcelona, Córdoba (Argentina) e Irlanda. Es el mismo equipo que lleva FAMBA, la plataforma de salud del viajero creada con el Hospital Clínic de Barcelona. No hay subcontratas: el software que te entregamos lo entiende y sabe mantenerlo alguien del equipo.

[Enlace: «Ver el caso de FAMBA» → /casos/famba/]

### Qué cuesta

Trabajamos por fases, con un presupuesto cerrado en cada una. Un MVP cuesta de 5.000 a 6.500 € y una app básica, de 10.000 a 18.000 €, sin IVA. [Enlace: «Ver cuánto cuesta crear una app» → /cuanto-cuesta-crear-una-app/] El código queda en tu poder.

**Llamada a la acción:** `Quedamos y nos cuentas tu idea` → reserva de llamada.

### Preguntas frecuentes (Sevilla)

- **¿Podemos reunirnos en persona en Sevilla?**
  Sí. Desde Sevilla trabaja nuestro equipo de diseño y nos reunimos en persona con clientes de la ciudad. El día a día va por WhatsApp y cada semana ves la app funcionando en una entrega.
- **¿Trabajáis con negocios de Sevilla y del resto de Andalucía?**
  Sí. Lo que importa es que tengas un negocio en marcha y quieras tu propia app sin contratar programadores; la ciudad solo cambia cómo nos reunimos. **[PENDIENTE: confirmar con Rubén si las reuniones en persona valen también fuera de Sevilla capital.]**
- **¿El equipo de Sevilla hace todo el proyecto?**
  No: en Sevilla está el equipo de diseño, y el proyecto lo hace el equipo entero, desde Sevilla, Barcelona, Córdoba (Argentina) e Irlanda. En Sevilla tienes a alguien cerca para las reuniones.

---

## Para revisar con Rubén

1. **Innocard: ¿datos nuevos o no?** La guía (02/12) dice que en Madrid solo se usa lo que ya cuenta la web y que no se piden datos nuevos. La decisión del 12/12 en `decisiones.md` dice «el caso de Innocard (datos nuevos, con permiso del cliente)». Con solo dos frases de Innocard, el bloque del caso es corto: si hay permiso para contar algo más (qué problema resolvía, qué hace hoy la plataforma), Madrid pasa mejor la prueba de la página puerta.
2. **Que Innocard es de Madrid** no lo dice la web hoy. La página lo afirma porque la guía lo asigna a Madrid; si no se puede decir en público, el bloque del caso cae y Madrid se queda sin contenido propio.
3. **Prueba de la página puerta.** En Madrid, «Qué cuesta y qué te llevas» y en Sevilla «Qué cuesta» y «Detrás, el equipo entero» servirían en otra ciudad. Los he dejado cortos y detrás del contenido propio. Si prefieres, se quitan y se enlaza a /desarrollo-de-apps/.
4. **Quitado del borrador del 11/12:** la página de Valencia, y en Sevilla, «una primera versión suele estar lista en unos 3 meses». La frase sí está en la web (/desarrollo-de-apps, «Una primera versión (MVP) suele estar lista en unos 3 meses»), así que se puede usar; la quité porque serviría igual en cualquier ciudad (prueba de la página puerta). Si se quiere en Sevilla, se recupera tal cual.

---

## Brief de diseño (para Maribel, T4.15)

- Una sola plantilla de ciudad, pero **sin forzar la misma estructura**: Madrid lleva un bloque de caso (Innocard) y una lista de cómo trabajamos a distancia; Sevilla, dos bloques de texto sobre el equipo. Que la plantilla admita bloques distintos.
- Bloque de preguntas frecuentes reutilizable, el mismo de las demás páginas.
- Migas de pan arriba y enlace visible a /desarrollo-de-apps/.
