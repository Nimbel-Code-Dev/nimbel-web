# /software-sanitario/ y /software-centros-educativos/ — borrador

> **BORRADOR, sin publicar.** Textos de las páginas de sector de salud y educación, para la T4.17 de la guía comercial. Sol los revisa y los aprueba Rubén. Maribel las diseña con la plantilla de sector (T4.15) y Albert las monta después de la home, una por PR (T4.34). Al aprobarse, el texto pasa a `src/i18n/es.ts` y la keyword de cada una cambia a «Hecho» en `keyword-map.md`. Industria queda aparcada hasta tener un cliente industrial con nombre (T4.6, 03/12).

Última actualización: 2026-12-10 · Solo en español por ahora.

## Para qué son estas páginas

Son páginas de **conversión**, no de captación SEO (`decisiones.md`, 2026-11-15). Llega quien ha leído un mensaje o un post nuestro en LinkedIn, o un correo en frío, y quiere comprobar que de verdad trabajamos en su sector. Tiene que encontrarlo en el primer clic: un caso real, cómo tratamos los datos y una forma fácil de hablar con nosotros.

## Reglas que siguen los dos textos

- **No se inventan clientes, proyectos ni cifras.** Salud usa el caso FAMBA tal y como está publicado en `/casos/famba/`. Educación usa StartUB solo con lo que tenemos permiso para decir: que desarrollamos y mantenemos su web, y la reseña de Google de Claudio Cruz como testimonio (Rubén, 09/12). Lo que falta por confirmar va marcado como **[PENDIENTE]**.
- **FAMBA y CaixaImpulse:** solo lo concedido, es decir, la segunda fase (`decisiones.md`, 2026-11-13). No se nombra al proveedor anterior ni se dice que se descartó su trabajo.
- **Salud es uno de los cuatro sectores**, no el único foco (ficha de Nimbel). La página no dice «especialistas en salud».
- **Precio:** el del catálogo. Un MVP cuesta de 5.000 a 6.500 € y una app básica, de 10.000 a 18.000 €, con enlace a /cuanto-cuesta-crear-una-app. No va en las preguntas frecuentes, porque esa pregunta ya tiene su respuesta en la web.
- **Preguntas frecuentes:** cada página lleva su bloque con marcado `FAQPage` (`decisiones.md`, 2026-12-02). Sus preguntas son de su sector y no se repiten en ninguna otra página. He comprobado que no coinciden con las de la home, «Sobre Nimbel Code», /desarrollo-de-apps, /cuanto-cuesta, rescate y ciudades.
- **«El código queda en tu poder»**, nunca «es tuyo».
- **UTM de LinkedIn** (`decisiones.md`, 2026-11-15): `utm_campaign=salud` y `utm_campaign=educacion`. La llamada a la acción lleva el evento `reserva` de Umami, como el resto.

## Keywords (`keyword-map.md`, aprobadas el 15/11)

| Página | Principal | Secundarias en el texto | Volumen |
|---|---|---|---|
| Salud | software sanitario | app sanitaria, software para hospitales, desarrollo apps salud, app para médicos | 30/mes (las secundarias, de 10 a 20) |
| Educación | software para centros educativos | software para universidades, desarrollo de software educativo, desarrollo lms, app para colegios | 10/mes (las secundarias, 10) |

No se espera tráfico de Google. La keyword sirve para cumplir la regla de una keyword por URL y para que la página se entienda.

## Decisiones de Rubén (Slack, 09/12)

1. **Integración con los sistemas del Clínic:** no se dice. La página va solo con lo del caso publicado.
2. **Datos de salud:** en todos los proyectos con datos de salud se hacen EIPD y DPA, y los datos se alojan en la UE. Se puede prometer en la página, no solo contarlo como lo que se hizo en FAMBA.
3. **StartUB:** solo la web por ahora. El juego se añade cuando su despliegue esté cerrado en producción.
4. **Testimonio de educación:** la reseña de Google de Claudio Cruz (StartUB!), copiada tal cual el 10/12.

## Queda por confirmar antes de publicar

- **Educación, datos de menores:** la respuesta de la pregunta frecuente no se ha validado. Rubén la confirma al aprobar los textos.
- **Educación, captura de la web de StartUB** para la cabecera: pedir permiso o usar una ilustración (lo decide Maribel en T4.15).

---

## Salud — `/software-sanitario/`

- **Title** (57 caracteres): `Software sanitario y apps de salud a medida | Nimbel Code`
- **Meta description** (153 caracteres): `Software sanitario a medida para clínicas, hospitales y proyectos de salud: como FAMBA con el Hospital Clínic, con datos de salud tratados según el RGPD.`
- **Migas:** Inicio > Software sanitario
- **H1:** `Software sanitario a medida, para quien conoce la salud y no tiene equipo técnico`

**Intro.** Diriges una clínica, tienes consulta propia o estás montando un proyecto de salud, y sabes qué necesitan tus pacientes mejor que nadie. Lo que te falta es quien lo convierta en una app o una plataforma que funcione, que trate bien los datos de salud y que se pueda mantener en el tiempo. Eso es lo que hacemos.

### FAMBA: la app de salud del viajero del Hospital Clínic

Las clínicas del viajero vacunan y aconsejan a la persona antes de irse, pero en cuanto se marcha pierden su rastro. Con FAMBA, el viajero habla por chat con el mismo equipo médico que lo vacunó, registra sus síntomas y recibe alertas si hay un brote en la zona. El Servicio de Salud Internacional del Hospital Clínic sigue cada caso hasta que el viajero se recupera.

- 8.000 usuarios, 5 centros activos y 4 países de la UE.
- Primera versión en 3 meses desde que nos incorporamos, para una fecha que no se podía mover.
- Con el apoyo de CaixaImpulse, que le concedió su segunda fase.

> «Famba llevaba años sin funcionar como necesitábamos. Cuando entró Nimbel, en pocas semanas teníamos una herramienta real. […]»
> — Jose Muñoz, jefe del Servicio de Salud Internacional, Hospital Clínic

[Enlace: «Ver el caso de FAMBA» → /casos/famba/]

### Qué tipo de software sanitario hacemos

- **Apps para tus pacientes:** seguimiento entre consultas, chat con el equipo médico, recordatorios, envío de fotos y registro de síntomas.
- **Herramientas internas para el equipo:** paneles de seguimiento, alertas y gestión de casos, pensadas para cómo trabaja tu servicio.
- **Plataformas de salud nuevas:** si tienes una idea de producto, la llevamos desde la primera versión hasta que funciona con usuarios reales.

### Los datos de salud, desde el diseño

Los datos de salud son una categoría especial del RGPD (artículo 9), y no se pueden tratar igual que un correo o un teléfono. Por eso, en cada proyecto que trata datos de salud hacemos la evaluación de impacto (EIPD), firmamos el contrato de encargado de tratamiento (DPA) y alojamos los datos en la Unión Europea. Es lo que hicimos en FAMBA y lo que hacemos siempre, no una opción que haya que pedir.

### Cómo trabajamos

Por fases y con un presupuesto cerrado en cada una. Un MVP cuesta de 5.000 a 6.500 € y una app básica, de 10.000 a 18.000 €. [Enlace: «Ver cuánto cuesta crear una app» → /cuanto-cuesta-crear-una-app/] No nos limitamos a la tecnología: como conocemos el sector, aportamos criterio de producto y de usabilidad, y diseñamos pensando en hacia dónde va a ir el servicio. El código queda en tu poder.

**Llamada a la acción:** `Cuéntanos tu proyecto de salud` → reserva de llamada.

### Preguntas frecuentes (salud)

- **¿Usáis inteligencia artificial en las apps de salud?**
  Donde aporta y sin que decida por el médico. En FAMBA, el registro de síntomas funciona con reglas fijas, sin IA: no hace triaje ni diagnóstico, solo avisa al médico de lo que ha contado el paciente. La IA se usa para clasificar las alertas sanitarias.
- **¿Se puede conectar con los sistemas que ya usa mi clínica o mi hospital?**
  Depende de cada sistema: algunos permiten conectarse y otros no. Lo primero que hacemos es revisar qué usáis hoy (agenda, historia clínica o facturación) y te decimos qué se puede conectar y qué cuesta.
- **¿Trabajáis solo con hospitales o también con clínicas y consultas pequeñas?**
  Con los dos. Nuestro caso de salud publicado es con un hospital, pero el proyecto que mejor hacemos es el de un profesional que conoce su sector y quiere su propia app sin contratar programadores. Una clínica o una consulta encaja muy bien.
- **¿Dónde se guardan los datos de mis pacientes?**
  Siempre en servidores de la Unión Europea. En FAMBA están en Bélgica; en cada proyecto se elige el servidor, pero nunca fuera de la UE.

### Brief de diseño (salud)

- **Cabecera:** el H1 con una captura de FAMBA. Usa la de la home o la del caso; no hace falta material nuevo.
- **Bloque de caso:** las 3 cifras como datos destacados, la cita corta de Jose Muñoz con su foto (`people/Jose.jpg`) y el enlace al caso.
- **Datos de salud:** un bloque sobrio, con un icono de escudo o de candado. Va justo después del caso, porque es lo segundo que mira quien llega desde una clínica.
- **Preguntas frecuentes:** el bloque reutilizable del Design System Web.
- **Sin fotos de stock de médicos.**

---

## Educación — `/software-centros-educativos/`

- **Title** (55 caracteres): `Software para centros educativos a medida | Nimbel Code`
- **Meta description** (155 caracteres): `Software para centros educativos, universidades y academias, hecho a medida y sin equipo técnico propio. Desarrollamos y mantenemos la web de StartUB (UB).`
- **Migas:** Inicio > Software para centros educativos
- **H1:** `Software para centros educativos, hecho a medida y mantenido por nosotros`

**Intro.** Llevas una academia, una escuela de formación o un programa universitario, y las herramientas que usas no se adaptan a cómo enseñas. Quieres una plataforma propia, o una web que funcione y que alguien mantenga, sin montar un departamento técnico. Nosotros hacemos ese papel.

### StartUB: desarrollamos y mantenemos su web

StartUB es el programa de emprendimiento de la Universitat de Barcelona. Desarrollamos su web y nos encargamos de mantenerla, para que su equipo se dedique a los emprendedores y no a la tecnología.

> «Desde hace 4 años Nimbel Code gestiona nuestra web (StartUB!) y otros servicios informáticos y siempre ha sido un proveedor 100% fiable. Estamos muy contentos con el servicio ágil, transparente y profesional.»
> — Claudio Cruz, director de StartUB! Lab (reseña en Google)

[Enlace: web de StartUB, con el crédito «Web desenvolupada per Nimbel Code» que autorizó StartUB.]

### Qué tipo de software educativo hacemos

- **Plataformas de formación propias (LMS):** cursos, seguimiento del alumno y evaluación, con tu método y tu marca, no con el de una plantilla.
- **Apps para alumnos y familias:** avisos, calendario, materiales y comunicación con el centro.
- **Webs que se mantienen:** desarrollo y mantenimiento, para que la web no se quede parada cuando quien la hizo ya no está.

### Cómo trabajamos

Por fases y con un presupuesto cerrado en cada una. Un MVP cuesta de 5.000 a 6.500 € y una app básica, de 10.000 a 18.000 €. [Enlace: «Ver cuánto cuesta crear una app» → /cuanto-cuesta-crear-una-app/] Te explicamos cada decisión sin tecnicismos y el código queda en tu poder, sin licencias por alumno.

**Llamada a la acción:** `Cuéntanos qué necesita tu centro` → reserva de llamada.

### Preguntas frecuentes (educación)

- **¿Me conviene un LMS a medida o uno ya hecho, como Moodle?**
  Si tu formación encaja en un curso estándar, un LMS ya hecho suele bastar y es más barato. Conviene hacerlo a medida cuando tu método es tu diferencia, cuando pagas licencias por alumno que crecen cada año o cuando necesitas conectarlo con otras herramientas. [Enlace a la pregunta general de la home: «¿Cuándo conviene un software a medida frente a uno estándar?»]
- **¿Cómo se protegen los datos de los alumnos, sobre todo si son menores?**
  Se tratan según el RGPD y, con menores de 14 años, hace falta el consentimiento de sus padres o tutores. Lo tenemos en cuenta desde el diseño: qué datos se piden, quién los ve y dónde se guardan. **[Rubén lo confirma al aprobar.]**
- **¿Podéis encargaros de una web o plataforma educativa que ya existe?**
  Sí. La revisamos, te decimos en qué estado está y podemos mantenerla, como hacemos con la web de StartUB. Si viene de otro proveedor y no está bien, mira cómo trabajamos los rescates. [Enlace: «Rescate de proyectos» → página de rescate, cuando esté publicada.]

### Brief de diseño (educación)

- **Cabecera:** el H1 con una captura de la web de StartUB. **[PENDIENTE: pedir permiso para usar la captura, o usar una ilustración.]**
- **Bloque de caso:** más corto que el de salud, sin cifras, porque no tenemos ninguna publicable. Lleva la cita de Claudio Cruz, sin foto (no tenemos permiso para usar la suya).
- **Preguntas frecuentes:** el bloque reutilizable del Design System Web.
- **Sin fotos de stock de aulas.**
