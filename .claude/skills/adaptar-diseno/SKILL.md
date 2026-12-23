---
name: adaptar-diseno
description: Adapta un diseño a código en nimbel-web (páginas, secciones o componentes), ciñéndose al design system. Úsala cuando el usuario pase capturas o un Figma para maquetar, pida una sección de la Home o de otra página, o pida un componente de UI nuevo.
---

# Adaptar un diseño

El diseño manda en la composición; el **design system** manda en los valores. Lo que no esté en ninguno de los dos se pregunta.

## 1. Mirar antes de escribir

- `git status`: el usuario suele dejar los assets del diseño sin comitear. Abre cada uno y apunta sus medidas.
- `src/styles/` completo: tokens de color, fuentes, breakpoints y utilidades de layout.
- `src/components/ui/` y la sección ya hecha más parecida (`src/components/home/ProblemSection.astro` es buena referencia): copia sus patrones de cabecera, tarjetas, grid y textos.
- Si hay textos nuevos, las reglas de SEO de `CLAUDE.md`.

Hecho cuando cada color, fuente, icono y asset del diseño, en claro y en oscuro, tiene asignado un token o archivo existente, o está en la lista de lo que falta.

## 2. Preguntar lo que falta

Si la lista de lo que falta contiene un token o cualquier otra pieza del tema, **para y pregunta antes de escribir código**. Di qué falta, dónde se usa, el valor que propones para claro y oscuro, y el token existente más cercano. Crea el token solo con un sí.

Antes de darlo por ausente, prueba con lo que hay:

- Los tokens `*-foreground` no cambian con el tema: sirven para piezas que se ven igual en claro y en oscuro.
- Los tonos intermedios de un degradado salen de `color-mix()` entre dos tokens.

Pregunta también si falta un asset que el usuario dice haber dejado, o si un texto afirma un dato (cifra, cliente, reseña) que no puedes confirmar.

## 3. Construir

- **Componente de UI**: solo las piezas genéricas del design system (botón, logo, mockup…) o lo que el usuario pida expresamente como componente de UI. Va a `src/components/ui/` con props en inglés, `class` y slot para el contenido. La sección lo usa y lo coloca; el componente no sabe nada de la sección. Ejemplo: `PhoneMock.astro`, hecho solo con CSS y con medidas en `cqw` para escalar con su ancho.
- **Sección**: en `src/components/home/<Nombre>Section.astro`, o donde vivan las de esa página. Las piezas propias de una sección van en su misma carpeta (`src/components/home/FaqList.astro`), aunque puedan servir más adelante en otra página.
- **Medidas**: calcula la escala de la captura comparándola con el contenedor real (`--container-content`) y usa la clase de Tailwind más cercana.
- **Coherencia entre secciones**: si el diseño choca con una sección ya hecha (por ejemplo, el tamaño del H2), sigue la existente y avisa al final.
- **Textos**: literales del diseño, en `src/i18n/es.ts` y `en.ts` con las mismas claves. La traducción al inglés la haces tú: dilo.
- **Assets**: renómbralos en inglés según lo que muestran, no según la sección que los usa, y muévelos a la carpeta de su página (`Pantalla.png` → `src/assets/home/famba-home-screen.png`).

## 4. Comprobar en el navegador

Compara con las capturas en claro y oscuro, en móvil (390), tablet (800) y escritorio (1440), y en español e inglés, que cambia los saltos de línea. Si el diseño no trae móvil ni tablet, adáptalo tú y dilo. Busca huecos en el grid, desbordes y textos cortados.

Hecho cuando todos esos casos se han visto después del último cambio y pasan `pnpm test --run` y `pnpm build`.

## 5. Entregar

Resume qué has creado y avisa de lo que el usuario tiene que decidir o revisar: diferencias con el diseño, assets que faltan o con poca resolución, traducciones y adaptaciones tuyas. El commit, solo cuando lo pida, en formato Conventional Commits como los del historial.
