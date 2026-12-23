# Contenido SEO pendiente de diseño — home (ES)

Última actualización: 2026-10-28 · Estado: texto aprobado e **implementado** en la home con los bloques visuales actuales (`Audience.astro` y `Process.astro`; texto en `src/i18n/es.ts` y su traducción en `src/i18n/en.ts`, claves `audience` y `howWeWork`). La sección de Barcelona se quitó el mismo día. Pendiente del rediseño de la diseñadora.

Texto aprobado para ampliar la home en español de ~640 a ~1.250 palabras. Tiene que estar en la web por SEO; el diseño está por hacer. Ver el contexto en `decisiones.md` y la tarea "Ampliar home" en `backlog.md`.

## Requisitos del contenido
- Keywords de la home (`keyword-map.md`): "desarrollo de software a medida" (2 veces en este texto) y "software a medida para empresas" (1 vez). "empresa desarrollo software barcelona" ya no tiene apoyo en este texto: solo en el title.
- Jerarquía: cada sección es un H2; los títulos de dentro son H3. La home ya tiene su H1 y no se toca.
- En español y en inglés desde el 2026-11-01: /en lleva las mismas secciones, traducidas en `en.ts`. Un cambio aquí se aplica en los dos idiomas.
- **Cada pregunta tiene una sola respuesta en la web** (regla del 2026-11-03, sustituye a "una sola FAQ"). En el rediseño, la home lleva su bloque de preguntas con `FAQPage` (`decisiones.md`, 2026-12-02): `FaqSection.astro`, clave `faq` en `src/i18n/`, con «¿Qué es el desarrollo de software a medida?» y la del SaaS.
- No añadir datos que no estén aquí (plazos, cifras, clientes). Los datos los confirmó Rubén el 2026-10-28.
- Enlace interno: "Rescate e integración" apunta a la sección de Servicios (`#services`).
- "¿Cuándo conviene un software a medida frente a uno estándar (SaaS)?" va como pregunta desplegable en la FAQ de la home (antes, H3 al final de "¿Para quién es?"). Texto aprobado por Rubén el 2026-10-28.
- La primera situación de "¿Para quién es?" (fundador que quiere lanzar su app o SaaS sin equipo técnico) se añadió el 2026-10-29 tras corregir el cliente objetivo (ver `decisiones.md`). El 2026-11-01 se quitó "Necesitas una aplicación propia y no quieres montar un equipo técnico", que repetía lo mismo.

## Ubicación en la home
1. **¿Para quién es?**: después de Servicios.
2. **Cómo trabajamos**: después de Proyectos.

---

## ¿Para quién es?

El desarrollo de software a medida consiste en crear una herramienta pensada para tu empresa: tus procesos, tus datos y tu forma de trabajar. Un programa estándar es igual para todos y te obliga a adaptarte a él, normalmente pagando licencias. Con el software a medida ocurre al revés: la herramienta se adapta a ti y crece cuando tu negocio lo necesita.

Hacemos software a medida para empresas que necesitan tecnología propia, pero no quieren convertirse en una empresa tecnológica. Si te reconoces en alguna de estas situaciones, podemos ayudarte.

### Tienes un negocio y quieres lanzar tu propia app o SaaS, pero no tienes equipo técnico
Tú conoces tu sector y a tus clientes; nosotros ponemos el equipo técnico que convierte tu idea en un producto real, desde la primera versión hasta que crece. Y el código es tuyo. Más sobre nuestro [desarrollo de apps](/desarrollo-de-apps/).

### Tu empresa funciona con Excel, correos y herramientas que no se hablan entre sí
La información está repartida, los datos se copian a mano y nadie tiene la foto completa. Reunimos tus procesos en una sola herramienta, pensada para cómo trabajas.

### Tu proveedor anterior desapareció o el proyecto quedó a medias
Tienes código que nadie mantiene o un desarrollo que no termina de funcionar, aunque se haya generado con IA. Tiene solución: revisamos lo que hay (código, servidores, accesos y documentación), te explicamos en qué estado está y seguimos desde donde esté. Es nuestro servicio de [Rescate e integración](#services).

### Quieres aplicar IA en tu operativa, pero no sabes por dónde empezar
Te ayudamos a ver dónde aporta de verdad y la integramos con tus sistemas, paso a paso y sin experimentos.

### ¿Cuándo conviene un software a medida frente a uno estándar (SaaS)?
Un programa estándar conviene cuando tu proceso es igual al de cualquier otra empresa, como la contabilidad, las nóminas o el correo. Para eso ya hay buenas herramientas y no tiene sentido hacerlas de nuevo.

El software a medida conviene cuando tu forma de trabajar es parte de lo que te diferencia, cuando necesitas que varias herramientas compartan datos, cuando estás cambiando tu operativa para encajar en las limitaciones de un programa o cuando las licencias suben con cada usuario nuevo. Muchas veces la respuesta es combinar las dos cosas: mantener el SaaS que funciona y desarrollar a medida lo que no encaja.

## Cómo trabajamos

Tú te centras en tu negocio; nosotros nos ocupamos de la tecnología. Así es un proyecto de desarrollo de software a medida con Nimbel Code.

### 1. Conversación inicial
Nos cuentas qué necesitas y qué problema quieres resolver. Sin tecnicismos: hablamos de tu negocio, no de tecnología.

### 2. Análisis de cómo trabajas
Estudiamos tus procesos, tus herramientas y a las personas que van a usar el software. Así construimos lo que necesitas, no lo que encaja en una plantilla.

### 3. Propuesta por fases
Recibes una propuesta con el alcance y el presupuesto cerrado de cada fase. Sabes qué vas a tener y cuánto cuesta antes de empezar.

### 4. Desarrollo con entregas frecuentes
Ves avances reales durante todo el proyecto y nos dices qué ajustar. Además, registramos hora a hora a qué dedicamos el tiempo y cómo se consume el presupuesto, para que entiendas qué partes cuestan más y cuáles menos.

### 5. Mantenimiento y soporte
Cuando el software ya está en marcha, seguimos a tu lado: lo mantenemos, lo hacemos evolucionar y estamos cuando algo falla.

### Precio y plazos
Dependen del alcance: no cuesta lo mismo una herramienta interna sencilla que una plataforma con app móvil e integraciones. Por eso trabajamos por fases, con presupuesto cerrado y plazo en cada una. Un MVP, con una función clave para validar la idea, cuesta entre 5.000 y 6.500 €. Una app básica, con usuarios, permisos y panel de gestión, entre 10.000 y 18.000 €. Pronto publicaremos una página con más detalle sobre el precio. *(Cambiado el 2026-12-09, T4.32: el enlace a [cuánto cuesta crear una app](/cuanto-cuesta-crear-una-app/) sustituirá a la última frase cuando se publique esa página, T6.2; ver `decisiones.md`.)*

### Tu software es tuyo
Lo que desarrollamos para ti es tuyo desde el primer día: el código, los datos y el control. No pagas licencias por usarlo ni dependes de nosotros para seguir adelante. Si algún día prefieres que lo mantenga otro equipo, puedes hacerlo.
