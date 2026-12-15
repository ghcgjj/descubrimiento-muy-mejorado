# Descubrimiento muy mejorado · Tienda UCJC (DFE 76042)

Pieza **Descubrimiento** alternativa para la [Tienda UCJC](https://cesar-andress.github.io/tienda-ucjc-shell/):
catálogo editorial con la identidad de la UCJC, transiciones en todo, y un **modo Black Friday** aparte
con un globo en directo que se recorre haciendo scroll (inspirado en el *Live Globe* de Shopify).

> Copia del repositorio original de Juan Pedro Faba Prados (https://github.com/Juampee/descubrimiento-muy-mejorado), con su historial. Las versiones nuevas del Grupo 5 se publican aquí.

## Versión actual: v0.5.0

`remote.js`: https://ghcgjj.github.io/descubrimiento-muy-mejorado/v0.5.0/remote.js

Shell `v0.3.19` · contratos `v0.2.17` · 44 tests (`npm test`).

### Qué manda

| Evento | Cuándo |
| --- | --- |
| `ucjc:descubrimiento:anadir-al-carrito@1` | Al añadir (tarjeta, ficha, Black Friday y «Vuelve a comprar»). |
| `ucjc:descubrimiento:anadir-al-carrito@2` `{ …@1, moneda }` | Justo detrás de cada `@1`, con el `precio` en la moneda del catálogo (el `@1` sigue en euros). |
| `ucjc:descubrimiento:campana-cambiada@1` | Al cargar, y al encender y apagar el Black Friday. |
| `ucjc:descubrimiento:moneda-cambiada@1` | Al cargar y al cambiar €/$/£. |
| `ucjc:descubrimiento:seleccion-cambiada@1` `{ productoId, nombre, precio, momento }` | **Nuevo.** Al abrir la ficha de un producto; al cerrarla, el mismo mensaje con `productoId`, `nombre` y `precio` a `null`. El precio va en euros, igual que en el carrito. Rehacer la ficha por moneda o idioma no manda nada. |

### Qué escucha y qué se ve (nuevo en v0.4.0)

| Evento | Reacción visible |
| --- | --- |
| `ucjc:compra:carrito-cambiado@1` | **«En el carrito (2)»** en la tarjeta y en la ficha de cada producto del carrito; la bolsa y la mini cesta muestran lo que dice Compra. Al vaciarse, se quitan. |
| `ucjc:identidad:preferencias-cambiadas@1` | Traduce el catálogo (textos, categorías, colores, nombres, descripciones y detalles) al inglés y vuelve al español, sin perder búsqueda, filtros, moneda ni cesta. Precios al estilo del idioma. En **compacta**, tarjetas más pequeñas y más juntas. |
| `ucjc:compra:checkout-iniciado@1` | Aviso fijo **«Pago en curso · 2 productos · 39,98 €»** y pausa de «añadir» para no duplicar el pedido, hasta que el carrito se vacía, llega la lista de pedidos o se pulsa «Seguir comprando». |
| `ucjc:datos:lista-pedidos-cambiada@1` | Bloque **«Vuelve a comprar»** con el último pedido y el total de pedidos. Si la pieza vio la cesta de ese pedido, enseña esos productos con «Añadir otra vez»; si no, los más repetidos. Desaparece al cerrar sesión. |
| `ucjc:compra:carrito-cambiado@2` | Lo mismo que el `@1`, con los precios tal como vienen en `moneda`. Si llegan los dos, cuenta el `@2`. |
| `ucjc:datos:lista-pedidos-cambiada@2` | Lo mismo que el `@1`, sin las `revision` ya vistas; solo la causa `pedido` termina el pago en curso. |

**v0.5.0:** contratos `@2` del 14/12 y arreglo de la bolsa, que contaba dos veces cada producto cuando Compra contestaba al instante. Tests en `test/contratos-v2.test.js`.

### Tests

`test/contratos.test.js` (16): campos exactos de la selección al abrir y al cerrar, sin selecciones de más al cambiar de moneda, precio en euros, marcas de carrito y bolsa, carrito vacío, traducción ida y vuelta conservando el estado (y el nombre de catálogo en el carrito), densidad, pausa durante el pago y «Seguir comprando», «Vuelve a comprar» con repetir pedido, lista vacía, campus sin colores a mano y desmontaje. Más `test/descubrimiento.test.js` (19).

### Lo que no ha dado tiempo

- Los textos del modo Black Friday (la historia del globo) siguen solo en español.
- Idiomas: español e inglés (otro idioma usa inglés).

## Qué incluye

**Tienda normal**
- Hero editorial con producto rotando, cinta de ventajas y cifras.
- Buscador instantáneo (sin tildes, tecla `/`), categorías con indicador animado y orden por precio o valoración.
- Rejilla con reordenación animada (FLIP), cambio de color por variante, añadir rápido con talla.
- Ficha de producto con *morph* desde la tarjeta, color, talla, cantidad y «Combina con».
- Animación del producto volando a la bolsa y aviso de confirmación.
- Mini cesta (icono arriba a la derecha): lo añadido en esta visita agrupado por producto, total y botón «Ir al carrito y pagar» que lleva a la pieza Compra.
- Se adapta al ancho del hueco que le dé la tienda (container queries), no al de la ventana.

**Black Friday** (botón «Black Friday» arriba), en registro editorial: tinta, papel crema y granate, sin brillos ni neón.
- Portada tipográfica en Playfair, cuenta atrás al 27/11 entre filetes finos.
- Mapa-globo como una lámina de atlas: punteado crema, trazos finos desde el campus de Villafranca y el nombre de cada ciudad en cursiva. Se puede arrastrar.
- Capítulos al hacer scroll (I–VII): el mapa viaja a Villafranca, Europa y Latinoamérica, cada parada con su oferta.
- Piezas por tiempo limitado con stock y temporizador, un sobre lacrado que se abre y la colección entera rebajada.
- Los pedidos del mapa son **simulados** (se indica en pantalla).

El modo Black Friday **no toca la tienda normal**: precios, filtros y estado van por separado, y al salir se desmonta.

## Identidad visual: contrato `presentacion-campus@1` (desde v0.2.0)

La pieza usa **solo** los tokens comunes del shell (`comun/campus.css`), así la tienda entera comparte color, letra y radios:

- **Color:** `--ucjc-ink`, `--ucjc-muted`, `--ucjc-fog`, `--ucjc-mist`, `--ucjc-panel`, `--ucjc-edge`, `--ucjc-brand`, `--ucjc-brand-bright`, `--ucjc-leaf`, `--ucjc-warn`. Los tonos intermedios se mezclan desde esos tokens con `color-mix()`.
- **Tipografía:** `--ucjc-font-sans` (Figtree) y `--ucjc-font-display` (Fraunces). Ninguna fuente propia.
- **Radios y espacios:** `--ucjc-radius`, `--ucjc-space`, `--ucjc-space-lg` (y múltiplos con `calc()`); animaciones con `--ucjc-ease`.
- Cada `var()` lleva **valor de reserva** (el mismo del shell): fuera de la tienda la pieza se ve igual.
- **Cero** declaraciones forzadas; los colores de las prendas y del globo también salen de los tokens.
- Un test (`presentacion-campus@1`) falla si aparece un color escrito a mano fuera de un valor de reserva, una fuente propia o una declaración forzada.

Antes (v0.1.0): 101 colores a mano, 7 declaraciones forzadas y tipografía propia. Ahora: 0, 0 y 0.

## Contrato

| | |
| --- | --- |
| Custom element | `ucjc-descubrimiento` |
| Export por defecto | `{ nombre: 'descubrimiento', version: '0.4.0' }` |
| Emite | `ucjc:descubrimiento:anadir-al-carrito@1` con **solo** `productoId`, `nombre`, `precio`, `cantidad` |
| Emite | `ucjc:descubrimiento:campana-cambiada@1` con **solo** `activa`, `codigo`, `etiqueta`, `momento` |
| Emite | `ucjc:descubrimiento:moneda-cambiada@1` con **solo** `moneda` (`EUR`/`USD`/`GBP`) y `momento`, al cargar y al cambiar (v0.3.0) |
| Emite | `ucjc:descubrimiento:seleccion-cambiada@1` con **solo** `productoId`, `nombre`, `precio`, `momento`: al abrir la ficha, y con los tres primeros a `null` al cerrarla (v0.4.0) |
| Escucha | `carrito-cambiado@1`, `preferencias-cambiadas@1`, `checkout-iniciado@1`, `lista-pedidos-cambiada@1` (v0.4.0, ver arriba) |

- Ids y precios `prod-101`…`prod-108` se mantienen; se añaden `prod-109`…`prod-114`.
- El mismo producto viaja **siempre** con el mismo `productoId` y el mismo `nombre` de catálogo, para que Compra A y B lo traten igual (Compra B lo agrupa en una línea). Talla y color se eligen en la ficha pero no viajan: no están en el contrato.
- En Black Friday, `precio` es el precio rebajado.
- El selector de moneda (€/$/£) solo cambia lo que se ve; `precio` en el carrito va **siempre en euros**, como dice `anadir-al-carrito@1`.
- Emite `ucjc:descubrimiento:campana-cambiada@1` (**firmado**) con `activa`, `codigo`, `etiqueta`, `momento`: al cargar la pieza, al encender y al apagar el Black Friday.
- Emite con `ucjcCampus.emitir` y escucha con `ucjcCampus.escuchar` si el shell lo ofrece (comprueba `ucjcCampus.version === '1'`); si no, con `window`. `disconnectedCallback` quita todos los oyentes.

## Uso

```html
<ucjc-descubrimiento></ucjc-descubrimiento>
<!-- abrir directamente en Black Friday -->
<ucjc-descubrimiento modo="black-friday"></ucjc-descubrimiento>
<script type="module" src="https://<usuario>.github.io/descubrimiento-muy-mejorado/v0.3.0/remote.js"></script>
```

## Desarrollo

```bash
npm install
npm run dev        # demo con registro de eventos
npm test           # vitest + jsdom
npm run build      # dist/remote.js
npm run tierra     # regenera src/tierra.js (puntos del globo, Natural Earth 110m)
```

Publicación: el workflow `publicar.yml` sube la demo a la raíz de `gh-pages` en cada push a `main`
y `remote.js` a `gh-pages/vX.Y.Z/` en cada tag. En *Settings → Pages* elegid **Deploy from a branch → `gh-pages` / root**.

## Accesibilidad

Respeta `prefers-reduced-motion` (sin animaciones ni giro del globo), foco visible, `Escape` cierra la ficha,
roles de pestañas, radios y diálogo.
