# Cronología de una ilustración

## Define los momentos que se leen

Pon en orden el reposo, el gesto, el efecto y el reinicio. Una pulsación baja la tecla por la altura de su sombra, comprime la sombra y activa el color de foco. Retrasa el efecto hasta que pueda atribuirse al gesto. Sostén el resultado mientras haya algo que leer antes de reiniciar. Si al volver al inicio parece que el usuario ejecuta la acción al revés, devuelve la pieza a su posición original mientras está oculta.

| Escena en el blog | Secuencia de referencia |
| --- | --- |
| `KeyboardLayout.astro` | En `4.4s`, Fn baja antes que J. El cursor se desplaza cuando J ya está pulsada, J sube antes que Fn y el cursor vuelve al inicio durante un fundido. |
| `ProjectAutomation.astro` | En `6s`, las filas manuales comparten keyframes y empiezan con intervalos de `0.9s`. A los `3s` empieza la pulsación de «Abrir proyecto». El resultado aparece a continuación y se mantiene visible antes del reinicio. |
| `WindowManagement.astro` | Cada paso dura `2.7s`. Los desfases negativos de las variantes sitúan sus etiquetas y efectos en el tramo correcto desde el primer fotograma. Las etiquetas se muestran con `steps(1, end)` para evitar que se mezclen. |

Convierte segundos a marcas de CSS con `100 × instante / duración`. En un ciclo de `6s`, `3s` equivale al `50%` y `3.72s` al `62%`. Usa dos marcas con el mismo valor para sostener un estado. Usa interpolación para el movimiento y `steps(1, end)` para un texto o contador que deba cambiar de golpe. Comenta el orden y los tiempos que resulte difícil deducir de los porcentajes.

Si varias piezas ejecutan el mismo gesto, usa los mismos keyframes. Calcula el desfase de cada pieza con su índice. Haz positivos los desfases cuando quieran empezar en reposo, como las filas manuales. Usa un desfase negativo cuando la pieza deba estar ya en una fase concreta al cargar la página, como las variantes de un atajo.

## Plantilla de gesto y resultado

Copia [ShortcutDemo.astro](../assets/ShortcutDemo.astro) en `src/components/` si basta con una tecla y un resultado. Reutiliza la misma copia con distintos textos. Para una secuencia con varios gestos, adapta el marcado y los keyframes a los pasos del artículo. El ciclo de la plantilla dura `4s`. La tecla empieza a bajar en el `25%`, llega al fondo en el `31%` y desde ahí aparece el resultado, que se mantiene hasta el `88%`.

```mdx
import ShortcutDemo from '../../components/ShortcutDemo.astro';

<ShortcutDemo
  keyLabel="Enter"
  resultLabel="Proyecto abierto"
  caption="Enter abre el proyecto seleccionado."
/>
```

## Inspecciona un fotograma

Si dos estados parecen desincronizados, pausa las animaciones de la figura en la consola del navegador y sitúalas en el mismo instante. Cambia `.shortcut-demo` por la clase de la figura y `1500` por el tiempo en milisegundos. Recarga la página cuando termines para volver al ciclo normal.

```js
const figure = document.querySelector('.shortcut-demo');
for (const animation of figure.getAnimations({ subtree: true })) {
  animation.pause();
  animation.currentTime = 1500;
}
```
