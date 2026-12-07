---
name: blog-animations
description: Crea e integra ilustraciones animadas en los artículos del blog con Astro y CSS. Úsala para mostrar atajos, cambios de estado, comparaciones y flujos de trabajo con el estilo de «Ordenagailuak hobeto erabiltzen».
---

# Ilustraciones animadas del blog

## Elige la escena

Lee la sección del artículo y elige qué debe entenderse al ver un ciclo. En `src/content/blog/second-post.mdx` puedes ver cómo el artículo del Mac introduce cada figura. Abre el componente más cercano al nuevo ejemplo en `src/components/`. Usa el texto como fuente de los pasos, nombres y atajos. Si faltan detalles sobre la configuración del autor, representa la idea como un ejemplo esquemático y acláralo en el pie.

| Si el texto describe… | Abre este componente | Observa cómo… |
| --- | --- | --- |
| Un atajo que causa un cambio | `WindowManagement.astro` y `src/styles/shortcut-animations.css` | El modificador se pulsa primero, el efecto sigue a la tecla y la etiqueta cambia después de soltarla. |
| Un proceso que avanza en paralelo a su efecto | `FuzzyFinding.astro` o `DeclarativeConfig.astro` | La consulta y los resultados, o el inventario y las aplicaciones, comparten una cronología. |
| Dos atajos con efectos distintos | `KeyboardLayout.astro` | Los atajos se alternan y el mismo cursor muestra ambos saltos en la misma línea. |
| Una secuencia manual frente a una acción agrupada | `ProjectAutomation.astro` | Las filas se activan de una en una y la mitad derecha muestra una sola pulsación seguida de su resultado. |

## Dibuja y anima

1. Compón la escena en `src/components/Nombre.astro`. Usa `figure`, un escenario con `aria-hidden="true"` para el dibujo y un `figcaption` que explique el gesto y su efecto en una frase. Rellena las piezas repetidas desde el frontmatter de Astro. Anima las secuencias fijas con `@keyframes` en el `<style>` del componente.
2. Conserva la escala editorial del artículo. Usa una figura de hasta `48rem`, margen vertical de `2rem`, etiquetas breves en mayúsculas y un pie discreto. Combina `--color-paper`, `--color-soft` y `--color-line` para las superficies, `--color-muted` para las etiquetas y `--color-focus` para el gesto o resultado activo. Usa `--font-mono` en teclas, texto escrito y comandos. Dibuja el mínimo de una interfaz que permita reconocerla.
3. Reserva sitio para cada estado. En las comparaciones, alinea dos columnas con `minmax(0, 1fr)` y usa una flecha cuando haga visible la relación. Las piezas que aparecen o desaparecen pueden superponerse o animar dentro de un escenario de altura fija. Deja un estado estático legible en el CSS base y aplica el movimiento en `@media (prefers-reduced-motion: no-preference)`.
4. Comparte una variable de duración por escena. Ordena gesto, efecto, pausa y vuelta al inicio. Usa la [plantilla Astro](assets/ShortcutDemo.astro) cuando una pulsación revele un resultado. Consulta la [referencia de animación](references/animation.md) para usar la plantilla, convertir la secuencia en keyframes o coordinar desfases.

## Integra la figura

Si el encargo incluye un artículo, importa el componente en su MDX con la ruta relativa a `src/components/` y colócalo en un bloque propio tras el párrafo que describe la acción. Si el artículo es `.md`, conviértelo a `.mdx` manteniendo el nombre y el frontmatter, y comprueba que conserva su URL. Si el encargo pide solo el componente, acompáñalo de un ejemplo de uso en MDX.

## Comprueba la figura en el artículo

- Ejecuta `npm run build` y abre la ruta del artículo en el servidor local. Mira al menos dos ciclos y comprueba el orden de los estados y el empalme entre ellos.
- Comprueba una ventana de sobremesa y una de `320px`. La caja del artículo conserva su altura durante el ciclo, las etiquetas se leen y las flechas y piezas caben.
- Cambia entre temas claro y oscuro con el selector del blog. Revisa los textos sobre el color de foco y el contorno de las piezas en reposo.
- Emula movimiento reducido. La figura permanece quieta y el estado visible junto al pie sigue explicando la idea.
