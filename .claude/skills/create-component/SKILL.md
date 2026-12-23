---
name: create-component
description: Componentiza en nimbel-web, es decir, decide qué piezas se extraen, dónde viven y qué props llevan. Úsala siempre que escribas o cambies marcado en un `.astro` o `.tsx` (sección, página o componente nuevo), y cuando el usuario pida componentizar, extraer o reutilizar algo.
---

# Crear componentes

Una sección es **composición**: su marcado se lee como una lista de piezas con nombre, y su frontmatter solo prepara textos. El aspecto de cada pieza vive dentro de su componente.

## 1. Nombrar las piezas antes de escribir

Haz el árbol de piezas de la sección. Es una pieza, y por tanto un componente:

- lo que se repite con el mismo aspecto, aunque cambien el ancho, el color o el estado (una línea simulada, un punto, un botón de hora);
- lo que tiene nombre propio en el diseño, aunque salga una vez (una ilustración, una gráfica, una tarjeta).

Un elemento suelto sin nombre ni repetición se queda en el marcado de su padre.

Busca cada pieza en `src/components/` y compárala con las de las demás secciones, por su aspecto y no por su nombre:

- Si ya existe, úsala.
- Si otra sección tiene una muy parecida, únelas en un **componente común** en `ui/`, con las diferencias como props, y cambia las dos secciones para que lo usen. Un punto de entrega y un punto de versión son el mismo `ProgressDot`, con `done` y `size`.
- Si solo comparten la estructura, la parte común va a `ui/` y cada sección compone encima la suya: `ProblemCard`, `BenefitCard` y `AudienceCard` usan `Card` y `NumberedHeading`.

Hecho cuando cada pieza del árbol tiene un componente existente o un nombre y una carpeta, y ninguna repite el aspecto de una pieza de otra sección.

## 2. Decidir dónde vive

Cuenta los usos reales de hoy, no los posibles:

| Quién la usa | Carpeta |
| --- | --- |
| Una sola sección | Junto a ella; si las piezas son varias, sección y piezas comparten carpeta (`app-development/audience/`) |
| Una sección entera que sale en varias páginas | Carpeta propia en `src/components/` (`booking/`, `faq/`) |
| Varias secciones, o cualquiera, porque es una pieza genérica del design system que no sabe nada del contenido (`Button`, `Pill`, `SectionHeading`) | `ui/` |

`FaqList` es una lista de preguntas que solo usa `FaqSection`: va con ella en `faq/`, no en `ui/`. Cuando una pieza gana usos en otras páginas, se mueve.

No todo lo reutilizable es un componente:

- **Estilo de texto** que se repite entre secciones: una `@utility` en `src/styles/` (`paragraph`, `paragraph-lg`), para cambiarlo en un solo sitio.
- **Comportamiento** que puede aplicarse a otros elementos: utilidad CSS más script en `src/scripts/`, que se activa desde el marcado (`tilt`).

## 3. Escribir el componente

- **Variantes**: una prop con nombre (`variant`, `tone`, `done`) y las clases completas en un `Record<Variant, string>` dentro del componente. Quien lo usa elige la variante, no las clases.
- **`class`**: solo para lo que decide el padre (ancho, posición, margen).
- **Contenido**: por slot o por props de texto. Las piezas de una sección reciben los textos; la sección llama a `useTranslations`.
- **Responsive**: un mismo componente se adapta con `tablet:` y `desktop:`. Si móvil y escritorio son muy distintos, reordena el mismo marcado antes de pensar en duplicarlo.

## 4. Revisar el frontmatter

Repasa cada `const` del frontmatter de los archivos tocados. Lo que puede quedarse son textos, props, datos reales (enlaces, imágenes, contenido de i18n) y los `Record` de variantes. Lo demás es un componente sin extraer:

| En el frontmatter | Pasa a ser |
| --- | --- |
| `const card = "rounded-xl …"`, compartida entre elementos | `<Card>` |
| `const bars = ["w-3/5", "w-4/5"]`, recorrida con `map` | `<PlaceholderLine class="w-3/5" />`, repetido en el marcado |
| `const deliveries = [true, true, false]` | `<ProgressDot done />`, repetido en el marcado |
| `const points = [[14, 157], …]` | Un componente con el dibujo dentro (`EvolutionIllustration`) |

Repetir en el marcado un componente de una línea está bien: se lee mejor que un `map` sobre una lista de clases. `map` queda para contenido real, como `items` de i18n.

Si una sección ya hecha tiene alguno de estos patrones, no es un precedente: sigue como referencia `home/benefits/` y `app-development/audience/`, y avisa al usuario de lo que has visto.

Hecho cuando todas las `const` de los archivos tocados están en la lista de lo que puede quedarse.
