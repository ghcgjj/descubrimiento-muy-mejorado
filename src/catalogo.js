/**
 * Catálogo de Descubrimiento. Los ocho primeros conservan id y precio del catálogo anterior
 * (prod-101 … prod-108) para que Compra no note el cambio.
 */
import { T } from './estilos.js';

export const CATEGORIAS = [
  { id: 'todo', nombre: 'Todo' },
  { id: 'ropa', nombre: 'Ropa' },
  { id: 'deporte', nombre: 'Deporte' },
  { id: 'material', nombre: 'Material' },
  { id: 'regalos', nombre: 'Regalos' },
];

/**
 * Colores de variante: salen de los tokens del campus (presentacion-campus@1), con su valor de reserva.
 * fondo = color de la prenda, acento = color del estampado.
 */
export const COLORES = {
  petroleo: { nombre: 'Petróleo', fondo: T.brand, acento: T.panel },
  turquesa: { nombre: 'Turquesa', fondo: T.bright, acento: T.panel },
  tinta: { nombre: 'Tinta', fondo: T.ink, acento: T.mist },
  blanco: { nombre: 'Blanco', fondo: T.panel, acento: T.brand },
  niebla: { nombre: 'Niebla', fondo: T.mist, acento: T.brand },
  hoja: { nombre: 'Verde hoja', fondo: T.leaf, acento: T.panel },
  teja: { nombre: 'Teja', fondo: T.warn, acento: T.panel },
};

export const PRODUCTOS = [
  { id: 'prod-101', nombre: 'Camiseta Técnica UCJC', categoria: 'deporte', precio: 19.99, tallas: ['S', 'M', 'L', 'XL'], tipo: 'camiseta', colores: ['petroleo', 'tinta', 'blanco'], etiqueta: 'Más vendido', valoracion: 4.8, resenas: 214, descripcion: 'Tejido transpirable de secado rápido con el wordmark UCJC en el pecho. Pensada para el polideportivo de Villafranca y para el día a día.', detalles: ['Poliéster reciclado 100 %', 'Corte regular', 'Lavar a 30 °C'] },
  { id: 'prod-102', nombre: 'Sudadera con capucha', categoria: 'ropa', precio: 39.95, tallas: ['XS', 'S', 'M', 'L', 'XL'], tipo: 'sudadera', colores: ['petroleo', 'niebla', 'tinta'], etiqueta: 'Icono', valoracion: 4.9, resenas: 388, descripcion: 'La sudadera de siempre: felpa perchada por dentro, capucha forrada y bolsillo canguro. El uniforme no oficial de la biblioteca.', detalles: ['Algodón orgánico 80 % · poliéster 20 %', '350 g/m²', 'Oversize suave'] },
  { id: 'prod-103', nombre: 'Chaqueta cortavientos', categoria: 'ropa', precio: 45, tallas: ['M', 'L', 'XL'], tipo: 'chaqueta', colores: ['tinta', 'teja'], valoracion: 4.6, resenas: 96, descripcion: 'Ligera, repelente al agua y plegable en su propio bolsillo. Para los paseos entre facultades cuando cambia el tiempo.', detalles: ['Nylon ripstop', 'Capucha ajustable', 'Se pliega en el bolsillo'] },
  { id: 'prod-104', nombre: 'Equipación oficial fútbol', categoria: 'deporte', precio: 55, tallas: ['S', 'M', 'L'], tipo: 'equipacion', colores: ['petroleo', 'blanco'], etiqueta: 'Oficial', valoracion: 4.7, resenas: 142, descripcion: 'La equipación de los equipos de la universidad. Camiseta con cuello polo y número trasero opcional en tienda.', detalles: ['Tejido técnico con malla lateral', 'Escudo bordado', 'Corte atlético'] },
  { id: 'prod-105', nombre: 'Mochila UCJC', categoria: 'material', precio: 29.9, tallas: [], tipo: 'mochila', colores: ['tinta', 'petroleo'], valoracion: 4.7, resenas: 173, descripcion: 'Compartimento acolchado para portátil de 15", bolsillo frontal y tejido resistente al agua.', detalles: ['22 litros', 'Funda portátil 15"', 'Espalda acolchada'] },
  { id: 'prod-106', nombre: 'Cuaderno A4', categoria: 'material', precio: 4.5, tallas: [], tipo: 'cuaderno', colores: ['petroleo', 'turquesa', 'tinta'], valoracion: 4.5, resenas: 61, descripcion: 'Tapa dura, 120 hojas de cuadrícula de 5 mm y goma de cierre. Apuntes con estilo.', detalles: ['120 hojas · 90 g', 'Cuadrícula 5 mm', 'Papel FSC'] },
  { id: 'prod-107', nombre: 'Taza de graduación', categoria: 'regalos', precio: 9.95, tallas: [], tipo: 'taza', colores: ['blanco', 'tinta'], etiqueta: 'Regalo', valoracion: 4.8, resenas: 120, descripcion: 'Cerámica de 350 ml con «Promoción 2027» en oro. Apta para lavavajillas y para el café de antes del examen.', detalles: ['Cerámica 350 ml', 'Apta lavavajillas', 'Impresión en oro'] },
  { id: 'prod-108', nombre: 'Llavero metálico', categoria: 'regalos', precio: 5, tallas: [], tipo: 'llavero', colores: ['petroleo', 'tinta'], valoracion: 4.4, resenas: 58, descripcion: 'Zamak esmaltado con el wordmark UCJC. Pequeño, pesado y sin fecha de caducidad.', detalles: ['Zamak esmaltado', '45 mm', 'Anilla de acero'] },
  { id: 'prod-109', nombre: 'Gorra bordada', categoria: 'ropa', precio: 18, tallas: [], tipo: 'gorra', colores: ['teja', 'blanco', 'tinta'], etiqueta: 'Nuevo', valoracion: 4.6, resenas: 37, descripcion: 'Seis paneles de algodón lavado, visera curva y bordado frontal en hilo amarillo.', detalles: ['Algodón lavado', 'Cierre metálico', 'Talla única'] },
  { id: 'prod-110', nombre: 'Botella térmica', categoria: 'deporte', precio: 22, tallas: [], tipo: 'botella', colores: ['petroleo', 'tinta', 'hoja'], etiqueta: 'Nuevo', valoracion: 4.9, resenas: 81, descripcion: 'Acero inoxidable de doble pared: 24 h frío, 12 h caliente. Cabe en el portabotellas de la mochila.', detalles: ['750 ml', 'Sin BPA', 'Doble pared al vacío'] },
  { id: 'prod-111', nombre: 'Tote bag Campus', categoria: 'regalos', precio: 12, tallas: [], tipo: 'tote', colores: ['blanco', 'tinta', 'turquesa'], valoracion: 4.5, resenas: 66, descripcion: 'Lona gruesa con asas largas. Para portátil, apuntes y la compra de vuelta a la residencia.', detalles: ['Lona 340 g/m²', 'Bolsillo interior', '38 × 42 cm'] },
  { id: 'prod-112', nombre: 'Jogger Villafranca', categoria: 'ropa', precio: 34, tallas: ['XS', 'S', 'M', 'L', 'XL'], tipo: 'jogger', colores: ['niebla', 'tinta', 'teja'], valoracion: 4.6, resenas: 90, descripcion: 'Felpa suave, cintura elástica con cordón y puño en el tobillo. Conjunto perfecto con la sudadera.', detalles: ['Algodón 80 %', 'Bolsillos laterales', 'Corte cónico'] },
  { id: 'prod-113', nombre: 'Bufanda de punto', categoria: 'regalos', precio: 16, tallas: [], tipo: 'bufanda', colores: ['petroleo', 'teja'], etiqueta: 'Invierno', valoracion: 4.7, resenas: 44, descripcion: 'Punto doble a rayas con los colores de la universidad y flecos en los extremos.', detalles: ['Acrílico suave', '160 × 22 cm', 'Rayas jacquard'] },
  { id: 'prod-114', nombre: 'Set de pins', categoria: 'regalos', precio: 7.5, tallas: [], tipo: 'pins', colores: ['turquesa', 'petroleo'], valoracion: 4.8, resenas: 52, descripcion: 'Cuatro pins esmaltados para personalizar la mochila o la chaqueta.', detalles: ['4 pins', 'Esmalte duro', 'Cierre de mariposa'] },
];

/** Textos en inglés del catálogo (preferencias-cambiadas@1). El carrito recibe siempre el nombre de catálogo en español. */
const EN = {
  'prod-101': ['UCJC Tech T-shirt', 'Breathable, quick-dry fabric with the UCJC wordmark on the chest. Made for the Villafranca sports centre and for every day.', ['100 % recycled polyester', 'Regular fit', 'Wash at 30 °C'], 'Best seller'],
  'prod-102': ['Hoodie', 'The classic hoodie: brushed fleece inside, lined hood and kangaroo pocket. The unofficial library uniform.', ['80 % organic cotton · 20 % polyester', '350 g/m²', 'Soft oversize'], 'Icon'],
  'prod-103': ['Windbreaker jacket', 'Light, water-repellent and packable into its own pocket. For walks between faculties when the weather changes.', ['Ripstop nylon', 'Adjustable hood', 'Packs into its pocket']],
  'prod-104': ['Official football kit', 'The kit worn by the university teams. Polo-collar shirt with optional back number in store.', ['Technical fabric with side mesh', 'Embroidered crest', 'Athletic fit'], 'Official'],
  'prod-105': ['UCJC Backpack', 'Padded 15" laptop compartment, front pocket and water-resistant fabric.', ['22 litres', '15" laptop sleeve', 'Padded back']],
  'prod-106': ['A4 Notebook', 'Hardcover, 120 sheets of 5 mm squared paper and an elastic closure. Notes with style.', ['120 sheets · 90 g', '5 mm squares', 'FSC paper']],
  'prod-107': ['Graduation mug', '350 ml ceramic mug with “Class of 2027” in gold. Dishwasher safe, ready for the pre-exam coffee.', ['350 ml ceramic', 'Dishwasher safe', 'Gold print'], 'Gift'],
  'prod-108': ['Metal keyring', 'Enamelled zamak with the UCJC wordmark. Small, heavy and timeless.', ['Enamelled zamak', '45 mm', 'Steel ring']],
  'prod-109': ['Embroidered cap', 'Six panels of washed cotton, curved peak and front embroidery in yellow thread.', ['Washed cotton', 'Metal buckle', 'One size'], 'New'],
  'prod-110': ['Thermal bottle', 'Double-walled stainless steel: 24 h cold, 12 h hot. Fits the backpack bottle pocket.', ['750 ml', 'BPA free', 'Vacuum double wall'], 'New'],
  'prod-111': ['Campus tote bag', 'Heavy canvas with long handles. For your laptop, notes and the shopping on the way back to halls.', ['340 g/m² canvas', 'Inside pocket', '38 × 42 cm']],
  'prod-112': ['Villafranca joggers', 'Soft fleece, elastic drawstring waist and ankle cuffs. The perfect match for the hoodie.', ['80 % cotton', 'Side pockets', 'Tapered fit']],
  'prod-113': ['Knitted scarf', 'Double-knit stripes in the university colours with fringed ends.', ['Soft acrylic', '160 × 22 cm', 'Jacquard stripes'], 'Winter'],
  'prod-114': ['Pin set', 'Four enamel pins to customise your backpack or jacket.', ['4 pins', 'Hard enamel', 'Butterfly clasp']],
};
PRODUCTOS.forEach((p) => {
  const [nombre, descripcion, detalles, etiqueta] = EN[p.id];
  p.en = { nombre, descripcion, detalles, etiqueta: etiqueta || null };
});

export const PRODUCTOS_POR_ID = Object.fromEntries(PRODUCTOS.map((p) => [p.id, p]));

/** Ofertas de Black Friday: solo se aplican dentro del modo Black Friday. */
export const BLACK_FRIDAY = {
  codigo: 'black-friday-2026',
  etiqueta: 'Black Friday UCJC',
  inicio: '2026-11-27T00:00:00+01:00',
  fin: '2026-11-30T23:59:59+01:00',
  descuentos: {
    'prod-102': 50, 'prod-101': 40, 'prod-103': 45, 'prod-105': 35, 'prod-110': 40,
    'prod-112': 30, 'prod-109': 30, 'prod-104': 25, 'prod-106': 20, 'prod-107': 30,
    'prod-108': 20, 'prod-111': 35, 'prod-113': 40, 'prod-114': 25,
  },
  relampago: ['prod-102', 'prod-110', 'prod-103'],
  misterio: { id: 'prod-112', descuento: 70 },
};

export const redondear = (n) => Math.round(n * 100) / 100;

export function precioBF(producto, extra = null) {
  const d = extra ?? BLACK_FRIDAY.descuentos[producto.id] ?? 0;
  return redondear(producto.precio * (1 - d / 100));
}

/** Monedas de visualización (moneda-cambiada@1). anadir-al-carrito@1 va siempre en euros; el @2, en la moneda elegida. */
export const MONEDAS = {
  EUR: { nombre: 'Euro', simbolo: '€', tasa: 1 },
  USD: { nombre: 'Dólar', simbolo: '$', tasa: 1.1 },
  GBP: { nombre: 'Libra', simbolo: '£', tasa: 0.85 },
};

/** Formatea un importe que ya está en la moneda indicada (no convierte). */
export const formatoImporte = (importe, moneda = 'EUR', idioma = 'es-ES') => {
  const n = redondear(importe);
  const currency = MONEDAS[moneda] ? moneda : 'EUR';
  try { return n.toLocaleString(idioma, { style: 'currency', currency }); }
  catch { return n.toLocaleString('es-ES', { style: 'currency', currency }); }
};

/** Convierte un precio en euros a la moneda indicada y lo formatea. */
export const formatoMoneda = (euros, moneda = 'EUR', idioma = 'es-ES') =>
  formatoImporte(euros * (MONEDAS[moneda] || MONEDAS.EUR).tasa, moneda, idioma);

export const euros = (n) =>
  Number(n).toLocaleString('es-ES', { style: 'currency', currency: 'EUR' });

/** Normaliza texto para búsqueda: minúsculas y sin tildes. */
export const normal = (t) =>
  String(t || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

export function filtrar(productos, { categoria = 'todo', texto = '', orden = 'destacados' } = {}) {
  const q = normal(texto).trim();
  let r = productos.filter((p) => (categoria === 'todo' || p.categoria === categoria)
    && (!q || normal(`${p.nombre} ${p.categoria} ${p.descripcion} ${p.en ? `${p.en.nombre} ${p.en.descripcion}` : ''}`).includes(q)));
  if (orden === 'precio-asc') r = [...r].sort((a, b) => a.precio - b.precio);
  else if (orden === 'precio-desc') r = [...r].sort((a, b) => b.precio - a.precio);
  else if (orden === 'valoracion') r = [...r].sort((a, b) => b.valoracion - a.valoracion);
  return r;
}
